<?php

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método no permitido']);
    exit;
}

// Obtener datos del body
$json = file_get_contents('php://input');
$data = json_decode($json, true);

if (!$data || !isset($data['tipo']) || !isset($data['datos'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Datos incompletos']);
    exit;
}

$tipo = $data['tipo'];
$nuevosDatos = $data['datos'];

// Validar tipo
$tiposPermitidos = ['actividades', 'solicitudes', 'proyectos', 'preventivos', 'equipos', 'inspecciones'];
if (!in_array($tipo, $tiposPermitidos)) {
    http_response_code(400);
    echo json_encode(['error' => 'Tipo no válido']);
    exit;
}

// Asegurar carpeta
$carpeta = __DIR__ . '/datos';
if (!file_exists($carpeta)) {
    mkdir($carpeta, 0777, true);
}

$archivo = $carpeta . '/' . $tipo . '.json';

// Abrir con bloqueo
$fp = fopen($archivo, 'c+');
if (!$fp) {
    http_response_code(500);
    echo json_encode(['error' => 'No se pudo abrir archivo: ' . $archivo]);
    exit;
}

if (!flock($fp, LOCK_EX)) {
    fclose($fp);
    http_response_code(500);
    echo json_encode(['error' => 'No se pudo bloquear archivo']);
    exit;
}

// Leer existentes
$contenido = '';
rewind($fp);
while (!feof($fp)) {
    $contenido .= fread($fp, 8192);
}

$existentes = [];
if ($contenido) {
    $existentes = json_decode($contenido, true) ?: [];
}

// Para proyectos, reemplazar completo para permitir eliminaciones reales
if ($tipo === 'proyectos') {
    $final = $nuevosDatos;
} else {
    // Merge por ID (evita duplicados en el mismo tipo)
    $todos = [];
    foreach ($existentes as $item) {
        if (isset($item['id'])) {
            $todos[$item['id']] = $item;
        }
    }
    foreach ($nuevosDatos as $item) {
        if (isset($item['id'])) {
            $todos[$item['id']] = $item;
        }
    }

    $final = array_values($todos);
}

// Guardar
$jsonFinal = json_encode($final, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
ftruncate($fp, 0);
rewind($fp);
fwrite($fp, $jsonFinal);
fflush($fp);

flock($fp, LOCK_UN);
fclose($fp);

// ============================================================
// CRÍTICO: Si son actividades, actualizar historial de equipos
// ============================================================
$resultadoEquipos = null;

if ($tipo === 'actividades') {
    $resultadoEquipos = actualizarHistorialEquipos($carpeta, $nuevosDatos);
    if (!$resultadoEquipos['success']) {
        error_log("Error actualizando equipos: " . $resultadoEquipos['error']);
    }
}

echo json_encode([
    'success' => true,
    'message' => 'Datos guardados',
    'tipo' => $tipo,
    'archivo' => $archivo,
    'totalRecibidos' => is_array($nuevosDatos) ? count($nuevosDatos) : 0,
    'totalRegistros' => count($final),
    'timestamp' => date('Y-m-d H:i:s'),
    'resultadoEquipos' => $resultadoEquipos
]);

// ============================================================
// FUNCIÓN CORREGIDA: Agregar actividades al historial de equipos
// ============================================================
function actualizarHistorialEquipos($carpeta, $actividades) {
    $archivoEquipos = $carpeta . '/equipos.json';
    
    // Si no existe equipos.json, crear vacío
    if (!file_exists($archivoEquipos)) {
        file_put_contents($archivoEquipos, '[]');
        return ['success' => true, 'message' => 'Archivo equipos creado vacío'];
    }
    
    // Leer equipos con bloqueo
    $fpEquipos = fopen($archivoEquipos, 'c+');
    if (!$fpEquipos) {
        return ['success' => false, 'error' => 'No se pudo abrir equipos.json'];
    }
    
    if (!flock($fpEquipos, LOCK_EX)) {
        fclose($fpEquipos);
        return ['success' => false, 'error' => 'No se pudo bloquear equipos.json'];
    }
    
    $contenido = '';
    rewind($fpEquipos);
    while (!feof($fpEquipos)) {
        $contenido .= fread($fpEquipos, 8192);
    }
    
    $equipos = json_decode($contenido, true) ?: [];
    
    // DEBUG: Log para verificar
    error_log("Actualizando " . count($actividades) . " actividades en " . count($equipos) . " equipos");
    
    // Para cada actividad, agregar al historial del equipo correspondiente
    foreach ($actividades as $actividad) {
        $equipoId = $actividad['equipoId'] ?? null;
        if (!$equipoId) {
            error_log("Actividad sin equipoId: " . json_encode($actividad));
            continue;
        }
        
        // Buscar el equipo usando REFERENCIA (&) para modificar el original [^95^][^99^]
        $equipoEncontrado = false;
        foreach ($equipos as &$equipo) {  // ← ¡IMPORTANTE! El & permite modificar
            if ((string)$equipo['id'] === (string)$equipoId) {
                $equipoEncontrado = true;
                
                // Inicializar historial si no existe
                if (!isset($equipo['historial'])) {
                    $equipo['historial'] = [];
                }
                
                // Verificar si ya existe esta entrada (evitar duplicados exactos)
                $yaExiste = false;
                foreach ($equipo['historial'] as $h) {
                    if (isset($h['fecha']) && isset($h['accion']) &&
                        $h['fecha'] === $actividad['fecha'] && 
                        $h['accion'] === $actividad['actividad']) {
                        $yaExiste = true;
                        error_log("Actividad duplicada encontrada para equipo $equipoId");
                        break;
                    }
                }
                
                // Agregar al historial si no existe
                if (!$yaExiste) {
                    $nuevaEntrada = [
                        'fecha' => $actividad['fecha'],
                        'accion' => $actividad['actividad']
                    ];
                    $equipo['historial'][] = $nuevaEntrada;
                    error_log("Agregada actividad a equipo $equipoId: " . $actividad['actividad']);
                }
                break; // Salir del foreach de equipos
            }
        }
        unset($equipo); // ← ¡IMPORTANTE! Romper la referencia [^99^]
        
        if (!$equipoEncontrado) {
            error_log("Equipo no encontrado: $equipoId");
        }
    }
    
    // Guardar equipos actualizados
    $jsonEquipos = json_encode($equipos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    ftruncate($fpEquipos, 0);
    rewind($fpEquipos);
    fwrite($fpEquipos, $jsonEquipos);
    fflush($fpEquipos);
    
    flock($fpEquipos, LOCK_UN);
    fclose($fpEquipos);
    
    return ['success' => true, 'equiposActualizados' => count($equipos)];
}
?>