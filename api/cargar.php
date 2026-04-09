<?php
// api/cargar.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$tipo = $_GET['tipo'] ?? '';

// Validar tipos permitidos
$tiposPermitidos = ['actividades', 'solicitudes', 'proyectos', 'preventivos', 'equipos', 'inspecciones'];

if (!in_array($tipo, $tiposPermitidos)) {
    http_response_code(400);
    echo json_encode(['error' => 'Tipo no válido: ' . $tipo]);
    exit;
}

// Ruta al archivo JSON
$archivo = __DIR__ . '/datos/' . $tipo . '.json';

// Si no existe, crear con array vacío
if (!file_exists($archivo)) {
    $dir = __DIR__ . '/datos';
    if (!file_exists($dir)) {
        mkdir($dir, 0777, true);
    }
    file_put_contents($archivo, '[]');
    echo json_encode([]);
    exit;
}

// Leer y devolver contenido
$contenido = file_get_contents($archivo);
echo $contenido;
?>