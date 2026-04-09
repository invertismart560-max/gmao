// ============================================
// GMAO - ALCOHOLES DEL CARIBE
// Sistema de Gestión de Mantenimiento
// ============================================

let equipos = [];
let actividades = [];
let personal = [];
let areasPlanta = {};
let inspeccionActual = {
    area: '',
    fecha: '',
    prioridad: '',
    titulo: '',
    items: []
};

let listaItemsArea = [];
let indiceItemActual = 0;

// Esperar a que data-loader.js termine
window.addEventListener("datosListos", () => {
    console.log("✅ Datos recibidos desde data-loader");

    equipos = window.equipos || [];
    personal = window.personal || [];
    areasPlanta = window.areasPlanta || {};

    console.log("Equipos:", equipos.length);
    console.log("Personal:", personal.length);
    console.log("Áreas:", Object.keys(areasPlanta).length);
});



// Variables locales de script.js (con inicialización)
let registroActividades = [];
let solicitudesCompra = [];
let proyectos = [];
let preventivos = [];
let areaActual = null;
let moduloActual = 'dashboard';

// ==========================================
// 2. SEGUNDO: CONSTANTES Y CONFIGURACIÓN
// ==========================================

window.tiposDeEquipo = {
    tanque: {
        nombre: "Tanque de Almacenamiento",
        icono: "🛢️",
        campos: {
            volumen: { label: "Volumen (m³)", tipo: "number", placeholder: "Ej: 5000" },
            material: { label: "Material de Construcción", tipo: "text", placeholder: "Ej: Acero inoxidable 316" },
            altura: { label: "Altura (m)", tipo: "number", placeholder: "Ej: 12.5" },
            diametro: { label: "Diámetro (m)", tipo: "number", placeholder: "Ej: 8.2" },
            tipoTapa: { label: "Tipo de Tapa", tipo: "select", opciones: ["Cónica", "Plana", "Abovedada"] },
            tieneAgitador: { label: "¿Tiene Agitador?", tipo: "checkbox" },
            presionMaxima: { label: "Presión Máxima (bar)", tipo: "number", placeholder: "Ej: 2.5" }
        }
    },
    
    bomba: {
        nombre: "Bomba",
        icono: "⚙️",
        campos: {
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: Grundfos, Sulzer, Viking" },
            modelo: { label: "Modelo", tipo: "text", placeholder: "Ej: CR 45-8" },
            tipo: { label: "Tipo de Bomba", tipo: "select", opciones: ["Centrífuga", "Peristáltica", "Diafragma", "Tornillo", "Engranaje", "Paleta"] },
            caudal: { label: "Caudal (m³/h)", tipo: "number", placeholder: "Ej: 150" },
            presion: { label: "Presión/Altura (mca)", tipo: "number", placeholder: "Ej: 85" },
            potencia: { label: "Potencia (kW)", tipo: "number", placeholder: "Ej: 45" },
            rodamientoAxial: { label: "Rodamiento Axial", tipo: "text", placeholder: "Ej: 6314 2RS" },
            rodamientoRadial: { label: "Rodamiento Radial", tipo: "text", placeholder: "Ej: 6312 2RS" },
            selloMecanico: { label: "Sello Mecánico", tipo: "text", placeholder: "Ej: Tipo 21, 1.5 pulg" }
        }
    },
    
    motorElectrico: {
        nombre: "Motor Eléctrico",
        icono: "⚡",
        campos: {
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: WEG, Siemens, ABB" },
            modelo: { label: "Modelo", tipo: "text", placeholder: "Ej: W22 250M" },
            potencia: { label: "Potencia (HP/kW)", tipo: "text", placeholder: "Ej: 75 HP / 55 kW" },
            rpm: { label: "RPM", tipo: "number", placeholder: "Ej: 1800, 3600" },
            voltaje: { label: "Voltaje (V)", tipo: "text", placeholder: "Ej: 480/277" },
            intensidadNominal: { label: "Amperaje (A)", tipo: "number", placeholder: "Ej: 85" },
            rodamientoAxial: { label: "Rodamiento Axial (DE)", tipo: "text", placeholder: "Ej: 6314 C3" },
            rodamientoRadial: { label: "Rodamiento Radial (NDE)", tipo: "text", placeholder: "Ej: 6312 C3" },
            tipoArranque: { label: "Tipo de Arranque", tipo: "select", opciones: ["Directo", "Estrella-Delta", "Suave", "VFD"] },
            ip: { label: "Grado de Protección IP", tipo: "text", placeholder: "Ej: IP55" }
        }
    },
    
    destiladora: {
        nombre: "Destiladora/Columna",
        icono: "🏭",
        campos: {
            marca: { label: "Marca/Fabricante", tipo: "text", placeholder: "Ej: Vogel" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Batch", "Continua", "Flash"] },
            capacidad: { label: "Capacidad (L/h)", tipo: "number", placeholder: "Ej: 5000" },
            numeroPlatos: { label: "Número de Platos", tipo: "number", placeholder: "Ej: 12" },
            tipoPlatos: { label: "Tipo de Platos", tipo: "text", placeholder: "Ej: Burbuja, Válvula" },
            material: { label: "Material", tipo: "text", placeholder: "Ej: Acero inoxidable 304" },
            presionOperacion: { label: "Presión de Operación (bar)", tipo: "number", placeholder: "Ej: 1.5" },
            temperaturaMax: { label: "Temperatura Máx (°C)", tipo: "number", placeholder: "Ej: 120" }
        }
    },
    
    intercambiador: {
        nombre: "Intercambiador de Calor",
        icono: "🌡️",
        campos: {
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: Alfa Laval" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Placas", "Coraza y Tubos", "Espiral", "Aletas"] },
            superficie: { label: "Superficie de Intercambio (m²)", tipo: "number", placeholder: "Ej: 45.5" },
            presionMax: { label: "Presión Máxima (bar)", tipo: "number", placeholder: "Ej: 10" },
            tempMax: { label: "Temperatura Máxima (°C)", tipo: "number", placeholder: "Ej: 150" },
            materialPlacas: { label: "Material", tipo: "text", placeholder: "Ej: Acero inox 316, Titanio" }
        }
    },
    
    valvula: {
        nombre: "Válvula de Control",
        icono: "🔧",
        campos: {
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: Fisher, Masoneilan" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Globo", "Mariposa", "Esfera", "Diafragma", "Compuerta"] },
            diametro: { label: "Diámetro (pulg)", tipo: "text", placeholder: "Ej: 4 pulg" },
            materialCuerpo: { label: "Material del Cuerpo", tipo: "text", placeholder: "Ej: Acero al carbono" },
            actuador: { label: "Tipo de Actuador", tipo: "select", opciones: ["Neumático", "Eléctrico", "Hidráulico", "Manual"] },
            posicionador: { label: "Modelo Posicionador", tipo: "text", placeholder: "Ej: DVC6200" }
        }
    },
    
    compresor: {
        nombre: "Compresor de Aire/Gas",
        icono: "💨",
        campos: {
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: Atlas Copco, Ingersoll" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Tornillo", "Pistón", "Centrífugo"] },
            capacidad: { label: "Capacidad (CFM)", tipo: "number", placeholder: "Ej: 500" },
            presion: { label: "Presión (psi/bar)", tipo: "text", placeholder: "Ej: 100 psi" },
            potencia: { label: "Potencia (kW)", tipo: "number", placeholder: "Ej: 75" }
        }
    },
    
    filtro: {
        nombre: "Filtro/Separador",
        icono: "🔍",
        campos: {
            tipo: { label: "Tipo", tipo: "select", opciones: ["Cesta", "Cartucho", "Malla", "Ciclón", "Hidráulico"] },
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: Pall, 3M" },
            capacidad: { label: "Capacidad (m³/h)", tipo: "number", placeholder: "Ej: 200" },
            micraje: { label: "Micraje/Tamaño", tipo: "text", placeholder: "Ej: 50 micras" },
            materialElemento: { label: "Material del Elemento", tipo: "text", placeholder: "Ej: Acero inox, Polipropileno" }
        }
    },
    
    generador: {
        nombre: "Generador/Planta Eléctrica",
        icono: "🔌",
        campos: {
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: Caterpillar, Cummins" },
            modelo: { label: "Modelo", tipo: "text", placeholder: "Ej: C18" },
            potencia: { label: "Potencia (kW/kVA)", tipo: "text", placeholder: "Ej: 500 kW" },
            voltaje: { label: "Voltaje de Salida", tipo: "text", placeholder: "Ej: 480V/3F/60Hz" },
            combustible: { label: "Tipo de Combustible", tipo: "select", opciones: ["Diésel", "Gas Natural", "Biodiésel"] },
            capacidadTanque: { label: "Capacidad Tanque (L)", tipo: "number", placeholder: "Ej: 1000" }
        }
    },
    
    turbina: {
        nombre: "Turbina",
        icono: "🌀",
        campos: {
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: Elliott, Dresser-Rand" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Vapor", "Gas", "Hidráulica"] },
            potencia: { label: "Potencia (HP)", tipo: "number", placeholder: "Ej: 2000" },
            rpm: { label: "RPM", tipo: "number", placeholder: "Ej: 3600" },
            presionEntrada: { label: "Presión Entrada (bar)", tipo: "number", placeholder: "Ej: 42" },
            presionSalida: { label: "Presión Salida (bar)", tipo: "number", placeholder: "Ej: 8" }
        }
    },

    condensador: {
        nombre: "Condensador de Alcohol",
        icono: "❄️",
        campos: {
            marca: { label: "Marca/Fabricante", tipo: "text", placeholder: "Ej: Alfa Laval, APV" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Placas", "Coraza y Tubos", "Aire", "Evaporativo"] },
            superficie: { label: "Superficie de Intercambio (m²)", tipo: "number", placeholder: "Ej: 120" },
            capacidad: { label: "Capacidad de Condensación (kg/h)", tipo: "number", placeholder: "Ej: 5000" },
            presionMax: { label: "Presión Máxima (bar)", tipo: "number", placeholder: "Ej: 3" },
            tempEntradaVapor: { label: "Temp. Entrada Vapor (°C)", tipo: "number", placeholder: "Ej: 95" },
            tempSalidaLiquido: { label: "Temp. Salida Líquido (°C)", tipo: "number", placeholder: "Ej: 35" },
            materialTubos: { label: "Material Tubos/Placas", tipo: "text", placeholder: "Ej: Acero inox 316, Titanio" }
        }
    },

    caldera: {
        nombre: "Caldera de Vapor",
        icono: "🔥",
        campos: {
            marca: { label: "Marca/Fabricante", tipo: "text", placeholder: "Ej: Cleaver-Brooks, Miura" },
            modelo: { label: "Modelo", tipo: "text", placeholder: "Ej: CB-700-800" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Pirotubular", "Acuotubular", "Eléctrica", "Recuperación Calor"] },
            capacidadVapor: { label: "Capacidad (kg/h)", tipo: "number", placeholder: "Ej: 8000" },
            presionOperacion: { label: "Presión de Operación (bar)", tipo: "number", placeholder: "Ej: 10" },
            presionMaxima: { label: "Presión Máxima (bar)", tipo: "number", placeholder: "Ej: 12" },
            temperaturaVapor: { label: "Temperatura Vapor (°C)", tipo: "number", placeholder: "Ej: 180" },
            combustible: { label: "Tipo de Combustible", tipo: "select", opciones: ["Gas Natural", "Diésel", "Biogás", "Bagazo", "Eléctrico"] },
            eficiencia: { label: "Eficiencia (%)", tipo: "number", placeholder: "Ej: 85" },
            capacidadAgua: { label: "Capacidad de Agua (m³)", tipo: "number", placeholder: "Ej: 15" }
        }
    },

    desaireador: {
        nombre: "Desaireador",
        icono: "💧",
        campos: {
            marca: { label: "Marca/Fabricante", tipo: "text", placeholder: "Ej: Cleaver-Brooks, Spirax Sarco" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Atmosférico", "A Presión", "Vacío"] },
            capacidad: { label: "Capacidad (m³/h)", tipo: "number", placeholder: "Ej: 50" },
            presionOperacion: { label: "Presión de Operación (bar)", tipo: "number", placeholder: "Ej: 0.5" },
            temperatura: { label: "Temperatura de Salida (°C)", tipo: "number", placeholder: "Ej: 105" },
            materialCarcasa: { label: "Material Carcasa", tipo: "text", placeholder: "Ej: Acero al carbono" },
            materialInternos: { label: "Material Internos", tipo: "text", placeholder: "Ej: Acero inox 304" },
            oxigenoResidual: { label: "Oxígeno Residual (ppb)", tipo: "number", placeholder: "Ej: 7" }
        }
    },

    torreEnfriamiento: {
        nombre: "Torre de Enfriamiento",
        icono: "🌊",
        campos: {
            marca: { label: "Marca/Fabricante", tipo: "text", placeholder: "Ej: Baltimore Aircoil, Evapco" },
            modelo: { label: "Modelo", tipo: "text", placeholder: "Ej: FXV-448" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Contracorriente", "Cruce de Flujo", "Híbrida", "Cerrada"] },
            capacidad: { label: "Capacidad Térmica (kW)", tipo: "number", placeholder: "Ej: 2000" },
            caudalAgua: { label: "Caudal de Agua (m³/h)", tipo: "number", placeholder: "Ej: 300" },
            rangoTemp: { label: "Rango de Temp. (°C)", tipo: "text", placeholder: "Ej: 35/30" },
            aproximacion: { label: "Aproximación (°C)", tipo: "number", placeholder: "Ej: 3" },
            numeroVentiladores: { label: "Número de Ventiladores", tipo: "number", placeholder: "Ej: 4" },
            potenciaVentiladores: { label: "Potencia Ventiladores (kW c/u)", tipo: "number", placeholder: "Ej: 15" },
            materialEstructura: { label: "Material Estructura", tipo: "text", placeholder: "Ej: Fibra de vidrio, Acero galvanizado" }
        }
    },

    pozoAgua: {
        nombre: "Pozo de Agua",
        icono: "🕳️",
        campos: {
            numeroPozo: { label: "Número de Pozo", tipo: "text", placeholder: "Ej: Pozo #1" },
            profundidad: { label: "Profundidad Total (m)", tipo: "number", placeholder: "Ej: 120" },
            diametro: { label: "Diámetro (pulg)", tipo: "text", placeholder: "Ej: 12 pulg" },
            caudalMax: { label: "Caudal Máximo (m³/h)", tipo: "number", placeholder: "Ej: 80" },
            nivelEstatico: { label: "Nivel Estático (m)", tipo: "number", placeholder: "Ej: 25" },
            nivelDinamico: { label: "Nivel Dinámico (m)", tipo: "number", placeholder: "Ej: 45" },
            bombaInstalada: { label: "Bomba Instalada", tipo: "text", placeholder: "Ej: P-6501A" },
            tipoBomba: { label: "Tipo de Bomba", tipo: "text", placeholder: "Ej: Sumergible, Centrífuga" },
            motor: { label: "Motor Asociado", tipo: "text", placeholder: "Ej: M-6501A" },
            potenciaMotor: { label: "Potencia Motor (kW)", tipo: "number", placeholder: "Ej: 55" },
            materialTuberia: { label: "Material Tubería", tipo: "text", placeholder: "Ej: PVC, Acero galvanizado" }
        }
    },

    montacargas: {
        nombre: "Montacargas",
        icono: "🚧",
        campos: {
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: Toyota, Hyster, Yale" },
            modelo: { label: "Modelo", tipo: "text", placeholder: "Ej: 8FGU25" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Combustión", "Eléctrico", "Gas LP", "Diesel"] },
            capacidadCarga: { label: "Capacidad de Carga (kg)", tipo: "number", placeholder: "Ej: 2500" },
            alturaElevacion: { label: "Altura de Elevación (m)", tipo: "number", placeholder: "Ej: 4.5" },
            tipoMastil: { label: "Tipo de Mástil", tipo: "select", opciones: ["Simple", "Doble", "Triple", "Cuádruple"] },
            desplazamientoLateral: { label: "Desplazamiento Lateral", tipo: "select", opciones: ["Sí", "No"] },
            numeroSerie: { label: "Número de Serie", tipo: "text", placeholder: "Ej: F12345" },
            horometro: { label: "Horómetro (horas)", tipo: "number", placeholder: "Ej: 8540" },
            neumaticos: { label: "Tipo de Neumáticos", tipo: "select", opciones: ["Neumáticos", "Sólidos", "Superelásticos"] }
        }
    },

    torno: {
        nombre: "Torno",
        icono: "⚙️",
        campos: {
            marca: { label: "Marca/Fabricante", tipo: "text", placeholder: "Ej: Mazak, DMG Mori, Haas" },
            modelo: { label: "Modelo", tipo: "text", placeholder: "Ej: QT-200" },
            tipo: { label: "Tipo", tipo: "select", opciones: ["Paralelo", "CNC", "Vertical", "Automático"] },
            carreraX: { label: "Carrera Eje X (mm)", tipo: "number", placeholder: "Ej: 200" },
            carreraZ: { label: "Carrera Eje Z (mm)", tipo: "number", placeholder: "Ej: 500" },
            diametroMax: { label: "Diámetro Máximo (mm)", tipo: "number", placeholder: "Ej: 380" },
            longitudMax: { label: "Longitud Máxima (mm)", tipo: "number", placeholder: "Ej: 750" },
            potenciaMotor: { label: "Potencia Motor (kW)", tipo: "number", placeholder: "Ej: 11" },
            rpmMax: { label: "RPM Máximas", tipo: "number", placeholder: "Ej: 6000" },
            numeroHerramientas: { label: "Número de Herramientas", tipo: "number", placeholder: "Ej: 12" },
            control: { label: "Control CNC", tipo: "text", placeholder: "Ej: Fanuc, Siemens, Mazatrol" },
            peso: { label: "Peso Máquina (kg)", tipo: "number", placeholder: "Ej: 3500" }
        }
    },
    
    equipoGeneral: {
        nombre: "Equipo General",
        icono: "🔧",
        campos: {
            marca: { label: "Marca", tipo: "text", placeholder: "Ej: Siemens" },
            modelo: { label: "Modelo", tipo: "text", placeholder: "Ej: XYZ-123" },
            numeroSerie: { label: "Número de Serie", tipo: "text", placeholder: "Ej: SN123456" },
            capacidad: { label: "Capacidad/Especificación", tipo: "text", placeholder: "Ej: Según datasheet" }
        }
    },

    fosa: {
    nombre: "Fosa",
    icono: "🕳️",
    campos: {
        marca: { label: "Marca", tipo: "text", placeholder: "Ej: Industrial XYZ" },
        tipoFosa: { label: "Tipo de Fosa", tipo: "select", opciones: ["Recolección", "Sedimentación", "Mezcla", "Tratamiento"] },
        capacidad: { label: "Capacidad (m3)", tipo: "text", placeholder: "Ej: 50 m3" },
        material: { label: "Material", tipo: "text", placeholder: "Ej: Concreto armado" },
        profundidad: { label: "Profundidad", tipo: "text", placeholder: "Ej: 3 m" }
    }
}
};

// Datos de personal por defecto (solo si está vacío)
if (personal.length === 0) {
    personal = [
        { nombre: "Juan Pérez", cedula:"", cargo: "Mecánico no", estado: "En Planta", horas: 110, eficiencia: 92 },
        { nombre: "Ana Gómez", cargo: "Electricista Jefa", estado: "Libre", horas: 85, eficiencia: 88 },
        { nombre: "Carlos Ruiz", cargo: "Técnico de Mantenimiento", estado: "En Planta", horas: 72, eficiencia: 75 }
    ];
}

// Registro global de actividades
// Cargar actividades desde localStorage (solo si está vacío)
// ===============================
// CARGAR DATOS DESDE SERVIDOR
// ===============================

async function cargarDatosIniciales() {
    try {
        registroActividades = await ApiService.getActividades();
        solicitudesCompra = await ApiService.getSolicitudes();
        proyectos = await ApiService.getProyectos();
        preventivos = await ApiService.getPreventivos();

        console.log("✅ Datos cargados desde servidor");

    } catch (error) {
        console.error("❌ Error cargando datos:", error);
    }
}

// Ejecutar al iniciar
cargarDatosIniciales();

// 🔄 SINCRONIZACIÓN AUTOMÁTICA (AQUÍ VA)
setInterval(async () => {
    await cargarDatosIniciales();
    console.log("🔄 Datos sincronizados con servidor");
}, 5000);

function renderizarControlCostos() {
    const contenedor = document.getElementById('contenedor-principal');
    
    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr); max-width: 1000px; margin: 0 auto;">    

                <!-- Tarjeta Solicitudes -->
                <div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; min-height: 200px; display: flex; flex-direction: column; justify-content: center; align-items: center;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.15)'" 
                     onmouseout="this.style.transform=''; this.style.boxShadow=''"
                     onclick="renderizarSolicitudesCompra()">
                    <div style="font-size: 64px; margin-bottom: 20px;">📝</div>
                    <h3 style="color: #1e293b; font-size: 24px; margin-bottom: 10px;">Solicitudes</h3>
                    <p style="color: #64748b; font-size: 14px; text-align: center;">
                        Peticiones de compra por área
                    </p>
                    <span style="background: #fef3c7; color: #92400e; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 15px;">
                        ${solicitudesCompra.length} pendientes
                    </span>
                </div>

                <!-- Tarjeta Proyectos -->
<div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; min-height: 200px; display: flex; flex-direction: column; justify-content: center; align-items: center;" 
     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.15)'" 
     onmouseout="this.style.transform=''; this.style.boxShadow=''"
     onclick="renderizarProyectos()">
    <div style="font-size: 64px; margin-bottom: 20px;">🏗️</div>
    <h3 style="color: #1e293b; font-size: 24px; margin-bottom: 10px;">Proyectos</h3>
    <p style="color: #64748b; font-size: 14px; text-align: center;">
        Gestión de proyectos y presupuestos
    </p>
    <span style="background: #dbeafe; color: #1e40af; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 15px;">
        ${proyectos ? proyectos.length : 0} activos
    </span>
</div>

            </div>
        </div>
    `;
}

function renderizarMenuPlanificacion() {
    const contenedor = document.getElementById('contenedor-principal');
    
    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr); max-width: 1200px; margin: 0 auto;">
                
                <!-- Tarjeta 1: Planificación de Inspecciones -->
                <div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; min-height: 220px; display: flex; flex-direction: column; justify-content: center; align-items: center;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.15)'" 
                     onmouseout="this.style.transform=''; this.style.boxShadow=''"
                     onclick="renderizarPlanificacionInspecciones()">
                    <div style="font-size: 64px; margin-bottom: 20px;">🔍</div>
                    <h3 style="color: #1e293b; font-size: 22px; margin-bottom: 10px;">Cronograma de Inspecciones</h3>
                    <p style="color: #64748b; font-size: 14px; text-align: center; padding: 0 20px;">
                        Programación de inspecciones rutinarias por área y equipo
                    </p>
                    <span style="background: #dbeafe; color: #1e40af; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 15px;">
                        ${obtenerContadorInspecciones()} programadas
                    </span>
                </div>

                <!-- Tarjeta 2: Cronograma de Formatos -->
                <div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; min-height: 220px; display: flex; flex-direction: column; justify-content: center; align-items: center;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.15)'" 
                     onmouseout="this.style.transform=''; this.style.boxShadow=''"
                     onclick="renderizarPlanifCalendarioFormatos()">
                    <div style="font-size: 64px; margin-bottom: 20px;">📋</div>
                    <h3 style="color: #1e293b; font-size: 22px; margin-bottom: 10px;">Cronograma Formatos</h3>
                    <p style="color: #64748b; font-size: 14px; text-align: center; padding: 0 20px;">
                        Aplicación de formatos de inspección y checklists programados
                    </p>
                    <span style="background: #fef3c7; color: #92400e; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 15px;">
                        ${obtenerContadorPlanifFormatos()} pendientes
                    </span>
                </div>

                <!-- Tarjeta Preventivos -->
                <div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; min-height: 200px; display: flex; flex-direction: column; justify-content: center; align-items: center;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.15)'" 
                     onmouseout="this.style.transform=''; this.style.boxShadow=''"
                     onclick="renderizarAreasPreventivo()">
                    <div style="font-size: 64px; margin-bottom: 20px;">📅</div>
                    <h3 style="color: #1e293b; font-size: 24px; margin-bottom: 10px;">Hallazgos Inspecciones</h3>
                    <p style="color: #64748b; font-size: 14px; text-align: center;">
                        Hallazgos de inspección por área
                    </p>
                    <span style="background: #d1fae5; color: #065f46; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 15px;">
                        ${preventivos.length} hallazgos
                    </span>
                </div>

            </div>
        </div>
    `;
}

// Funciones temporales para contadores (luego las conectamos a datos reales)
function obtenerContadorInspecciones() {
    // Por ahora retorna 0, luego conectaremos a localStorage
    const inspecciones = JSON.parse(localStorage.getItem('planificacionInspecciones')) || [];
    return inspecciones.length;
}

function obtenerContadorFormatos() {
    const formatos = JSON.parse(localStorage.getItem('cronogramaFormatos')) || [];
    const hoy = new Date().toISOString().split('T')[0];
    return formatos.filter(f => f.fechaProgramada === hoy && f.estado !== 'Completado').length;
}

function obtenerContadorCotidiana() {
    const tareas = JSON.parse(localStorage.getItem('planificacionCotidiana')) || [];
    const hoy = new Date().toISOString().split('T')[0];
    return tareas.filter(t => t.fecha === hoy && t.estado !== 'Completada').length;
}

// ============================================
// MÓDULO 1: PLANIFICACIÓN DE INSPECCIONES
// ============================================

function renderizarPlanificacionInspecciones() {
const contenedor = document.getElementById('contenedor-principal');
const titulo = document.querySelector('.header-left h2');
const subtitulo = document.querySelector('.header-left .subtitle');

if(titulo) titulo.innerText = 'Planificación de Inspecciones';
if(subtitulo) subtitulo.innerText = 'CRONOGRAMA MENSUAL DE INSPECCIONES';

document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));

const mesActual = localStorage.getItem('mesInspeccionSeleccionado') || 'enero';
const datosMes = planificacionInspecciones2026[mesActual];

// ✅ SOLUCIÓN DEL ERROR
const registros = JSON.parse(localStorage.getItem('registrosInspecciones')) || [];

if (!datosMes || !datosMes.areas.length) {
contenedor.innerHTML = `
<div class="dashboard-wrapper">
<div class="chart-box" style="text-align: center; padding: 60px;">
<h3 style="color: #64748b;">Mes no disponible</h3>
</div>
</div>
`;
return;
}

const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const opcionesMeses = meses.map(m => 
`<option value="${m}" ${m === mesActual ? 'selected' : ''}>${m.charAt(0).toUpperCase() + m.slice(1)} 2026</option>`
).join('');

// HEADER DÍAS
let headerDias = '';
for (let i = 1; i <= datosMes.diasMes; i++) {
const letraDia = datosMes.diasSemana[i-1] || '';
const esFinDeSemana = letraDia === 'S' || letraDia === 'D';
const colorHeader = esFinDeSemana ? 'background:#f3f4f6;color:#374151;' : 'background:#1e293b;color:white;';

headerDias += `
<th style="min-width:28px;padding:4px;text-align:center;font-size:10px;border:1px solid #374151;${colorHeader}">
${i}<br><small>${letraDia}</small>
</th>
`;
}

// FILAS
let filasAreas = '';

datosMes.areas.forEach((area, index) => {
let celdasDias = '';

for (let dia = 1; dia <= datosMes.diasMes; dia++) {

const esDiaInspeccion = area.diasInspeccion.includes(dia);
const letraDia = datosMes.diasSemana[dia-1] || '';
const esFinDeSemana = letraDia === 'S' || letraDia === 'D';

if (esDiaInspeccion) {

const registro = registros.find(r =>
r.mes === mesActual &&
r.areaIndex === index &&
r.dia === dia &&
String(r.estado).toLowerCase() === 'realizada'
);

const color = registro ? '#22c55e' : '#ef4444';

celdasDias += `
<td 
style="border:1px solid #d1d5db; padding:0; text-align:center; background:${color}; cursor:pointer;"
onclick="registrarInspeccion('${mesActual}', ${index}, ${dia})"
title="${registro ? 'Realizada' : 'Pendiente'}"
></td>
`;

} else {

const bgFinde = esFinDeSemana ? '#f9fafb' : '#ffffff';

celdasDias += `
<td style="border:1px solid #d1d5db; background:${bgFinde};"></td>
`;
}
}

filasAreas += `
<tr style="background:#ffffff;">
<td style="border:1px solid #d1d5db; padding:8px 12px; font-size:12px; color:#1e293b;">
${area.nombre}
</td>
${celdasDias}
<td style="border:1px solid #d1d5db; padding:6px;">
<input type="text" placeholder="Observación..."
style="width:100%; border:none; background:transparent; font-size:11px;"
onchange="guardarObservacion('${mesActual}', ${index}, this.value)">
</td>
</tr>
`;
});

contenedor.innerHTML = `
<div class="dashboard-wrapper">

<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding:0 24px;">
<button onclick="renderizarMenuPlanificacion()" style="background:#64748b;color:white;border:none;padding:10px 20px;border-radius:8px;">
← Volver
</button>

<div style="display:flex; gap:10px; align-items:center;">
<h2 style="color:white;">${datosMes.nombre}</h2>
<select onchange="cambiarMesInspeccion(this.value)">
${opcionesMeses}
</select>
</div>

<button onclick="exportarCronogramaPDF('${mesActual}')" style="background:#3b82f6;color:white;border:none;padding:10px 20px;border-radius:8px;">
Exportar PDF
</button>
</div>

<div style="padding:0 24px; overflow-x:auto;">
<table style="width:100%; border-collapse:collapse; font-size:12px; background:white;">
<thead>
<tr style="background:#1e293b;color:white;">
<th style="padding:10px;">Tareas</th>
${headerDias}
<th>Obs</th>
</tr>
</thead>
<tbody>
${filasAreas}
</tbody>
</table>
</div>

<!-- LEYENDA -->
<div style="margin-top:15px; display:flex; gap:20px; padding:15px; background:white;">
<div style="display:flex; align-items:center; gap:8px;">
<div style="width:20px;height:20px;background:#ef4444;"></div>
<span style="color:#1f2937;">Pendiente</span>
</div>
<div style="display:flex; align-items:center; gap:8px;">
<div style="width:20px;height:20px;background:#22c55e;"></div>
<span style="color:#1f2937;">Realizada</span>
</div>
</div>

</div>
`;
}


function cambiarMesInspeccion(mes) {
    localStorage.setItem('mesInspeccionSeleccionado', mes);
    renderizarPlanificacionInspecciones();
}

function registrarInspeccion(mes, areaIndex, dia) {
    const area = planificacionInspecciones2026[mes].areas[areaIndex];
    const fecha = `${mes} ${dia}, 2026`;
    
    const modal = document.getElementById('miModal');
    const detalle = document.getElementById('detalle-equipo');
    
    document.getElementById('modal-titulo').innerText = 'Confirmar Inspección';
    
    detalle.innerHTML = `
        <div style="padding: 20px; text-align: center;">
            
            <h3 style="margin-bottom: 15px; color: #1e293b;">
                ${area.nombre}
            </h3>

            <p style="color: #64748b; margin-bottom: 25px;">
                📅 ${fecha}
            </p>

            <div style="
                background: #f0fdf4;
                border: 1px solid #bbf7d0;
                padding: 15px;
                border-radius: 8px;
                margin-bottom: 20px;
                color: #166534;
                font-weight: 500;
            ">
                ¿Marcar esta inspección como realizada?
            </div>

            <div style="display: flex; gap: 10px;">
                
                <button onclick="cerrarFicha()"
                    style="flex: 1; background: #6b7280; color: white; border: none; padding: 12px; border-radius: 6px; cursor: pointer;">
                    Cancelar
                </button>

                <button onclick="guardarRegistroInspeccion('${mes}', ${areaIndex}, ${dia})"
                    style="flex: 1; background: #22c55e; color: white; border: none; padding: 12px; border-radius: 6px; cursor: pointer;">
                    ✔ Confirmar
                </button>

            </div>

        </div>
    `;
    
    modal.style.display = "block";
}

function guardarRegistroInspeccion(mes, areaIndex, dia) {
    const estado = document.getElementById('estado-inspeccion').value;
    const observaciones = document.getElementById('observaciones-inspeccion').value;
    const tecnico = document.getElementById('tecnico-inspeccion').value;
    
    // Guardar en localStorage
    const registro = {
        mes: mes,
        areaIndex: areaIndex,
        dia: dia,
        estado: estado,
        observaciones: observaciones,
        tecnico: tecnico,
        fechaRegistro: new Date().toISOString()
    };
    
    let registros = JSON.parse(localStorage.getItem('registrosInspecciones')) || [];
    registros.push(registro);
    localStorage.setItem('registrosInspecciones', JSON.stringify(registros));
    
    alert('Inspección registrada correctamente');
    cerrarFicha();
}

function guardarObservacion(mes, areaIndex, valor) {
    // Guardar observación en localStorage
    let observaciones = JSON.parse(localStorage.getItem('observacionesInspecciones')) || {};
    if (!observaciones[mes]) observaciones[mes] = {};
    observaciones[mes][areaIndex] = valor;
    localStorage.setItem('observacionesInspecciones', JSON.stringify(observaciones));
}

// ============================================
// EXPORTAR CRONOGRAMA MENSUAL A PDF
// ============================================

function exportarCronogramaPDF(mes) {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
        alert("Error: Librería PDF no cargada");
        return;
    }
    
    const datosMes = planificacionInspecciones2026[mes];
    if (!datosMes || !datosMes.areas.length) {
        alert("No hay datos para exportar");
        return;
    }
    
    // Configurar documento horizontal (landscape) - A4 completo
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4'
    });
    
    // Dimensiones A4 landscape: 297mm x 210mm
    // Márgenes reducidos para aprovechar espacio
    const marginLeft = 8;
    const marginRight = 8;
    const marginTop = 8;
    const marginBottom = 8;
    
    const pageWidth = 297 - marginLeft - marginRight;  // 281mm útil
    const pageHeight = 210 - marginTop - marginBottom; // 194mm útil
    
    // Colores
    const colorPrimario = [0, 86, 179];
    const colorSecundario = [30, 41, 59];
    const colorFondo = [248, 250, 252];
    const colorVerde = [34, 197, 94];
    
    // ===== HEADER COMPACTO =====
    // Solo una línea con el título del mes
    doc.setFillColor(...colorPrimario);
    doc.rect(marginLeft, marginTop, pageWidth, 10, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`CRONOGRAMA DE INSPECCIONES - ${datosMes.nombre.toUpperCase()}`, marginLeft + 5, marginTop + 7);
    
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text(`Áreas: ${datosMes.areas.length} | Gen: ${new Date().toLocaleDateString('es-ES')}`, marginLeft + pageWidth - 60, marginTop + 7);
    
    // ===== TABLA =====
    const startY = marginTop + 12;
    const availableHeight = pageHeight - 25; // Espacio para tabla + leyenda
    
    // Calcular altura de filas dinámicamente
    const numAreas = datosMes.areas.length;
    const headerHeight = 10; // Header de días
    const leyendaHeight = 12;
    const tableHeight = availableHeight - leyendaHeight;
    const rowHeight = Math.min(7, (tableHeight - headerHeight) / numAreas);
    
    // Ancho de columnas optimizado
    const colAreaWidth = 70;   // Área
    const colObsWidth = 0;     // Eliminamos columna observaciones para ganar espacio
    const diasWidth = pageWidth - colAreaWidth; // Resto para días
    
    // Ancho por día (distribuir equitativamente)
    const colWidthDia = diasWidth / datosMes.diasMes;
    
    const startX = marginLeft;
    
    // Dibujar borde exterior
    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.2);
    doc.rect(startX, startY, pageWidth, headerHeight + (numAreas * rowHeight));
    
    // ===== HEADER DE DÍAS =====
    let y = startY;
    
    // Fondo header días
    doc.setFillColor(...colorSecundario);
    doc.rect(startX, y, pageWidth, headerHeight, 'F');
    
    // Texto "TAREAS" en esquina
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7);
    doc.setFont("helvetica", "bold");
    doc.text("ÁREA / TAREAS", startX + 3, y + 6);
    
    // Días del mes (números arriba, letras abajo)
    doc.setFontSize(6);
    doc.setFont("helvetica", "normal");
    
    // Primera fila: números
    for (let i = 1; i <= datosMes.diasMes; i++) {
        const x = startX + colAreaWidth + (i - 1) * colWidthDia;
        const letraDia = datosMes.diasSemana[i - 1] || '';
        const esFinDeSemana = letraDia === 'S' || letraDia === 'D';
        
        // Fondo diferente para fin de semana en header
        if (esFinDeSemana) {
            doc.setFillColor(100, 116, 139); // Gris más oscuro para finde
            doc.rect(x, y, colWidthDia, headerHeight/2, 'F');
        }
        
        // Número
        doc.setTextColor(255, 255, 255);
        const numStr = i.toString();
        doc.text(numStr, x + colWidthDia/2, y + 3.5, { align: 'center' });
    }
    
    // Segunda fila: letras de días
    y += headerHeight/2;
    for (let i = 1; i <= datosMes.diasMes; i++) {
        const x = startX + colAreaWidth + (i - 1) * colWidthDia;
        const letraDia = datosMes.diasSemana[i - 1] || '';
        
        doc.setTextColor(200, 200, 200);
        doc.text(letraDia, x + colWidthDia/2, y + 3.5, { align: 'center' });
    }
    
    y += headerHeight/2;
    
    // ===== FILAS DE ÁREAS =====
    datosMes.areas.forEach((area, index) => {
        const rowY = y + (index * rowHeight);
        
        // Alternar color de fondo
        if (index % 2 === 0) {
            doc.setFillColor(255, 255, 255);
        } else {
            doc.setFillColor(...colorFondo);
        }
        doc.rect(startX, rowY, pageWidth, rowHeight, 'F');
        
        // Línea divisoria horizontal
        doc.setDrawColor(220, 220, 220);
        doc.line(startX, rowY, startX + pageWidth, rowY);
        
        // Nombre del área (muy compacto)
        doc.setTextColor(30, 41, 59);
        doc.setFontSize(6);
        doc.setFont("helvetica", "normal");
        
        let nombreArea = area.nombre;
        // Truncar según el espacio disponible
        const maxChars = Math.floor(colAreaWidth / 1.5); // Aprox 45 caracteres
        if (nombreArea.length > maxChars) {
            nombreArea = nombreArea.substring(0, maxChars - 3) + '...';
        }
        doc.text(nombreArea, startX + 2, rowY + rowHeight/2 + 1.5);
        
        // Línea vertical separadora área/días
        doc.setDrawColor(150, 150, 150);
        doc.line(startX + colAreaWidth, rowY, startX + colAreaWidth, rowY + rowHeight);
        
        // Días de inspección (cuadros verdes)
        for (let dia = 1; dia <= datosMes.diasMes; dia++) {
            const x = startX + colAreaWidth + (dia - 1) * colWidthDia;
            const esDiaInspeccion = area.diasInspeccion.includes(dia);
            const letraDia = datosMes.diasSemana[dia - 1] || '';
            const esFinDeSemana = letraDia === 'S' || letraDia === 'D';
            
            // Margen interno para el cuadro de color
            const padding = 0.8;
            
            if (esDiaInspeccion) {
                // Cuadro verde (más pequeño para no tapar todo)
                doc.setFillColor(...colorVerde);
                doc.rect(x + padding, rowY + padding, colWidthDia - (padding*2), rowHeight - (padding*2), 'F');
            } else if (esFinDeSemana) {
                // Fondo gris muy sutil para fin de semana
                doc.setFillColor(241, 245, 249);
                doc.rect(x, rowY, colWidthDia, rowHeight, 'F');
            }
            
            // Línea vertical separadora de días (muy sutil)
            if (dia < datosMes.diasMes) {
                doc.setDrawColor(230, 230, 230);
                doc.line(x + colWidthDia, rowY, x + colWidthDia, rowY + rowHeight);
            }
        }
    });
    
    // Línea final de tabla
    const finalY = y + (numAreas * rowHeight);
    doc.line(startX, finalY, startX + pageWidth, finalY);
    
    // ===== LEYENDA COMPACTA =====
    const leyendaY = finalY + 4;
    
    doc.setFontSize(7);
    doc.setTextColor(...colorSecundario);
    doc.setFont("helvetica", "bold");
    doc.text("LEYENDA:", marginLeft, leyendaY + 3);
    
    // Cuadro verde
    doc.setFillColor(...colorVerde);
    doc.rect(marginLeft + 20, leyendaY, 4, 4, 'F');
    doc.setFont("helvetica", "normal");
    doc.text("Inspección programada", marginLeft + 26, leyendaY + 3);
    
    // Cuadro gris finde
    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(200, 200, 200);
    doc.rect(marginLeft + 75, leyendaY, 4, 4, 'FD');
    doc.text("Fin de semana", marginLeft + 81, leyendaY + 3);
    
    // Cuadro blanco normal
    doc.setFillColor(255, 255, 255);
    doc.rect(marginLeft + 120, leyendaY, 4, 4, 'FD');
    doc.text("Sin inspección", marginLeft + 126, leyendaY + 3);
    
    // Guardar
    const nombreMes = datosMes.nombre.replace(/\s+/g, '_').toLowerCase();
    doc.save(`Cronograma_${nombreMes}.pdf`);
}
function nuevaInspeccionProgramada() {
    alert('Función para crear nueva inspección programada - En desarrollo');
}

// ============================================
// MÓDULO 3: PLANIFICACIÓN COTIDIANA
// ============================================

function renderizarPlanificacionCotidiana() {
    const contenedor = document.getElementById('contenedor-principal');
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if(titulo) titulo.innerText = 'Planificación Cotidiana';
    if(subtitulo) subtitulo.innerText = 'TAREAS DIARIAS, SEMANALES Y MENSUALES';
    
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    
    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <!-- Botón volver -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding: 0 24px;">
                <button onclick="renderizarMenuPlanificacion()" style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                    ← Volver a Planificación
                </button>
                <button onclick="nuevaTareaCotidiana()" class="btn-primary">
                    + Nueva Tarea
                </button>
            </div>
            
            <!-- Contenido inicial -->
            <div style="padding: 0 24px;">
                <div class="chart-box" style="text-align: center; padding: 60px;">
                    <span style="font-size: 48px;">📅</span>
                    <h3 style="color: #64748b; margin-top: 20px;">Planificación Cotidiana</h3>
                    <p style="color: #94a3b8; margin-top: 10px;">Aquí se mostrarán las tareas programadas para hoy</p>
                </div>
            </div>
        </div>
    `;
}

function nuevaTareaCotidiana() {
    alert('Función para crear nueva tarea cotidiana - En desarrollo');
}

function renderizarSolicitudesCompra() {
    const contenedor = document.getElementById('contenedor-principal');
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if(titulo) titulo.innerText = 'Solicitudes de Compra';
    if(subtitulo) subtitulo.innerText = 'GESTIÓN DE PETICIONES POR ÁREA';
    
    // Actualizar navegación
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    
    const pendientes = solicitudesCompra.filter(s => s.estado === 'Pendiente');
    const aprobadas = solicitudesCompra.filter(s => s.estado === 'Aprobada');
    const rechazadas = solicitudesCompra.filter(s => s.estado === 'Rechazada');
    
    let html = `
        <div class="dashboard-wrapper">
            <!-- Botón volver y nueva solicitud -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding: 0 24px;">
                <button onclick="renderizarControlCostos()" style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-size: 14px;">
                    ← Volver a Gestión de Costos
                </button>
                <button onclick="nuevaSolicitudCompra()" class="btn-primary">
                    + Nueva Solicitud
                </button>
            </div>
            
            <!-- Estadísticas -->
            <div class="kpi-grid" style="grid-template-columns: repeat(4, 1fr); margin-bottom: 24px; padding: 0 24px;">
                <div class="kpi-box">
                    <span class="kpi-number">${solicitudesCompra.length}</span>
                    <span class="kpi-suffix">Total</span>
                </div>
                <div class="kpi-box">
                    <span class="kpi-number" style="color: #f59e0b;">${pendientes.length}</span>
                    <span class="kpi-suffix">Pendientes</span>
                </div>
                <div class="kpi-box">
                    <span class="kpi-number" style="color: #10b981;">${aprobadas.length}</span>
                    <span class="kpi-suffix">Aprobadas</span>
                </div>
                <div class="kpi-box">
                    <span class="kpi-number" style="color: #ef4444;">${rechazadas.length}</span>
                    <span class="kpi-suffix">Rechazadas</span>
                </div>
            </div>
            
            <!-- Lista de solicitudes -->
            <div style="padding: 0 24px;">
                ${solicitudesCompra.length === 0 ? `
                    <div class="chart-box" style="text-align: center; padding: 60px;">
                        <span style="font-size: 48px;">📭</span>
                        <h3 style="color: #64748b; margin-top: 20px;">No hay solicitudes registradas</h3>
                        <p style="color: #94a3b8; margin-top: 10px;">Crea una nueva solicitud para comenzar</p>
                    </div>
                ` : `
                    <div class="table-box">
                        <div class="table-header">
                            <span class="table-title">Historial de Solicitudes</span>
                        </div>
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th>Área</th>
                                    <th>Solicitante</th>
                                    <th>Items</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${solicitudesCompra.sort((a, b) => new Date(b.fecha) - new Date(a.fecha)).map(sol => `
                                    <tr>
                                        <td>${new Date(sol.fecha).toLocaleDateString('es-ES')}</td>
                                        <td><strong>${sol.area}</strong></td>
                                        <td>${sol.solicitante}</td>
                                        <td>${sol.items.length} items</td>
                                        <td>
                                            <span class="badge badge-${sol.estado === 'Pendiente' ? 'yellow' : sol.estado === 'Aprobada' ? 'green' : 'red'}">
                                                ${sol.estado}
                                            </span>
                                        </td>
                                        <td>
                                            <button onclick="verDetalleSolicitud(${sol.id})" style="background: #3b82f6; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                                                Ver
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                `}
            </div>
        </div>
    `;
    
    contenedor.innerHTML = html;
}

function renderizarProyectos() {
    const contenedor = document.getElementById('contenedor-principal');
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if(titulo) titulo.innerText = 'Proyectos de Mantenimiento';
    if(subtitulo) subtitulo.innerText = 'GESTIÓN DE PROYECTOS Y PRESUPUESTOS';
    
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    
    const activos = proyectos.filter(p => p.estado === 'Activo');
    const completados = proyectos.filter(p => p.estado === 'Completado');
    const pendientes = proyectos.filter(p => p.estado === 'Pendiente');
    
    let html = `
        <div class="dashboard-wrapper">
            <!-- Botón volver y nuevo proyecto -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding: 0 24px;">
                <button onclick="renderizarControlCostos()" style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                    ← Volver a Gestión de Costos
                </button>
                <button onclick="nuevoProyecto()" class="btn-primary">
                    + Nuevo Proyecto
                </button>
            </div>
            
            <!-- Estadísticas -->
            <div class="kpi-grid" style="grid-template-columns: repeat(4, 1fr); margin-bottom: 24px; padding: 0 24px;">
                <div class="kpi-box">
                    <span class="kpi-number">${proyectos.length}</span>
                    <span class="kpi-suffix">Total</span>
                </div>
                <div class="kpi-box">
                    <span class="kpi-number" style="color: #3b82f6;">${activos.length}</span>
                    <span class="kpi-suffix">Activos</span>
                </div>
                <div class="kpi-box">
                    <span class="kpi-number" style="color: #f59e0b;">${pendientes.length}</span>
                    <span class="kpi-suffix">Pendientes</span>
                </div>
                <div class="kpi-box">
                    <span class="kpi-number" style="color: #10b981;">${completados.length}</span>
                    <span class="kpi-suffix">Completados</span>
                </div>
            </div>
            
            <!-- Lista de proyectos -->
            <div style="padding: 0 24px;">
                ${proyectos.length === 0 ? `
                    <div class="chart-box" style="text-align: center; padding: 60px;">
                        <span style="font-size: 48px;">🏗️</span>
                        <h3 style="color: #64748b; margin-top: 20px;">No hay proyectos registrados</h3>
                        <p style="color: #94a3b8; margin-top: 10px;">Crea un nuevo proyecto para comenzar</p>
                    </div>
                ` : `
                    <div class="card-container">
                        ${proyectos.sort((a, b) => new Date(b.fechaInicio) - new Date(a.fechaInicio)).map(proy => {
                            const totalMateriales = proy.materiales.reduce((sum, m) => sum + (m.costoTotal || 0), 0);
                            const totalConsumibles = proy.consumibles.reduce((sum, c) => sum + (c.costoTotal || 0), 0);
                            const totalProyecto = totalMateriales + totalConsumibles;
                            
                            return `
                            <div class="card" style="cursor: pointer;" onclick="verDetalleProyecto(${proy.id})">
                                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                                    <span class="badge badge-${proy.estado === 'Activo' ? 'blue' : proy.estado === 'Completado' ? 'green' : 'yellow'}">
                                        ${proy.estado}
                                    </span>
                                    <span style="font-size: 12px; color: #64748b;">
                                        ${new Date(proy.fechaInicio).toLocaleDateString('es-ES')}
                                    </span>
                                </div>
                                <h3 style="color: #1e293b; margin-bottom: 10px; font-size: 18px;">
                                    ${proy.nombre}
                                </h3>
                                <p style="color: #64748b; font-size: 14px; margin-bottom: 15px; line-height: 1.4;">
                                    ${proy.descripcion.substring(0, 80)}${proy.descripcion.length > 80 ? '...' : ''}
                                </p>
                                <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 15px; border-top: 1px solid #e5e7eb;">
                                    <div>
                                        <span style="display: block; font-size: 12px; color: #64748b;">Presupuesto</span>
                                        <span style="font-weight: bold; color: #1e293b;">$${totalProyecto.toLocaleString('es-ES', {minimumFractionDigits: 2})}</span>
                                    </div>
                                    <div style="text-align: right;">
                                        <span style="display: block; font-size: 12px; color: #64748b;">Items</span>
                                        <span style="font-weight: bold; color: #1e293b;">${proy.materiales.length + proy.consumibles.length}</span>
                                    </div>
                                </div>
                            </div>
                            `;
                        }).join('')}
                    </div>
                `}
            </div>
        </div>
    `;
    
    contenedor.innerHTML = html;
}

function nuevoProyecto() {
    const contenedor = document.getElementById('contenedor-principal');
    const hoy = new Date().toISOString().split('T')[0];
    
    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <div style="max-width: 1000px; margin: 0 auto;">
                <!-- Header -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <button onclick="renderizarProyectos()" style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                        ← Volver
                    </button>
                    <h2 id="titulo-form-proyecto" style="color: white; margin: 0;">Nuevo Proyecto</h2>
                    <div style="width: 100px;"></div>
                </div>
                
                <!-- Formulario -->
                <div class="chart-box">
                    <form id="form-proyecto" onsubmit="event.preventDefault(); guardarProyecto();">
                        
                        <!-- Info general -->
                        <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                            <div>
                                <label style="display: block; margin-bottom: 8px; color: #374151; font-weight: 600;">Nombre del Proyecto:</label>
                                <input type="text" id="proy-nombre" placeholder="Ej: Reconstrucción de Cuba Volante" required
                                    style="width: 100%; padding: 10px; border: 1px solid #d1d5db; border-radius: 8px;">
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 8px; color: #374151; font-weight: 600;">Fecha Inicio:</label>
                                <input type="date" id="proy-fecha" value="${hoy}" required
                                    style="width: 100%; padding: 10px; border: 1px solid #d1d5db; border-radius: 8px;">
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 8px; color: #374151; font-weight: 600;">Estado:</label>
                                <select id="proy-estado" required style="width: 100%; padding: 10px; border: 1px solid #d1d5db; border-radius: 8px;">
                                    <option value="Pendiente">Pendiente</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Completado">Completado</option>
                                </select>
                            </div>
                        </div>
                        
                        <!-- Descripción -->
                        <div style="margin-bottom: 30px;">
                            <label style="display: block; margin-bottom: 8px; color: #374151; font-weight: 600;">Descripción del Proyecto:</label>
                            <textarea id="proy-descripcion" rows="4" placeholder="Describa el alcance del proyecto, problemática a resolver, etc..."
                                style="width: 100%; padding: 10px; border: 1px solid #d1d5db; border-radius: 8px; resize: vertical;"></textarea>
                        </div>
                        
                        <!-- Materiales principales -->
                        <div style="margin-bottom: 30px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <label style="color: #374151; font-weight: 600; font-size: 16px;">📋 Materiales Principales</label>
                                <button type="button" onclick="agregarMaterialProyecto('materiales')" 
                                    style="background: #3b82f6; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 12px;">
                                    + Agregar Material
                                </button>
                            </div>
                            <div id="container-materiales">
                                <!-- Materiales se agregan aquí -->
                            </div>
                        </div>
                        
                        <!-- Materiales consumibles -->
                        <div style="margin-bottom: 30px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                                <label style="color: #374151; font-weight: 600; font-size: 16px;">🔧 Materiales Consumibles</label>
                                <button type="button" onclick="agregarMaterialProyecto('consumibles')" 
                                    style="background: #10b981; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 12px;">
                                    + Agregar Consumible
                                </button>
                            </div>
                            <div id="container-consumibles">
                                <!-- Consumibles se agregan aquí -->
                            </div>
                        </div>
                        
                        <!-- Botones -->
                        <div style="display: flex; gap: 10px; justify-content: flex-end; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                            <button type="button" onclick="renderizarProyectos()" 
                                style="background: #6b7280; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                                Cancelar
                            </button>
                            <button type="submit" id="btn-guardar-proyecto" class="btn-primary" style="padding: 12px 24px;">
                                 💾 Guardar Proyecto
                            </button>
                        </div>
                        
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Agregar primera fila de cada tipo
    agregarMaterialProyecto('materiales');
    agregarMaterialProyecto('consumibles');
}

function agregarMaterialProyecto(tipo) {
    const container = document.getElementById(`container-${tipo}`);
    const index = container.children.length;
    const esConsumible = tipo === 'consumibles';
    
    const div = document.createElement('div');
    div.style.cssText = 'display: grid; grid-template-columns: 3fr 1fr 1fr 1fr 1fr auto; gap: 10px; margin-bottom: 10px; padding: 15px; background: #f9fafb; border-radius: 8px; align-items: center;';
    div.className = `fila-${tipo}`;
    
    div.innerHTML = `
        <input type="text" placeholder="Descripción del material" class="mat-desc" required
            style="padding: 8px; border: 1px solid #d1d5db; border-radius: 6px;">
        <input type="text" placeholder="Cantidad" class="mat-cantidad" required
            style="padding: 8px; border: 1px solid #d1d5db; border-radius: 6px;">
        <input type="number" placeholder="Costo Unit." class="mat-costo" min="0" step="0.01" onchange="calcularTotalFila(this)"
            style="padding: 8px; border: 1px solid #d1d5db; border-radius: 6px;">
        <input type="text" placeholder="Costo Total" class="mat-total" readonly
            style="padding: 8px; border: 1px solid #d1d5db; border-radius: 6px; background: #e5e7eb;">
        <select class="mat-estatus" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 6px;">
            <option value="Pendiente">Pendiente</option>
            <option value="Cotizando">Cotizando</option>
            <option value="Comprado">Comprado</option>
            <option value="Recibido">Recibido</option>
        </select>
        ${index > 0 ? `
            <button type="button" onclick="this.parentElement.remove()" 
                style="background: #ef4444; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer;">
                ✕
            </button>
        ` : '<div></div>'}
    `;
    
    container.appendChild(div);
}

function calcularTotalFila(input) {
    const fila = input.parentElement;
    const cantidad = parseFloat(fila.querySelector('.mat-cantidad').value) || 0;
    const costoUnit = parseFloat(fila.querySelector('.mat-costo').value) || 0;
    const total = cantidad * costoUnit;
    fila.querySelector('.mat-total').value = total.toFixed(2);
}

async function guardarProyecto() {
    const nombre = document.getElementById('proy-nombre').value.trim();
    const fechaInicio = document.getElementById('proy-fecha').value;
    const estado = document.getElementById('proy-estado').value;
    const descripcion = document.getElementById('proy-descripcion').value.trim();
    
    if (!nombre) {
        alert("El nombre del proyecto es obligatorio");
        return;
    }
    
    // Recoger materiales
    const materiales = [];
    document.querySelectorAll('#container-materiales .fila-materiales').forEach(fila => {
        const desc = fila.querySelector('.mat-desc').value.trim();
        if (desc) {
            const cantidad = fila.querySelector('.mat-cantidad').value;
            const costoUnit = parseFloat(fila.querySelector('.mat-costo').value) || 0;
            const cantNum = parseFloat(cantidad) || 0;
            
            materiales.push({
                descripcion: desc,
                cantidad: cantidad,
                costoUnitario: costoUnit,
                costoTotal: cantNum * costoUnit,
                estatus: fila.querySelector('.mat-estatus').value
            });
        }
    });
    
    // Recoger consumibles
    const consumibles = [];
    document.querySelectorAll('#container-consumibles .fila-consumibles').forEach(fila => {
        const desc = fila.querySelector('.mat-desc').value.trim();
        if (desc) {
            const cantidad = fila.querySelector('.mat-cantidad').value;
            const costoUnit = parseFloat(fila.querySelector('.mat-costo').value) || 0;
            const cantNum = parseFloat(cantidad) || 0;
            
            consumibles.push({
                descripcion: desc,
                cantidad: cantidad,
                costoUnitario: costoUnit,
                costoTotal: cantNum * costoUnit,
                estatus: fila.querySelector('.mat-estatus').value
            });
        }
    });
    
    const proyectoData = {
        id: window.proyectoEditandoId || Date.now(),
        nombre: nombre,
        fechaInicio: fechaInicio,
        estado: estado,
        descripcion: descripcion,
        materiales: materiales,
        consumibles: consumibles,
        timestamp: new Date().toISOString()
    };
    
    try {
        const esEdicion = !!window.proyectoEditandoId;

        if (esEdicion) {
            const index = proyectos.findIndex(p => String(p.id) === String(window.proyectoEditandoId));
            
            if (index !== -1) {
                proyectos[index] = proyectoData;
            } else {
                alert("❌ No se encontró el proyecto a editar");
                return;
            }
        } else {
            proyectos.push(proyectoData);
        }

        const resultado = await ApiService.saveProyectos(proyectos);

        if (resultado && resultado.success) {
            window.proyectoEditandoId = null;
            alert(esEdicion ? "✅ Proyecto actualizado correctamente" : "✅ Proyecto guardado correctamente");
            renderizarProyectos();
        } else {
            alert("❌ No se pudo guardar el proyecto");
        }

    } catch (error) {
        console.error("❌ Error guardando proyecto:", error);
        alert("❌ Error al guardar el proyecto");
    }
}

function resetModoEdicionProyecto() {
    window.proyectoEditandoId = null;
}

function verDetalleProyecto(id) {
    const proy = proyectos.find(p => p.id === id);
    if (!proy) return;
    
    document.getElementById('modal-titulo').innerText = 'Detalle del Proyecto';
    
    const modal = document.getElementById('miModal');
    const detalle = document.getElementById('detalle-equipo');
    
    const totalMateriales = proy.materiales.reduce((sum, m) => sum + (m.costoTotal || 0), 0);
    const totalConsumibles = proy.consumibles.reduce((sum, c) => sum + (c.costoTotal || 0), 0);
    const totalGeneral = totalMateriales + totalConsumibles;
    
    detalle.innerHTML = `
        <div id="proyecto-para-pdf" style="padding: 10px; background: white; color: #1e293b; max-height: 70vh; overflow-y: auto;">
            <div style="text-align: center; margin-bottom: 20px;">
                <h2 style="color: #1e293b; margin: 0; font-size: 20px;">${proy.nombre}</h2>
                <p style="color: #64748b; margin: 5px 0;">${new Date(proy.fechaInicio).toLocaleDateString('es-ES')}</p>
                <span class="badge badge-${proy.estado === 'Activo' ? 'blue' : proy.estado === 'Completado' ? 'green' : 'yellow'}">
                    ${proy.estado}
                </span>
            </div>
            
            ${proy.descripcion ? `
                <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                    <h4 style="margin-bottom: 10px; color: #374151;">Descripción</h4>
                    <p style="color: #4b5563; line-height: 1.6;">${proy.descripcion}</p>
                </div>
            ` : ''}
            
            <!-- Materiales -->
            <h4 style="margin-bottom: 15px; color: #374151; border-bottom: 2px solid #3b82f6; padding-bottom: 5px;">
                📋 Materiales Principales
            </h4>
            ${proy.materiales.length > 0 ? `
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 13px;">
                    <thead>
                        <tr style="background: #dbeafe;">
                            <th style="padding: 8px; text-align: left;">Material</th>
                            <th style="padding: 8px; text-align: center;">Cant.</th>
                            <th style="padding: 8px; text-align: right;">Costo Unit.</th>
                            <th style="padding: 8px; text-align: right;">Costo Total</th>
                            <th style="padding: 8px; text-align: center;">Estatus</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${proy.materiales.map(m => `
                            <tr style="border-bottom: 1px solid #e5e7eb;">
                                <td style="padding: 8px;">${m.descripcion}</td>
                                <td style="padding: 8px; text-align: center;">${m.cantidad}</td>
                                <td style="padding: 8px; text-align: right;">$${m.costoUnitario.toFixed(2)}</td>
                                <td style="padding: 8px; text-align: right; font-weight: bold;">$${m.costoTotal.toFixed(2)}</td>
                                <td style="padding: 8px; text-align: center;">
                                    <span style="font-size: 11px; padding: 2px 8px; border-radius: 10px; background: ${m.estatus === 'Comprado' ? '#d1fae5' : m.estatus === 'Recibido' ? '#dbeafe' : '#fef3c7'};">
                                        ${m.estatus}
                                    </span>
                                </td>
                            </tr>
                        `).join('')}
                        <tr style="background: #f3f4f6; font-weight: bold;">
                            <td colspan="3" style="padding: 8px; text-align: right;">Subtotal Materiales:</td>
                            <td style="padding: 8px; text-align: right;">$${totalMateriales.toFixed(2)}</td>
                            <td></td>
                        </tr>
                    </tbody>
                </table>
            ` : '<p style="color: #9ca3af; margin-bottom: 20px;">No hay materiales registrados</p>'}
            
            <!-- Consumibles -->
            <h4 style="margin-bottom: 15px; color: #374151; border-bottom: 2px solid #10b981; padding-bottom: 5px;">
                🔧 Materiales Consumibles
            </h4>
            ${proy.consumibles.length > 0 ? `
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 13px;">
                    <thead>
                        <tr style="background: #d1fae5;">
                            <th style="padding: 8px; text-align: left;">Material</th>
                            <th style="padding: 8px; text-align: center;">Cant.</th>
                            <th style="padding: 8px; text-align: right;">Costo Unit.</th>
                            <th style="padding: 8px; text-align: right;">Costo Total</th>
                            <th style="padding: 8px; text-align: center;">Estatus</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${proy.consumibles.map(c => `
                            <tr style="border-bottom: 1px solid #e5e7eb;">
                                <td style="padding: 8px;">${c.descripcion}</td>
                                <td style="padding: 8px; text-align: center;">${c.cantidad}</td>
                                <td style="padding: 8px; text-align: right;">$${c.costoUnitario.toFixed(2)}</td>
                                <td style="padding: 8px; text-align: right; font-weight: bold;">$${c.costoTotal.toFixed(2)}</td>
                                <td style="padding: 8px; text-align: center;">
                                    <span style="font-size: 11px; padding: 2px 8px; border-radius: 10px; background: ${c.estatus === 'Comprado' ? '#d1fae5' : c.estatus === 'Recibido' ? '#dbeafe' : '#fef3c7'};">
                                        ${c.estatus}
                                    </span>
                                </td>
                            </tr>
                        `).join('')}
                        <tr style="background: #f3f4f6; font-weight: bold;">
                            <td colspan="3" style="padding: 8px; text-align: right;">Subtotal Consumibles:</td>
                            <td style="padding: 8px; text-align: right;">$${totalConsumibles.toFixed(2)}</td>
                            <td></td>
                        </tr>
                    </tbody>
                </table>
            ` : '<p style="color: #9ca3af; margin-bottom: 20px;">No hay consumibles registrados</p>'}
            
            <!-- Total general -->
            <div style="background: #1e293b; color: white; padding: 15px; border-radius: 8px; text-align: center; margin-top: 20px;">
                <span style="font-size: 14px;">PRESUPUESTO TOTAL ESTIMADO</span>
                <div style="font-size: 28px; font-weight: bold; margin-top: 5px;">
                    $${totalGeneral.toLocaleString('es-ES', {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                </div>
            </div>
        </div>
        
        <!-- Botones -->
        <div style="display: flex; gap: 10px; margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <button onclick="imprimirProyectoPDF(${proy.id})" 
                style="background: #3b82f6; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                📄 Imprimir PDF
            </button>
            <button onclick="editarProyecto(${proy.id})" 
                style="background: #f59e0b; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                ✏️ Editar
            </button>
            <button onclick="eliminarProyecto(${proy.id})" 
                style="background: #ef4444; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                🗑️ Eliminar
            </button>
        </div>
    `;
    
    modal.style.display = "block";
}

function imprimirProyectoPDF(id) {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
        alert("Error: Librería PDF no cargada");
        return;
    }
    
    const proy = proyectos.find(p => p.id === id);
    if (!proy) return;
    
    const totalMateriales = proy.materiales.reduce((sum, m) => sum + (m.costoTotal || 0), 0);
    const totalConsumibles = proy.consumibles.reduce((sum, c) => sum + (c.costoTotal || 0), 0);
    const totalGeneral = totalMateriales + totalConsumibles;
    
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(0, 86, 179);
    doc.rect(0, 0, 210, 35, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("ALCOHOLES DEL CARIBE S.A.", 20, 20);
    doc.setFontSize(12);
    doc.text("PROYECTO DE MANTENIMIENTO", 20, 30);
    
    // Info del proyecto
    doc.setTextColor(44, 62, 80);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text(proy.nombre, 20, 50);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Fecha: ${new Date(proy.fechaInicio).toLocaleDateString('es-ES')}`, 20, 60);
    doc.text(`Estado: ${proy.estado}`, 120, 60);
    
    if (proy.descripcion) {
        doc.text("Descripción:", 20, 72);
        const descSplit = doc.splitTextToSize(proy.descripcion, 170);
        doc.text(descSplit, 20, 78);
    }
    
    let y = proy.descripcion ? 95 : 75;
    
    // Materiales
    if (proy.materiales.length > 0) {
        doc.setFont("helvetica", "bold");
        doc.text("MATERIALES PRINCIPALES", 20, y);
        y += 8;
        
        // Headers
        doc.setFillColor(219, 234, 254);
        doc.rect(20, y - 5, 170, 8, 'F');
        doc.setFontSize(9);
        doc.text("Material", 25, y);
        doc.text("Cant.", 90, y);
        doc.text("Costo Unit.", 110, y);
        doc.text("Costo Total", 140, y);
        doc.text("Estatus", 170, y);
        y += 8;
        
        // Filas
        doc.setFont("helvetica", "normal");
        proy.materiales.forEach((m, i) => {
            if (y > 270) {
                doc.addPage();
                y = 20;
            }
            
            if (i % 2 === 0) {
                doc.setFillColor(248, 250, 252);
                doc.rect(20, y - 5, 170, 7, 'F');
            }
            
            const descSplit = doc.splitTextToSize(m.descripcion, 60);
            doc.text(descSplit, 25, y);
            doc.text(m.cantidad.toString(), 95, y);
            doc.text(`$${m.costoUnitario.toFixed(2)}`, 115, y);
            doc.text(`$${m.costoTotal.toFixed(2)}`, 145, y);
            doc.text(m.estatus.substring(0, 10), 170, y);
            
            y += 10;
        });
        
        // Subtotal
        doc.setFont("helvetica", "bold");
        doc.text(`Subtotal Materiales: $${totalMateriales.toFixed(2)}`, 140, y);
        y += 15;
    }
    
    // Consumibles
    if (proy.consumibles.length > 0) {
        if (y > 240) {
            doc.addPage();
            y = 20;
        }
        
        doc.setFont("helvetica", "bold");
        doc.text("MATERIALES CONSUMIBLES", 20, y);
        y += 8;
        
        // Headers
        doc.setFillColor(209, 250, 229);
        doc.rect(20, y - 5, 170, 8, 'F');
        doc.setFontSize(9);
        doc.text("Material", 25, y);
        doc.text("Cant.", 90, y);
        doc.text("Costo Unit.", 110, y);
        doc.text("Costo Total", 140, y);
        doc.text("Estatus", 170, y);
        y += 8;
        
        // Filas
        doc.setFont("helvetica", "normal");
        proy.consumibles.forEach((c, i) => {
            if (y > 270) {
                doc.addPage();
                y = 20;
            }
            
            if (i % 2 === 0) {
                doc.setFillColor(248, 250, 252);
                doc.rect(20, y - 5, 170, 7, 'F');
            }
            
            const descSplit = doc.splitTextToSize(c.descripcion, 60);
            doc.text(descSplit, 25, y);
            doc.text(c.cantidad.toString(), 95, y);
            doc.text(`$${c.costoUnitario.toFixed(2)}`, 115, y);
            doc.text(`$${c.costoTotal.toFixed(2)}`, 145, y);
            doc.text(c.estatus.substring(0, 10), 170, y);
            
            y += 10;
        });
        
        // Subtotal
        doc.setFont("helvetica", "bold");
        doc.text(`Subtotal Consumibles: $${totalConsumibles.toFixed(2)}`, 140, y);
        y += 15;
    }
    
    // Total general
    if (y > 250) {
        doc.addPage();
        y = 20;
    }
    
    doc.setFillColor(30, 41, 59);
    doc.rect(20, y, 170, 20, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("PRESUPUESTO TOTAL:", 80, y + 12);
    doc.text(`$${totalGeneral.toLocaleString('es-ES', {minimumFractionDigits: 2})}`, 150, y + 12);
    
    // Footer
    doc.setTextColor(150);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text("Documento generado por Sistema GMAO - Alcoholes del Caribe S.A.", 105, 290, null, null, "center");
    
    doc.save(`Proyecto_${proy.nombre.replace(/[^a-z0-9]/gi, '_')}.pdf`);
}

async function editarProyecto(id) {
    const proyecto = proyectos.find(p => String(p.id) === String(id));

    if (!proyecto) {
        alert("❌ No se encontró el proyecto a editar");
        return;
    }

    window.proyectoEditandoId = proyecto.id;

    cerrarFicha();

    if (typeof window.nuevoProyecto === 'function') {
        window.nuevoProyecto();
    } else {
        console.error('❌ nuevoProyecto no está disponible');
        return;
    }

    esperarFormularioProyecto(() => {
        cargarProyectoEnFormulario(proyecto);

        const titulo = document.getElementById('titulo-form-proyecto');
        if (titulo) titulo.textContent = '✏️ Editar Proyecto';

        const btnGuardar = document.getElementById('btn-guardar-proyecto');
        if (btnGuardar) btnGuardar.textContent = '💾 Actualizar Proyecto';

        console.log('✅ Proyecto cargado en formulario para edición:', proyecto);
    });
}

function esperarFormularioProyecto(callback, intentos = 0) {
    const campoNombre = document.getElementById('proy-nombre');
    const containerMateriales = document.getElementById('container-materiales');
    const containerConsumibles = document.getElementById('container-consumibles');

    if (campoNombre && containerMateriales && containerConsumibles) {
        callback();
        return;
    }

    if (intentos >= 20) {
        console.error('❌ El formulario de proyecto no terminó de renderizar');
        return;
    }

    setTimeout(() => {
        esperarFormularioProyecto(callback, intentos + 1);
    }, 100);
}


function cargarProyectoEnFormulario(proyecto) {
    const campoNombre = document.getElementById('proy-nombre');
    if (campoNombre) campoNombre.value = proyecto.nombre || '';

    const campoFecha = document.getElementById('proy-fecha');
    if (campoFecha) campoFecha.value = proyecto.fechaInicio || '';

    const campoEstado = document.getElementById('proy-estado');
    if (campoEstado) campoEstado.value = proyecto.estado || '';

    const campoDescripcion = document.getElementById('proy-descripcion');
    if (campoDescripcion) campoDescripcion.value = proyecto.descripcion || '';

    const containerMateriales = document.getElementById('container-materiales');
    const containerConsumibles = document.getElementById('container-consumibles');

    if (!containerMateriales || !containerConsumibles) {
        console.error('❌ No existen los contenedores de materiales o consumibles');
        return;
    }

    containerMateriales.innerHTML = '';
    containerConsumibles.innerHTML = '';

    if (Array.isArray(proyecto.materiales) && proyecto.materiales.length > 0) {
        proyecto.materiales.forEach(() => agregarMaterialProyecto('materiales'));
    } else {
        agregarMaterialProyecto('materiales');
    }

    if (Array.isArray(proyecto.consumibles) && proyecto.consumibles.length > 0) {
        proyecto.consumibles.forEach(() => agregarMaterialProyecto('consumibles'));
    } else {
        agregarMaterialProyecto('consumibles');
    }

    const filasMateriales = containerMateriales.querySelectorAll('.fila-materiales');
    proyecto.materiales?.forEach((mat, i) => {
        const fila = filasMateriales[i];
        if (!fila) return;

        const desc = fila.querySelector('.mat-desc');
        const cantidad = fila.querySelector('.mat-cantidad');
        const costo = fila.querySelector('.mat-costo');
        const estatus = fila.querySelector('.mat-estatus');

        if (desc) desc.value = mat.descripcion || '';
        if (cantidad) cantidad.value = mat.cantidad || '';
        if (costo) costo.value = mat.costoUnitario || '';
        if (estatus) estatus.value = mat.estatus || 'Pendiente';
    });

    const filasConsumibles = containerConsumibles.querySelectorAll('.fila-consumibles');
    proyecto.consumibles?.forEach((con, i) => {
        const fila = filasConsumibles[i];
        if (!fila) return;

        const desc = fila.querySelector('.mat-desc');
        const cantidad = fila.querySelector('.mat-cantidad');
        const costo = fila.querySelector('.mat-costo');
        const estatus = fila.querySelector('.mat-estatus');

        if (desc) desc.value = con.descripcion || '';
        if (cantidad) cantidad.value = con.cantidad || '';
        if (costo) costo.value = con.costoUnitario || '';
        if (estatus) estatus.value = con.estatus || 'Pendiente';
    });
}

function asignarValorCampoProyecto(clave, valor) {
    // Busca por varias posibilidades de selector
    const campo =
        document.getElementById(`proyecto-${clave}`) ||
        document.getElementById(clave) ||
        document.querySelector(`[name="${clave}"]`) ||
        document.querySelector(`[data-campo="${clave}"]`);

    if (!campo) return;

    if (campo.type === 'checkbox') {
        campo.checked = Boolean(valor);
        return;
    }

    if (campo.type === 'radio') {
        const radio = document.querySelector(`[name="${clave}"][value="${valor}"]`);
        if (radio) radio.checked = true;
        return;
    }

    if (valor === null || valor === undefined) {
        campo.value = '';
        return;
    }

    // Si viene objeto o array, lo serializa
    if (typeof valor === 'object') {
        campo.value = JSON.stringify(valor);
        return;
    }

    campo.value = valor;
}

async function eliminarProyecto(id) {
    if (!confirm("¿Eliminar este proyecto permanentemente?")) return;

    console.log("🟡 ID recibido para eliminar:", id);
    console.log("📦 Proyectos antes de eliminar:", proyectos);

    const index = proyectos.findIndex(p => String(p.id) === String(id));
    console.log("🔎 Índice encontrado:", index);

    if (index === -1) {
        alert("❌ No se encontró el proyecto en memoria");
        return;
    }

    proyectos.splice(index, 1);

    console.log("🗑️ Proyectos después de splice:", proyectos);

    try {
        const resultado = await ApiService.saveProyectos(proyectos);
        console.log("💾 Resultado saveProyectos completo:", resultado);
        console.log("📦 Resultado saveProyectos.data:", resultado.data);
        console.log("🧾 Resultado saveProyectos.data JSON:", JSON.stringify(resultado.data, null, 2));

        if (resultado && resultado.success) {
            cerrarFicha();
            renderizarProyectos();
            alert("✅ Proyecto eliminado correctamente");
        } else {
            alert("❌ El servidor no confirmó la eliminación");
        }

    } catch (error) {
        console.error("❌ Error eliminando proyecto:", error);
        alert("❌ Error al eliminar el proyecto");
    }
}


function renderizarAreasPreventivo() {
    const contenedor = document.getElementById('contenedor-principal');
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if(titulo) titulo.innerText = 'Preventivos por Área';
    if(subtitulo) subtitulo.innerText = 'SELECCIONE UN ÁREA PARA VER HALLAZGOS';
    
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    
    // Convertir areasPlanta a array y filtrar solo las de preventivo
    const areasArray = Object.values(areasPlanta)
    .filter(area => area.tipo === 'preventivo')
    .sort((a, b) => {
        const codigoA = a.codigo || '999';
        const codigoB = b.codigo || '999';
        return codigoA.localeCompare(codigoB);
    });
    
    let html = `
        <div class="dashboard-wrapper">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding: 0 24px;">
                    <button onclick="renderizarMenuPlanificacion()" style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                        ← Volver a Planificación
                    </button>
                    <h2 style="color: white; margin: 0;">Planificación de Inspecciones</h2>
                    <div style="width: 100px;"></div>
                </div>
            
            <!-- Grid de áreas -->
            <div class="card-container" id="grid-areas-preventivo">
    `;
    
    areasArray.forEach(area => {
        // Contar hallazgos de esta área
        const hallazgosArea = preventivos.filter(p => p.areaNombre === area.nombre);
        const pendientes = hallazgosArea.filter(h => h.estado === 'Pendiente').length;
        const completados = hallazgosArea.filter(h => h.estado === 'Completado').length;
        
        html += `
            <div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;" 
                 onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.15)'" 
                 onmouseout="this.style.transform=''; this.style.boxShadow=''"
                 onclick="renderizarHallazgosArea('${area.nombre}')">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                    <span style="font-size: 48px;">${area.icono}</span>
                    <span style="background: ${hallazgosArea.length > 0 ? '#3b82f6' : '#9ca3af'}; color: white; padding: 5px 12px; border-radius: 20px; font-size: 14px; font-weight: bold;">
                        ${hallazgosArea.length} hallazgos
                    </span>
                </div>
                <h3 style="margin: 10px 0; color: #1e293b; font-size: 18px;">
                    ${area.nombre}
                </h3>
                ${area.codigo ? `<p style="color: #64748b; font-size: 14px; margin-bottom: 10px;">Código: ${area.codigo}</p>` : ''}
                <div style="display: flex; gap: 8px; flex-wrap: wrap; margin-top: 15px;">
                    ${pendientes > 0 ? `<span style="background: #fef3c7; color: #92400e; padding: 4px 10px; border-radius: 4px; font-size: 12px;">${pendientes} Pendientes</span>` : ''}
                    ${completados > 0 ? `<span style="background: #d1fae5; color: #065f46; padding: 4px 10px; border-radius: 4px; font-size: 12px;">${completados} Completados</span>` : ''}
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    contenedor.innerHTML = html;
}



function renderizarHallazgosArea(nombreArea) {
    const contenedor = document.getElementById('contenedor-principal');
    const areaInfo = Object.values(areasPlanta).find(a => a.nombre === nombreArea);
    
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if (titulo) titulo.innerText = `Preventivos: ${nombreArea}`;
    if (subtitulo) subtitulo.innerText = 'HALLAZGOS DE INSPECCIÓN';
    
    const hallazgosArea = preventivos.filter(p => p.areaNombre === nombreArea);
    const pendientes = hallazgosArea.filter(h => h.estado === 'Pendiente');
    const completados = hallazgosArea.filter(h => h.estado === 'Completado');
    
    let html = `
        <div class="dashboard-wrapper">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding: 0 24px;">
                <button onclick="renderizarAreasPreventivo()" style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                    ← Volver a Áreas
                </button>
                <div style="text-align: center;">
                    <h2 style="color: white; margin: 0; display: flex; align-items: center; gap: 10px;">
                        ${areaInfo?.icono || '📍'} ${nombreArea}
                    </h2>
                    ${areaInfo?.codigo ? `<p style="color: #94a3b8; margin: 5px 0;">Código: ${areaInfo.codigo}</p>` : ''}
                </div>
                <button onclick="nuevoHallazgo('${nombreArea}')" class="btn-primary">
                    + Nueva Inspección
                </button>
            </div>
            
            <div class="kpi-grid" style="grid-template-columns: repeat(3, 1fr); margin-bottom: 24px; padding: 0 24px; max-width: 600px; margin-left: auto; margin-right: auto;">
                <div class="kpi-box">
                    <span class="kpi-number">${hallazgosArea.length}</span>
                    <span class="kpi-suffix">Total</span>
                </div>
                <div class="kpi-box">
                    <span class="kpi-number" style="color: #f59e0b;">${pendientes.length}</span>
                    <span class="kpi-suffix">Pendientes</span>
                </div>
                <div class="kpi-box">
                    <span class="kpi-number" style="color: #10b981;">${completados.length}</span>
                    <span class="kpi-suffix">Completados</span>
                </div>
            </div>
            
            <div style="padding: 0 24px;">
                ${hallazgosArea.length === 0 ? `
                    <div class="chart-box" style="text-align: center; padding: 60px;">
                        <span style="font-size: 48px;">🔍</span>
                        <h3 style="color: #64748b; margin-top: 20px;">No hay inspecciones registradas</h3>
                        <p style="color: #94a3b8; margin-top: 10px;">Agregue una nueva inspección del área</p>
                    </div>
                ` : `
                    <div class="table-box">
                        <div class="table-header">
                            <span class="table-title">Inspecciones registradas</span>
                        </div>
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th>Inspección</th>
                                    <th>Resumen</th>
                                    <th>Prioridad</th>
                                    <th>Estado</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${hallazgosArea
                                    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
                                    .map(h => {
                                        const totalItems = Array.isArray(h.items) ? h.items.length : 0;
                                        const itemsConHallazgo = Array.isArray(h.items)
                                            ? h.items.filter(i => i.hallazgo && i.hallazgo.trim() !== '').length
                                            : 0;

                                        return `
                                            <tr>
                                                <td>${new Date(h.fecha).toLocaleDateString('es-ES')}</td>
                                                <td>
                                                    <strong>${h.titulo || 'Inspección sin título'}</strong><br>
                                                    <small style="color: #64748b;">Área: ${h.areaNombre}</small>
                                                </td>
                                                <td>
                                                    <small style="color: #64748b;">
                                                        ${totalItems} ítems revisados<br>
                                                        ${itemsConHallazgo} con hallazgo
                                                    </small>
                                                </td>
                                                <td>
                                                    <span class="badge badge-${h.prioridad === 'Alta' ? 'red' : h.prioridad === 'Media' ? 'yellow' : 'green'}">
                                                        ${h.prioridad}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span class="badge badge-${h.estado === 'Pendiente' ? 'yellow' : 'green'}">
                                                        ${h.estado}
                                                    </span>
                                                </td>
                                                <td>
                                                    <button onclick="verDetalleHallazgo(${h.id})" style="background: #3b82f6; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 12px; margin-right: 5px;">
                                                        Ver
                                                    </button>
                                                    <button onclick="imprimirHallazgo(${h.id})" style="background: #10b981; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                                                        📄
                                                    </button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                            </tbody>
                        </table>
                    </div>
                `}
            </div>
        </div>
    `;
    
    contenedor.innerHTML = html;
}

async function nuevoHallazgo(nombreArea) {
    const hoy = new Date().toISOString().split('T')[0];

    try {
        const data = await ApiService.cargar('inspecciones');

        const areaData = Object.values(data).find(a => a.area === nombreArea);

        if (!areaData || !Array.isArray(areaData.items) || areaData.items.length === 0) {
            alert(`❌ No hay inspecciones definidas para el área "${nombreArea}"`);
            return;
        }

        listaItemsArea = areaData.items;
        indiceItemActual = 0;

        inspeccionActual = {
            area: nombreArea,
            fecha: hoy,
            prioridad: 'Media',
            titulo: '',
            items: []
        };

        renderizarPasoHallazgo();

    } catch (error) {
        console.error('❌ Error cargando inspecciones del área:', error);
        alert(`❌ No se pudo cargar la lista de inspecciones para "${nombreArea}"`);
    }
}

function renderizarPasoHallazgo() {
    const contenedor = document.getElementById('contenedor-principal');
    const item = listaItemsArea[indiceItemActual];

    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <div style="max-width: 800px; margin: 0 auto;">

                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                    <h2 style="color:white; margin:0;">${inspeccionActual.area}</h2>
                    <span style="color:white; font-weight:600;">${indiceItemActual + 1} / ${listaItemsArea.length}</span>
                </div>

                <div class="chart-box">

                    <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:20px; margin-bottom:20px;">
                        <div>
                            <label style="display:block; margin-bottom:8px; color:#374151; font-weight:600;">Área:</label>
                            <input type="text" value="${inspeccionActual.area}" readonly
                                style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px; background:#e5e7eb;">
                        </div>
                        <div>
                            <label style="display:block; margin-bottom:8px; color:#374151; font-weight:600;">Fecha:</label>
                            <input type="date" id="hall-fecha" value="${inspeccionActual.fecha}"
                                style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
                        </div>
                        <div>
                            <label style="display:block; margin-bottom:8px; color:#374151; font-weight:600;">Prioridad:</label>
                            <select id="hall-prioridad"
                                style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
                                <option value="Baja" ${inspeccionActual.prioridad === 'Baja' ? 'selected' : ''}>Baja</option>
                                <option value="Media" ${inspeccionActual.prioridad === 'Media' ? 'selected' : ''}>Media</option>
                                <option value="Alta" ${inspeccionActual.prioridad === 'Alta' ? 'selected' : ''}>Alta</option>
                            </select>
                        </div>
                    </div>

                    ${indiceItemActual === 0 ? `
                        <div style="margin-bottom:20px;">
                            <label style="display:block; margin-bottom:8px; color:#374151; font-weight:600;">Título de inspección:</label>
                            <input id="hall-titulo" value="${inspeccionActual.titulo || ''}" placeholder="Título de inspección"
                                style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">
                        </div>
                    ` : ''}

                    <div style="margin-bottom:15px; padding:14px 16px; background:#f8fafc; border-left:4px solid #3b82f6; border-radius:8px;">
                        <h3 style="margin:0; color:#1f2937;">
                            ${item.orden || indiceItemActual + 1} - ${item.item}
                        </h3>
                    </div>

                    <div style="margin-bottom:15px;">
                        <label style="display:block; margin-bottom:8px; color:#374151; font-weight:600;">Hallazgo:</label>
                        <textarea id="hall-descripcion" placeholder="Describa el hallazgo encontrado..."
                            style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px; resize:vertical; min-height:100px;"></textarea>
                    </div>

                    <div style="margin-bottom:15px;">
                        <label style="display:block; margin-bottom:8px; color:#374151; font-weight:600;">Acción recomendada:</label>
                        <textarea id="hall-accion" placeholder="¿Qué se recomienda hacer?"
                            style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px; resize:vertical; min-height:90px;"></textarea>
                    </div>

                    <div style="margin-bottom:15px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                         <label style="display:block; color:#374151; font-weight:600;">Materiales requeridos:</label>
                        <button type="button"
                             onclick="agregarFilaMaterialHallazgo()"
                            style="background:#10b981; color:white; border:none; padding:8px 14px; border-radius:6px; cursor:pointer; font-size:12px;">
                            + Agregar otro material
                        </button>
                 </div>

                    <div id="contenedor-materiales-hallazgo" style="display:flex; flex-direction:column; gap:10px;"></div>
                </div>

                    <div style="margin-top:20px; display:flex; justify-content:space-between; align-items:center;">
                        <button type="button"
                            onclick="renderizarHallazgosArea('${inspeccionActual.area}')"
                            style="background:#6b7280; color:white; border:none; padding:12px 24px; border-radius:8px; cursor:pointer;">
                            Cancelar
                        </button>

                        <button type="button"
                            onclick="siguienteItemHallazgo()"
                            class="btn-primary"
                            style="padding:12px 24px;">
                            ${indiceItemActual === listaItemsArea.length - 1 ? 'Finalizar' : 'Siguiente'}
                        </button>
                    </div>
                        
                </div>
            </div>
        </div>
    `;
    agregarFilaMaterialHallazgo();
}

function agregarFilaMaterialHallazgo(material = { descripcion: '', cantidad: '', unidad: '' }) {
    const contenedor = document.getElementById('contenedor-materiales-hallazgo');
    if (!contenedor) return;

    const fila = document.createElement('div');
    fila.className = 'fila-material-hallazgo';
    fila.style.display = 'grid';
    fila.style.gridTemplateColumns = '2fr 1fr 1fr auto';
    fila.style.gap = '10px';
    fila.style.alignItems = 'center';

    fila.innerHTML = `
        <input type="text" class="mat-hall-desc" placeholder="Descripción del material"
            value="${material.descripcion || ''}"
            style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">

        <input type="text" class="mat-hall-cantidad" placeholder="Cantidad"
            value="${material.cantidad || ''}"
            style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">

        <input type="text" class="mat-hall-unidad" placeholder="Unidad"
            value="${material.unidad || ''}"
            style="width:100%; padding:10px; border:1px solid #d1d5db; border-radius:8px;">

        <button type="button"
            onclick="this.parentElement.remove()"
            style="background:#ef4444; color:white; border:none; padding:10px 12px; border-radius:8px; cursor:pointer;">
            ✕
        </button>
    `;

    contenedor.appendChild(fila);
}

function siguienteItemHallazgo() {
    const fechaInput = document.getElementById('hall-fecha');
    const prioridadInput = document.getElementById('hall-prioridad');
    const descripcionInput = document.getElementById('hall-descripcion');
    const accionInput = document.getElementById('hall-accion');
    
    const materiales = [];

document.querySelectorAll('.fila-material-hallazgo').forEach(fila => {
    const descripcion = fila.querySelector('.mat-hall-desc')?.value.trim() || '';
    const cantidad = fila.querySelector('.mat-hall-cantidad')?.value.trim() || '';
    const unidad = fila.querySelector('.mat-hall-unidad')?.value.trim() || '';

    if (descripcion || cantidad || unidad) {
        materiales.push({
            descripcion,
            cantidad,
            unidad
        });
    }
});

    if (fechaInput) inspeccionActual.fecha = fechaInput.value;
    if (prioridadInput) inspeccionActual.prioridad = prioridadInput.value;

    const descripcion = descripcionInput ? descripcionInput.value.trim() : '';
    const accion = accionInput ? accionInput.value.trim() : '';
    

    // Guardar título solo una vez
    if (indiceItemActual === 0) {
        const tituloInput = document.getElementById('hall-titulo');
        inspeccionActual.titulo = tituloInput ? tituloInput.value.trim() : '';
    }

    // Guardar item actual
    inspeccionActual.items.push({
        orden: indiceItemActual + 1,
        item: listaItemsArea[indiceItemActual].item,
        hallazgo: descripcion,
        accionRecomendada: accion,
        materiales: materiales
    });

    // Avanzar
    indiceItemActual++;

    // Si terminó
    if (indiceItemActual >= listaItemsArea.length) {
        guardarHallazgo(inspeccionActual.area);
        return;
    }

    renderizarPasoHallazgo();
}

async function guardarHallazgo(nombreArea) {
    try {
        const nuevoHallazgo = {
            id: Date.now(),
            areaNombre: nombreArea,
            fecha: inspeccionActual.fecha,
            prioridad: inspeccionActual.prioridad,
            titulo: inspeccionActual.titulo || `Inspección de ${nombreArea}`,
            estado: 'Pendiente',
            items: inspeccionActual.items,
            timestamp: new Date().toISOString()
        };

        // Agregar al array global
        preventivos.push(nuevoHallazgo);

        // Guardar en servidor
        const resultado = await ApiService.savePreventivos(preventivos);

        if (resultado && resultado.success) {
            localStorage.setItem('preventivosGMAO', JSON.stringify(preventivos));

            if (resultado.servidor) {
                alert(`✅ Inspección guardada en SERVIDOR en ${nombreArea}\n\nAhora todos pueden verla.`);
            } else {
                alert(`⚠️ Inspección guardada LOCALMENTE (sin conexión) en ${nombreArea}\n\nSe sincronizará cuando haya conexión.`);
            }

            // Limpiar estado temporal
            inspeccionActual = {
                area: '',
                fecha: '',
                prioridad: '',
                titulo: '',
                items: []
            };

            listaItemsArea = [];
            indiceItemActual = 0;

            renderizarHallazgosArea(nombreArea);
        } else {
            alert('❌ Error al guardar en servidor');
        }

    } catch (error) {
        console.error('Error guardando hallazgo:', error);

        // Backup local
        localStorage.setItem('preventivosGMAO', JSON.stringify(preventivos));

        alert(`⚠️ Sin conexión al servidor. Inspección guardada localmente.`);

        inspeccionActual = {
            area: '',
            fecha: '',
            prioridad: '',
            titulo: '',
            items: []
        };

        listaItemsArea = [];
        indiceItemActual = 0;

        renderizarHallazgosArea(nombreArea);
    }
}

function verDetalleHallazgo(id) {
    const hall = preventivos.find(h => h.id === id);
    if (!hall) return;
    
    document.getElementById('modal-titulo').innerText = 'Detalle de la Inspección';
    
    const modal = document.getElementById('miModal');
    const detalle = document.getElementById('detalle-equipo');

    const items = Array.isArray(hall.items) ? hall.items : [];
    const itemsConHallazgo = items.filter(i => i.hallazgo && i.hallazgo.trim() !== '');

    detalle.innerHTML = `
        <div id="hallazgo-para-pdf" style="padding: 10px; background: white; color: #1e293b;">
            <div style="margin-bottom: 20px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <h2 style="color: #1e293b; margin: 0; font-size: 20px;">
                        ${hall.titulo || 'Inspección sin título'}
                    </h2>
                    <span class="badge badge-${hall.prioridad === 'Alta' ? 'red' : hall.prioridad === 'Media' ? 'yellow' : 'green'}">
                        ${hall.prioridad}
                    </span>
                </div>
                <p style="color: #64748b; margin: 0;">
                    📍 ${hall.areaNombre} | 📅 ${new Date(hall.fecha).toLocaleDateString('es-ES')}
                </p>
            </div>

            <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 20px;">
                <div style="background:#f8fafc; padding:14px; border-radius:8px; text-align:center;">
                    <div style="font-size:24px; font-weight:bold; color:#1e293b;">${items.length}</div>
                    <div style="color:#64748b; font-size:13px;">Ítems revisados</div>
                </div>
                <div style="background:#fff7ed; padding:14px; border-radius:8px; text-align:center;">
                    <div style="font-size:24px; font-weight:bold; color:#c2410c;">${itemsConHallazgo.length}</div>
                    <div style="color:#64748b; font-size:13px;">Con hallazgo</div>
                </div>
                <div style="background:#f3f4f6; padding:14px; border-radius:8px; text-align:center;">
                    <div style="font-size:20px; font-weight:bold; color:#374151;">${hall.estado}</div>
                    <div style="color:#64748b; font-size:13px;">Estado</div>
                </div>
            </div>

            <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                <h4 style="margin-bottom: 12px; color: #374151; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px;">
                    Resultados de la inspección
                </h4>

                ${items.length === 0 ? `
                    <p style="color:#64748b;">No hay ítems registrados en esta inspección.</p>
                ` : `
                    <div style="display:flex; flex-direction:column; gap:12px;">
                        ${items.map(item => {
                            const materiales = Array.isArray(item.materiales) ? item.materiales : [];

                            return `
                                <div style="border:1px solid #e5e7eb; border-radius:8px; padding:12px; background:white;">
                                    <div style="margin-bottom:8px;">
                                        <strong style="color:#1f2937;">${item.orden}. ${item.item}</strong>
                                    </div>

                                    <div style="margin-bottom:8px;">
                                        <span style="font-size:12px; font-weight:600; color:#6b7280;">Hallazgo:</span><br>
                                        <span style="color:#374151;">${item.hallazgo && item.hallazgo.trim() !== '' ? item.hallazgo : 'Sin novedad'}</span>
                                    </div>

                                    ${item.accionRecomendada && item.accionRecomendada.trim() !== '' ? `
                                        <div style="margin-bottom:8px;">
                                            <span style="font-size:12px; font-weight:600; color:#6b7280;">Acción recomendada:</span><br>
                                            <span style="color:#1e40af;">${item.accionRecomendada}</span>
                                        </div>
                                    ` : ''}

                                    ${materiales.length > 0 ? `
                                        <div style="margin-top:8px;">
                                            <span style="font-size:12px; font-weight:600; color:#6b7280;">Materiales requeridos:</span>
                                            <div style="margin-top:8px; display:flex; flex-direction:column; gap:6px;">
                                                ${materiales.map(mat => `
                                                    <div style="background:#fff7ed; border:1px solid #fde68a; border-radius:6px; padding:8px 10px;">
                                                        <span style="color:#92400e; font-weight:600;">${mat.descripcion || 'Material sin descripción'}</span>
                                                        ${(mat.cantidad || mat.unidad) ? `
                                                            <span style="color:#92400e;"> — ${mat.cantidad || ''} ${mat.unidad || ''}</span>
                                                        ` : ''}
                                                    </div>
                                                `).join('')}
                                            </div>
                                        </div>
                                    ` : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                `}
            </div>
        </div>
        
        <div style="display: flex; gap: 10px; margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <button onclick="imprimirHallazgoPDF(${hall.id})" 
                style="background: #3b82f6; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                📄 Imprimir PDF
            </button>

            ${hall.estado === 'Pendiente' ? `
                <button onclick="completarHallazgo(${hall.id})" 
                    style="background: #10b981; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                    ✓ Marcar Completado
                </button>
            ` : `
                <button onclick="reabrirHallazgo(${hall.id})" 
                    style="background: #f59e0b; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                    ↻ Reabrir
                </button>
            `}

            <button onclick="eliminarHallazgo(${hall.id})" 
                style="background: #ef4444; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                🗑️ Eliminar
            </button>
        </div>
    `;
    
    modal.style.display = "block";
}

function imprimirHallazgoPDF(id) {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
        alert("Error: Librería PDF no cargada");
        return;
    }
    
    const hall = preventivos.find(h => h.id === id);
    if (!hall) return;
    
    const doc = new jsPDF();
    const items = Array.isArray(hall.items) ? hall.items : [];
    const itemsConHallazgo = items.filter(i => i.hallazgo && i.hallazgo.trim() !== '');
    
    // Header
    doc.setFillColor(0, 86, 179);
    doc.rect(0, 0, 210, 35, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("ALCOHOLES DEL CARIBE S.A.", 20, 20);
    doc.setFontSize(12);
    doc.text("REPORTE DE INSPECCIÓN", 20, 30);
    
    // Información general
    doc.setTextColor(44, 62, 80);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(hall.titulo || "Inspección sin título", 20, 50);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Área: ${hall.areaNombre}`, 20, 62);
    doc.text(`Fecha: ${new Date(hall.fecha).toLocaleDateString('es-ES')}`, 20, 68);
    doc.text(`Prioridad: ${hall.prioridad}`, 120, 62);
    doc.text(`Estado: ${hall.estado}`, 120, 68);
    doc.text(`Items revisados: ${items.length}`, 20, 74);
    doc.text(`Con hallazgo: ${itemsConHallazgo.length}`, 120, 74);
    
    let y = 88;
    
    doc.setFont("helvetica", "bold");
    doc.text("RESULTADOS DE LA INSPECCIÓN:", 20, y);
    y += 8;
    
    if (items.length === 0) {
        doc.setFont("helvetica", "normal");
        doc.text("No hay ítems registrados en esta inspección.", 20, y);
    } else {
        items.forEach((item, index) => {
            const bloques = [];
            const materiales = Array.isArray(item.materiales) ? item.materiales : [];
            
            bloques.push(`${item.orden || index + 1}. ${item.item}`);
            bloques.push(`Hallazgo: ${item.hallazgo && item.hallazgo.trim() !== '' ? item.hallazgo : 'Sin novedad'}`);
            
            if (item.accionRecomendada && item.accionRecomendada.trim() !== '') {
                bloques.push(`Acción recomendada: ${item.accionRecomendada}`);
            }

            if (materiales.length > 0) {
                bloques.push("Materiales requeridos:");
                materiales.forEach((mat, idx) => {
                    bloques.push(
                        `   ${idx + 1}) ${mat.descripcion || 'Material sin descripción'}${(mat.cantidad || mat.unidad) ? ` - ${mat.cantidad || ''} ${mat.unidad || ''}` : ''}`
                    );
                });
            }
            
            const texto = bloques.join('\n');
            const splitTexto = doc.splitTextToSize(texto, 170);
            
            if (y + (splitTexto.length * 5) > 275) {
                doc.addPage();
                y = 20;
            }
            
            doc.setFont("helvetica", "normal");
            doc.text(splitTexto, 20, y);
            
            y += (splitTexto.length * 5) + 8;
        });
    }
    
    // Footer
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text("Documento generado por Sistema GMAO - Alcoholes del Caribe S.A.", 105, 290, null, null, "center");
    
    doc.save(`Inspeccion_${hall.areaNombre.replace(/\s+/g, '_')}_${hall.fecha}.pdf`);
}


async function completarHallazgo(id) {
    const index = preventivos.findIndex(h => h.id === id);
    if (index === -1) return;

    try {
        preventivos[index].estado = 'Completado';

        const resultado = await ApiService.savePreventivos(preventivos);

        if (resultado && resultado.success) {
            localStorage.setItem('preventivosGMAO', JSON.stringify(preventivos));
            cerrarFicha();
            verDetalleHallazgo(id);
        } else {
            alert('❌ No se pudo actualizar el estado del hallazgo');
        }
    } catch (error) {
        console.error('Error completando hallazgo:', error);
        alert('❌ Error al marcar como completado');
    }
}

async function reabrirHallazgo(id) {
    const index = preventivos.findIndex(h => h.id === id);
    if (index === -1) return;

    try {
        preventivos[index].estado = 'Pendiente';

        const resultado = await ApiService.savePreventivos(preventivos);

        if (resultado && resultado.success) {
            localStorage.setItem('preventivosGMAO', JSON.stringify(preventivos));
            cerrarFicha();
            verDetalleHallazgo(id);
        } else {
            alert('❌ No se pudo reabrir el hallazgo');
        }
    } catch (error) {
        console.error('Error reabriendo hallazgo:', error);
        alert('❌ Error al reabrir el hallazgo');
    }
}

async function eliminarHallazgo(id) {
    if (!confirm("¿Eliminar esta inspección permanentemente?")) return;

    const index = preventivos.findIndex(h => h.id === id);
    if (index === -1) return;

    const areaNombre = preventivos[index].areaNombre;

    try {
        preventivos.splice(index, 1);

        const resultado = await ApiService.savePreventivos(preventivos);

        if (resultado && resultado.success) {
            localStorage.setItem('preventivosGMAO', JSON.stringify(preventivos));
            cerrarFicha();
            renderizarHallazgosArea(areaNombre);
        } else {
            alert('❌ No se pudo eliminar la inspección');
        }
    } catch (error) {
        console.error('Error eliminando hallazgo:', error);
        alert('❌ Error al eliminar la inspección');
    }
}

function nuevaSolicitudCompra() {
    const contenedor = document.getElementById('contenedor-principal');
    const hoy = new Date().toISOString().split('T')[0];
    
    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <div style="max-width: 800px; margin: 0 auto;">
                <!-- Header -->
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                    <button onclick="renderizarSolicitudesCompra()" style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                        ← Volver
                    </button>
                    <h2 style="color: white; margin: 0;">Nueva Solicitud de Compra</h2>
                    <div style="width: 100px;"></div>
                </div>
                
                <!-- Formulario -->
                <div class="chart-box">
                    <form id="form-solicitud" onsubmit="event.preventDefault(); guardarSolicitudCompra();">
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                            <div>
                                <label style="display: block; margin-bottom: 8px; color: #374151; font-weight: 600;">Fecha:</label>
                                <input type="date" id="sol-fecha" value="${hoy}" required 
                                    style="width: 100%; padding: 10px; border: 1px solid #d1d5db; border-radius: 8px;">
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 8px; color: #374151; font-weight: 600;">Área:</label>
                                <select id="sol-area" required style="width: 100%; padding: 10px; border: 1px solid #d1d5db; border-radius: 8px;">
                                    <option value="">Seleccione...</option>
                                    <option value="Mecánica">Mecánica</option>
                                    <option value="Eléctrica">Eléctrica</option>
                                    <option value="Soldadura">Soldadura</option>
                                    <option value="Instrumentación">Instrumentación</option>
                                    <option value="General">General</option>
                                </select>
                            </div>
                        </div>
                        
                        <div style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; color: #374151; font-weight: 600;">Solicitante:</label>
                            <input type="text" id="sol-solicitante" placeholder="Nombre del supervisor" required
                                style="width: 100%; padding: 10px; border: 1px solid #d1d5db; border-radius: 8px;">
                        </div>
                        
                        <div style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; color: #374151; font-weight: 600;">Justificación:</label>
                            <textarea id="sol-justificacion" rows="3" placeholder="Motivo de la solicitud..."
                                style="width: 100%; padding: 10px; border: 1px solid #d1d5db; border-radius: 8px; resize: vertical;"></textarea>
                        </div>
                        
                        <!-- Items dinámicos -->
                        <div style="margin-bottom: 20px;">
                            <label style="display: block; margin-bottom: 8px; color: #374151; font-weight: 600;">Items solicitados:</label>
                            <div id="items-container">
                                <!-- Los items se agregan aquí -->
                            </div>
                            <button type="button" onclick="agregarItemSolicitud()" 
                                style="background: #10b981; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; margin-top: 10px;">
                                + Agregar Item
                            </button>
                        </div>
                        
                        <div style="display: flex; gap: 10px; justify-content: flex-end; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                            <button type="button" onclick="renderizarSolicitudesCompra()" 
                                style="background: #6b7280; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                                Cancelar
                            </button>
                            <button type="submit" class="btn-primary" style="padding: 12px 24px;">
                                💾 Guardar Solicitud
                            </button>
                        </div>
                        
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Agregar primer item por defecto
    agregarItemSolicitud();
}

function agregarItemSolicitud() {
    const container = document.getElementById('items-container');
    const index = container.children.length;
    
    const itemDiv = document.createElement('div');
    itemDiv.style.cssText = 'display: grid; grid-template-columns: 2fr 1fr 3fr auto; gap: 10px; margin-bottom: 10px; padding: 15px; background: #f9fafb; border-radius: 8px;';
    itemDiv.innerHTML = `
        <input type="text" placeholder="Descripción del item" class="item-desc" required
            style="padding: 8px; border: 1px solid #d1d5db; border-radius: 6px;">
        <input type="number" placeholder="Cantidad" class="item-cantidad" min="1" value="1" required
            style="padding: 8px; border: 1px solid #d1d5db; border-radius: 6px;">
        <input type="text" placeholder="Especificaciones / Referencia" class="item-ref"
            style="padding: 8px; border: 1px solid #d1d5db; border-radius: 6px;">
        ${index > 0 ? `
            <button type="button" onclick="this.parentElement.remove()" 
                style="background: #ef4444; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer;">
                ✕
            </button>
        ` : '<div></div>'}
    `;
    
    container.appendChild(itemDiv);
}

async function guardarSolicitudCompra() {
    const fecha = document.getElementById('sol-fecha').value;
    const area = document.getElementById('sol-area').value;
    const solicitante = document.getElementById('sol-solicitante').value.trim();
    const justificacion = document.getElementById('sol-justificacion').value.trim();
    
    if (!area || !solicitante) {
        alert("Por favor complete todos los campos obligatorios");
        return;
    }
    
    // Recoger items
    const items = [];
    const itemsDivs = document.querySelectorAll('#items-container > div');
    
    for (const div of itemsDivs) {
        const desc = div.querySelector('.item-desc').value.trim();
        const cantidad = parseInt(div.querySelector('.item-cantidad').value) || 1;
        const ref = div.querySelector('.item-ref').value.trim();
        
        if (desc) {
            items.push({
                descripcion: desc,
                cantidad: cantidad,
                referencia: ref
            });
        }
    }
    
    if (items.length === 0) {
        alert("Debe agregar al menos un item");
        return;
    }
    
    const nuevaSolicitud = {
        id: Date.now(),
        fecha: fecha,
        area: area,
        solicitante: solicitante,
        justificacion: justificacion,
        items: items,
        estado: 'Pendiente',
        timestamp: new Date().toISOString()
    };
    
    // Agregar al array global
    solicitudesCompra.push(nuevaSolicitud);
    
    // ============================================
    // GUARDAR EN SERVIDOR (NUEVO CÓDIGO)
    // ============================================
    try {
        const resultado = await ApiService.saveSolicitudes(solicitudesCompra);
        
        if (resultado.success) {
            // Éxito: actualizar localStorage como backup
            localStorage.setItem('solicitudesCompra', JSON.stringify(solicitudesCompra));
            
            // Mensaje según modo (online u offline)
            if (resultado.servidor) {
                alert(`✅ Solicitud de ${area} guardada en SERVIDOR con ${items.length} items\n\nAhora todos pueden verla.`);
            } else {
                alert(`⚠️ Solicitud guardada LOCALMENTE (sin conexión) con ${items.length} items\n\nSe sincronizará cuando haya conexión.`);
            }
            
            renderizarSolicitudesCompra();
            
        } else {
            alert('❌ Error al guardar en servidor');
        }
        
    } catch (error) {
        console.error('Error guardando solicitud:', error);
        
        // Fallback: solo localStorage
        localStorage.setItem('solicitudesCompra', JSON.stringify(solicitudesCompra));
        
        alert(`⚠️ Sin conexión al servidor. Solicitud guardada localmente.`);
        renderizarSolicitudesCompra();
    }
}

function verDetalleSolicitud(id) {
    const sol = solicitudesCompra.find(s => s.id === id);
    if (!sol) return;
    
    document.getElementById('modal-titulo').innerText = 'Detalle de Solicitud';
    
    const modal = document.getElementById('miModal');
    const detalle = document.getElementById('detalle-equipo');
    
    detalle.innerHTML = `
        <div id="solicitud-para-pdf" style="padding: 10px; background: white; color: #1e293b;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2 style="color: #1e293b; margin: 0;">Solicitud #${sol.id.toString().slice(-4)}</h2>
                <span class="badge badge-${sol.estado === 'Pendiente' ? 'yellow' : sol.estado === 'Aprobada' ? 'green' : 'red'}" style="font-size: 14px;">
                    ${sol.estado}
                </span>
            </div>
            
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                <p><strong>Área:</strong> ${sol.area}</p>
                <p><strong>Solicitante:</strong> ${sol.solicitante}</p>
                <p><strong>Fecha:</strong> ${new Date(sol.fecha).toLocaleDateString('es-ES')}</p>
                ${sol.justificacion ? `<p><strong>Justificación:</strong> ${sol.justificacion}</p>` : ''}
            </div>
            
            <h3 style="margin-bottom: 15px; color: #374151;">Items solicitados:</h3>
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #e5e7eb;">
                        <th style="padding: 10px; text-align: left;">Descripción</th>
                        <th style="padding: 10px; text-align: center;">Cant.</th>
                        <th style="padding: 10px; text-align: left;">Referencia</th>
                    </tr>
                </thead>
                <tbody>
                    ${sol.items.map(item => `
                        <tr style="border-bottom: 1px solid #e5e7eb;">
                            <td style="padding: 10px;">${item.descripcion}</td>
                            <td style="padding: 10px; text-align: center;">${item.cantidad}</td>
                            <td style="padding: 10px; color: #6b7280;">${item.referencia || '-'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
        
        <div style="display: flex; gap: 10px; margin-top: 20px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
            <!-- BOTÓN PDF NUEVO -->
            <button onclick="imprimirSolicitudPDF(${sol.id})" 
                style="background: #3b82f6; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                📄 Imprimir PDF
            </button>
            
            ${sol.estado === 'Pendiente' ? `
                <button onclick="cambiarEstadoSolicitud(${sol.id}, 'Aprobada')" 
                    style="flex: 1; background: #10b981; color: white; border: none; padding: 12px; border-radius: 8px; cursor: pointer;">
                    ✓ Aprobar
                </button>
                <button onclick="cambiarEstadoSolicitud(${sol.id}, 'Rechazada')" 
                    style="flex: 1; background: #ef4444; color: white; border: none; padding: 12px; border-radius: 8px; cursor: pointer;">
                    ✕ Rechazar
                </button>
            ` : ''}
            <button onclick="eliminarSolicitud(${sol.id})" 
                style="background: #6b7280; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">
                🗑️ Eliminar
            </button>
        </div>
    `;
    
    modal.style.display = "block";
}

function imprimirSolicitudPDF(id) {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
        alert("Error: Librería PDF no cargada");
        return;
    }
    
    const sol = solicitudesCompra.find(s => s.id === id);
    if (!sol) return;
    
    const doc = new jsPDF();
    
    // Header con logo/empresa
    doc.setFillColor(0, 86, 179);
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("ALCOHOLES DEL CARIBE S.A.", 20, 25);
    
    // Título del documento
    doc.setTextColor(44, 62, 80);
    doc.setFontSize(16);
    doc.text("SOLICITUD DE COMPRA", 20, 55);
    
    // Info general
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(`N° Solicitud: ${sol.id.toString().slice(-4)}`, 20, 70);
    doc.text(`Fecha: ${new Date(sol.fecha).toLocaleDateString('es-ES')}`, 20, 78);
    doc.text(`Área: ${sol.area}`, 20, 86);
    doc.text(`Solicitante: ${sol.solicitante}`, 20, 94);
    doc.text(`Estado: ${sol.estado}`, 120, 70);
    
    if (sol.justificacion) {
        doc.text(`Justificación:`, 20, 106);
        const justSplit = doc.splitTextToSize(sol.justificacion, 170);
        doc.text(justSplit, 20, 114);
    }
    
    // Línea separadora
    doc.line(20, 125, 190, 125);
    
    // Tabla de items
    doc.setFont("helvetica", "bold");
    doc.text("ITEMS SOLICITADOS", 20, 135);
    
    // Headers de tabla
    doc.setFillColor(229, 231, 235);
    doc.rect(20, 140, 170, 10, 'F');
    doc.setFontSize(10);
    doc.text("Descripción", 25, 147);
    doc.text("Cant.", 100, 147);
    doc.text("Referencia", 120, 147);
    
    // Filas de items
    doc.setFont("helvetica", "normal");
    let y = 157;
    
    sol.items.forEach((item, index) => {
        // Alternar color de fondo
        if (index % 2 === 0) {
            doc.setFillColor(248, 250, 252);
            doc.rect(20, y - 5, 170, 10, 'F');
        }
        
        const descSplit = doc.splitTextToSize(item.descripcion, 70);
        doc.text(descSplit, 25, y);
        doc.text(item.cantidad.toString(), 105, y);
        doc.text(item.referencia || '-', 120, y);
        
        y += 10;
        
        // Nueva página si es necesario
        if (y > 280) {
            doc.addPage();
            y = 20;
        }
    });
    
    // Footer
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text("Documento generado por Sistema GMAO - Alcoholes del Caribe S.A.", 105, 290, null, null, "center");
    
    // Guardar
    doc.save(`Solicitud_${sol.area}_${sol.fecha}.pdf`);
}

async function cambiarEstadoSolicitud(id, nuevoEstado) {
    const index = solicitudesCompra.findIndex(s => s.id === id);
    if (index !== -1) {
        solicitudesCompra[index].estado = nuevoEstado;
        await ApiService.saveSolicitudes(solicitudesCompra);
        cerrarFicha();
        renderizarSolicitudesCompra();
    }
}

async function eliminarSolicitud(id) {
    if (!confirm("¿Eliminar esta solicitud permanentemente?")) return;
    
    const index = solicitudesCompra.findIndex(s => s.id === id);
    if (index !== -1) {
        solicitudesCompra.splice(index, 1);
        await ApiService.saveSolicitudes(solicitudesCompra);
        cerrarFicha();
        renderizarSolicitudesCompra();
    }
}

function renderizarFormatoIndicadores() {
    const contenedor = document.getElementById('contenedor-principal');

    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <div style="max-width: 1200px; margin: 0 auto;">

                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
                    <button onclick="cambiarModulo('dashboard')"
                        style="background:#64748b; color:white; border:none; padding:10px 20px; border-radius:8px; cursor:pointer;">
                        ← Volver
                    </button>

                    <h2 style="color:white; margin:0;">Indicadores de Gestión</h2>

                    <button onclick="imprimirFormatoIndicadores()"
                        style="background:#2563eb; color:white; border:none; padding:10px 20px; border-radius:8px; cursor:pointer;">
                        🖨️ Imprimir
                    </button>
                </div>

                ${generarKPIIndicadores()}
                ${generarGraficoIndicadores()}

                <div id="formato-indicadores" style="background: white; border: 1px solid #dbe4f0; border-radius: 14px; overflow: hidden; box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);">
                    <div style="padding: 18px 20px; border-bottom: 1px solid #e5e7eb; background: linear-gradient(90deg, #eff6ff 0%, #f8fafc 100%);">
                        <h3 style="margin: 0; color: #1e293b;">Indicadores de Gestión - Órdenes de Trabajo</h3>
                        <p style="margin: 6px 0 0 0; color: #64748b; font-size: 13px;">
                            Resumen mensual consolidado del año ${OrdenesTrabajo.anioActual || new Date().getFullYear()}
                        </p>
                    </div>

                    <div style="padding: 20px;">
                        <table style="width: 100%; border-collapse: collapse; font-size: 14px; background: white;">
                            <thead>
                                <tr style="background: #1e3a8a;">
                                    <th style="padding: 12px; border: 1px solid #dbe4f0; text-align: left; color: #ffffff;">Mes</th>
                                    <th style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; color: #ffffff;">Total OT</th>
                                    <th style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; color: #ffffff;">Ejecutadas</th>
                                    <th style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; color: #ffffff;">Pendientes</th>
                                    <th style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; color: #ffffff;">% Cumplimiento</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${generarFilasIndicadores()}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    `;
}


function generarFilasIndicadores() {
    const meses = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    let filas = '';
    let totalAnual = 0;
    let ejecutadasAnual = 0;

    meses.forEach((mes, i) => {
        const dataMes = (OrdenesTrabajo.datosAnuales || []).filter(ot => Number(ot._mes) === (i + 1));

        const total = dataMes.length;

        const ejecutadas = dataMes.filter(ot => {
            const estado = String(ot.estado || '').toUpperCase();
            return estado === 'COMPLETADA' || estado === 'COMPLETADO' || estado === 'CERRADA';
        }).length;

        const pendientes = total - ejecutadas;

        const porcentaje = total > 0
            ? ((ejecutadas / total) * 100).toFixed(1) + '%'
            : '';

        totalAnual += total;
        ejecutadasAnual += ejecutadas;

        filas += `
            <tr>
                <td style="padding: 12px; border: 1px solid #dbe4f0; font-weight: 600; text-align: left; color: #1f2937;">${mes}</td>
                <td style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; color: #1f2937;">${total > 0 ? total : ''}</td>
                <td style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; color: #059669; font-weight: 600;">${total > 0 ? ejecutadas : ''}</td>
                <td style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; color: #dc2626; font-weight: 600;">${total > 0 ? pendientes : ''}</td>
                <td style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; font-weight: 700; color: #1f2937;">${porcentaje}</td>
            </tr>
        `;
    });

    const eficienciaAnual = totalAnual > 0
        ? ((ejecutadasAnual / totalAnual) * 100).toFixed(1) + '%'
        : '';

    filas += `
        <tr style="background: #eff6ff;">
            <td style="padding: 12px; border: 1px solid #dbe4f0; font-weight: 700; color: #1f2937;">TOTAL AÑO</td>
            <td style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; font-weight: 700; color: #1f2937;">${totalAnual > 0 ? totalAnual : ''}</td>
            <td style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; font-weight: 700; color: #059669;">${ejecutadasAnual > 0 ? ejecutadasAnual : ''}</td>
            <td style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; font-weight: 700; color: #dc2626;">${totalAnual > 0 ? (totalAnual - ejecutadasAnual) : ''}</td>
            <td style="padding: 12px; border: 1px solid #dbe4f0; text-align: center; font-weight: 700; color: #1f2937;">${eficienciaAnual}</td>
        </tr>
    `;

    return filas;
}

function generarKPIIndicadores() {
    const datos = OrdenesTrabajo.datosAnuales || [];

    const total = datos.length;

    const ejecutadas = datos.filter(ot => {
        const estado = String(ot.estado || '').toUpperCase();
        return estado === 'COMPLETADA' || estado === 'COMPLETADO' || estado === 'CERRADA';
    }).length;

    const pendientes = total - ejecutadas;

    const eficiencia = total > 0
        ? ((ejecutadas / total) * 100).toFixed(1)
        : '0.0';

    return `
        <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:16px; margin-bottom:24px;">
            <div style="background: rgba(59, 130, 246, 0.08); border: 1px solid rgba(59, 130, 246, 0.2); border-radius: 12px; padding: 18px; text-align: center;">
                <div style="font-size: 12px; color: #64748b; margin-bottom: 6px;">Total Año</div>
                <div style="font-size: 28px; font-weight: 700; color: #1d4ed8;">${total}</div>
            </div>

            <div style="background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.2); border-radius: 12px; padding: 18px; text-align: center;">
                <div style="font-size: 12px; color: #64748b; margin-bottom: 6px;">Ejecutadas</div>
                <div style="font-size: 28px; font-weight: 700; color: #059669;">${ejecutadas}</div>
            </div>

            <div style="background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.2); border-radius: 12px; padding: 18px; text-align: center;">
                <div style="font-size: 12px; color: #64748b; margin-bottom: 6px;">Pendientes</div>
                <div style="font-size: 28px; font-weight: 700; color: #dc2626;">${pendientes}</div>
            </div>

            <div style="background: rgba(99, 102, 241, 0.08); border: 1px solid rgba(99, 102, 241, 0.2); border-radius: 12px; padding: 18px; text-align: center;">
                <div style="font-size: 12px; color: #64748b; margin-bottom: 6px;">Eficiencia Año</div>
                <div style="font-size: 28px; font-weight: 700; color: #4f46e5;">${eficiencia}%</div>
            </div>
        </div>
    `;
}

function generarGraficoIndicadores() {
    const meses = [
        "Ene", "Feb", "Mar", "Abr", "May", "Jun",
        "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"
    ];

    const datos = meses.map((mes, i) => {
        const dataMes = (OrdenesTrabajo.datosAnuales || []).filter(ot => Number(ot._mes) === (i + 1));

        const total = dataMes.length;

        const ejecutadas = dataMes.filter(ot => {
            const estado = String(ot.estado || '').toUpperCase();
            return estado === 'COMPLETADA' || estado === 'COMPLETADO' || estado === 'CERRADA';
        }).length;

        const pendientes = total - ejecutadas;

        const eficiencia = total > 0 ? (ejecutadas / total) * 100 : 0;

        return {
            mes,
            total,
            ejecutadas,
            pendientes,
            eficiencia
        };
    });

    const maxValor = Math.max(
        ...datos.map(d => d.total),
        ...datos.map(d => d.ejecutadas),
        ...datos.map(d => d.pendientes),
        1
    );

    return `
        <div style="display:grid; grid-template-columns: 2fr 1fr; gap:20px; margin-bottom:24px;">

            <div style="background:white; border:1px solid #dbe4f0; border-radius:14px; padding:20px; box-shadow:0 10px 30px rgba(15, 23, 42, 0.06);">
                <h3 style="margin:0 0 16px 0; color:#1e293b;">Comportamiento mensual de OTs</h3>
                <div style="display:flex; gap:18px; align-items:flex-end; height:260px; border-left:1px solid #cbd5e1; border-bottom:1px solid #cbd5e1; padding:10px 10px 0 10px;">
                    ${datos.map(d => `
                        <div style="flex:1; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; gap:4px; height:100%;">
                            <div style="display:flex; align-items:flex-end; gap:3px; height:210px;">
                                <div title="Total ${d.total}" style="width:10px; height:${(d.total / maxValor) * 180}px; background:#2563eb; border-radius:4px 4px 0 0;"></div>
                                <div title="Ejecutadas ${d.ejecutadas}" style="width:10px; height:${(d.ejecutadas / maxValor) * 180}px; background:#10b981; border-radius:4px 4px 0 0;"></div>
                                <div title="Pendientes ${d.pendientes}" style="width:10px; height:${(d.pendientes / maxValor) * 180}px; background:#ef4444; border-radius:4px 4px 0 0;"></div>
                            </div>
                            <div style="font-size:11px; color:#475569; font-weight:600;">${d.mes}</div>
                        </div>
                    `).join('')}
                </div>

                <div style="display:flex; gap:18px; margin-top:14px; font-size:12px; color:#64748b; flex-wrap:wrap;">
                    <div style="display:flex; align-items:center; gap:6px;"><span style="display:inline-block; width:12px; height:12px; background:#2563eb; border-radius:3px;"></span>Total</div>
                    <div style="display:flex; align-items:center; gap:6px;"><span style="display:inline-block; width:12px; height:12px; background:#10b981; border-radius:3px;"></span>Ejecutadas</div>
                    <div style="display:flex; align-items:center; gap:6px;"><span style="display:inline-block; width:12px; height:12px; background:#ef4444; border-radius:3px;"></span>Pendientes</div>
                </div>
            </div>

            <div style="background:white; border:1px solid #dbe4f0; border-radius:14px; padding:20px; box-shadow:0 10px 30px rgba(15, 23, 42, 0.06);">
                <h3 style="margin:0 0 16px 0; color:#1e293b;">Eficiencia mensual</h3>

                <div style="display:flex; flex-direction:column; gap:10px;">
                    ${datos.map(d => `
                        <div>
                            <div style="display:flex; justify-content:space-between; font-size:12px; color:#475569; margin-bottom:4px;">
                                <span>${d.mes}</span>
                                <span>${d.total > 0 ? d.eficiencia.toFixed(1) + '%' : ''}</span>
                            </div>
                            <div style="height:10px; background:#e2e8f0; border-radius:999px; overflow:hidden;">
                                <div style="height:100%; width:${d.eficiencia}%; background:${d.eficiencia >= 80 ? '#10b981' : d.eficiencia >= 50 ? '#f59e0b' : '#ef4444'};"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

        </div>
    `;
}

function obtenerIndicadoresMensualesPDF() {
    const meses = [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
    ];

    const datos = meses.map((mes, i) => {
        const dataMes = (OrdenesTrabajo.datosAnuales || []).filter(ot => Number(ot._mes) === (i + 1));

        const total = dataMes.length;

        const ejecutadas = dataMes.filter(ot => {
            const estado = String(ot.estado || '').toUpperCase();
            return estado === 'COMPLETADA' || estado === 'COMPLETADO' || estado === 'CERRADA';
        }).length;

        const pendientes = total - ejecutadas;
        const cumplimiento = total > 0 ? ((ejecutadas / total) * 100) : 0;

        return {
            mes,
            total,
            ejecutadas,
            pendientes,
            cumplimiento
        };
    });

    const totalAnual = datos.reduce((acc, d) => acc + d.total, 0);
    const ejecutadasAnual = datos.reduce((acc, d) => acc + d.ejecutadas, 0);
    const pendientesAnual = datos.reduce((acc, d) => acc + d.pendientes, 0);
    const cumplimientoAnual = totalAnual > 0 ? ((ejecutadasAnual / totalAnual) * 100) : 0;

    return {
        meses: datos,
        resumen: {
            totalAnual,
            ejecutadasAnual,
            pendientesAnual,
            cumplimientoAnual
        }
    };
}

function dibujarGraficoIndicadoresPDF(doc, datos, x, y, w, h) {
    const datosValidos = (datos || []).filter(d => d.total > 0);
    const maxValor = Math.max(...datosValidos.map(d => d.total), 1);

    // Fondo del gráfico
    doc.setDrawColor(180, 190, 200);
    doc.setFillColor(248, 250, 252);
    doc.rect(x, y, w, h, 'FD');

    // Título
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    doc.text('Comportamiento mensual de Órdenes de Trabajo', x + 4, y + 6);

    const chartX = x + 10;
    const chartY = y + h - 12;
    const chartW = w - 20;
    const chartH = h - 22;

    // Ejes
    doc.setDrawColor(120, 130, 140);
    doc.line(chartX, chartY, chartX + chartW, chartY);
    doc.line(chartX, chartY, chartX, chartY - chartH);

    const datosGrafico = datosValidos;
    const grupoW = datosGrafico.length > 0 ? chartW / datosGrafico.length : chartW;

    datosGrafico.forEach((d, i) => {
        const baseX = chartX + (i * grupoW) + 4;

        const totalH = (d.total / maxValor) * (chartH - 10);
        const ejecH = (d.ejecutadas / maxValor) * (chartH - 10);
        const pendH = (d.pendientes / maxValor) * (chartH - 10);

        // Total
        doc.setFillColor(37, 99, 235);
        doc.rect(baseX, chartY - totalH, 3, totalH, 'F');

        // Ejecutadas
        doc.setFillColor(5, 150, 105);
        doc.rect(baseX + 4, chartY - ejecH, 3, ejecH, 'F');

        // Pendientes
        doc.setFillColor(220, 38, 38);
        doc.rect(baseX + 8, chartY - pendH, 3, pendH, 'F');

        doc.setFontSize(6);
        doc.setTextColor(71, 85, 105);
        doc.text(d.mes.substring(0, 3), baseX - 1, chartY + 4);
    });

    // Leyenda
    const ly = y + h - 4;
    doc.setFontSize(7);

    doc.setFillColor(37, 99, 235);
    doc.rect(x + 8, ly - 2, 3, 3, 'F');
    doc.text('Total', x + 13, ly);

    doc.setFillColor(5, 150, 105);
    doc.rect(x + 30, ly - 2, 3, 3, 'F');
    doc.text('Ejecutadas', x + 35, ly);

    doc.setFillColor(220, 38, 38);
    doc.rect(x + 58, ly - 2, 3, 3, 'F');
    doc.text('Pendientes', x + 63, ly);
}

function imprimirFormatoIndicadores() {
const { jsPDF } = window.jspdf;

if (!jsPDF) {
alert("❌ La librería jsPDF no está cargada.");
return;
}

const { meses, resumen } = obtenerIndicadoresMensualesPDF();

const doc = new jsPDF({
orientation: 'landscape',
unit: 'mm',
format: 'a4'
});

const pageWidth = doc.internal.pageSize.getWidth();
const pageHeight = doc.internal.pageSize.getHeight();

// Fondo blanco
doc.setFillColor(255, 255, 255);
doc.rect(0, 0, pageWidth, pageHeight, 'F');

// ===== ENCABEZADO =====
// Caja de código superior derecha
doc.setDrawColor(120, 130, 140);
doc.setLineWidth(0.2);

const codigoBoxWidth = 52;
const codigoBoxX = pageWidth - codigoBoxWidth - 8;

doc.rect(codigoBoxX, 8, codigoBoxWidth, 18);

doc.setFont('helvetica', 'normal');
doc.setFontSize(8);
doc.setTextColor(30, 41, 59);
doc.text('Código: AC-FO-GC-33', codigoBoxX + 2, 13);
doc.text('N.º de Revisión: 00', codigoBoxX + 2, 17);
doc.text('Fecha: 02/06/2025', codigoBoxX + 2, 21);
doc.text('Página 1 de 1', codigoBoxX + 2, 25);

// Título
doc.setFont('helvetica', 'bold');
doc.setFontSize(16);
doc.setTextColor(20, 20, 20);
doc.text('Órdenes de Trabajo', pageWidth / 2, 18, { align: 'center' });

// Línea decorativa
doc.setDrawColor(0, 70, 140);
doc.setLineWidth(0.6);
doc.line(8, 30, pageWidth - 8, 30);

// ===== DATOS GENERALES =====
doc.setFont('helvetica', 'bold');
doc.setFontSize(8);
doc.setTextColor(20, 20, 20);

doc.text('Departamento:', 12, 38);
doc.text('Responsable:', 72, 38);
doc.text('Mes-Periodo:', 190, 38);

doc.setDrawColor(0, 0, 0);
doc.setLineWidth(0.2);
doc.line(34, 38.5, 60, 38.5);
doc.line(94, 38.5, 130, 38.5);
doc.line(212, 38.5, 255, 38.5);

doc.text('Objetivo estratégico del', 12, 46);
doc.text('indicador:', 12, 50);
doc.line(38, 50.5, 238, 50.5);

doc.text('Alcance:', 12, 58);
doc.line(28, 58.5, 252, 58.5);

// ===== TABLA =====
const startY = 66;
const rowH = 7;
const colW = [38, 28, 30, 30, 32];
const scale = 1.58;
const widths = colW.map(w => w * scale);

const tableX = 10;
let currentY = startY;

const headers = ['Mes', 'Total OT', 'Ejecutadas', 'Pendientes', '% Cumplimiento'];

// Fondo encabezado
doc.setFillColor(30, 64, 175);
let hx = tableX;
headers.forEach((h, i) => {
doc.rect(hx, currentY, widths[i], rowH + 1, 'F');
hx += widths[i];
});

doc.setFont('helvetica', 'bold');
doc.setFontSize(8);
doc.setTextColor(255, 255, 255);

let tx = tableX;
headers.forEach((h, i) => {
doc.text(h, tx + (widths[i] / 2), currentY + 5, { align: 'center' });
tx += widths[i];
});

currentY += rowH + 1;

doc.setFont('helvetica', 'normal');
doc.setFontSize(8);
doc.setTextColor(30, 41, 59);

meses.forEach((m) => {
const totalTxt = m.total > 0 ? String(m.total) : '';
const ejecTxt = m.total > 0 ? String(m.ejecutadas) : '';
const pendTxt = m.total > 0 ? String(m.pendientes) : '';
const cumpTxt = m.total > 0 ? `${m.cumplimiento.toFixed(1)}%` : '';

let x = tableX;

const rowValues = [
m.mes,
totalTxt,
ejecTxt,
pendTxt,
cumpTxt
];

rowValues.forEach((val, i) => {
doc.setDrawColor(120, 130, 140);
doc.setLineWidth(0.2);
doc.rect(x, currentY, widths[i], rowH);

if (i === 0) {
doc.setTextColor(30, 41, 59);
doc.text(String(val), x + 3, currentY + 4.5);
} else {
if (i === 2) doc.setTextColor(5, 150, 105);
else if (i === 3) doc.setTextColor(220, 38, 38);
else doc.setTextColor(30, 41, 59);

doc.text(String(val), x + (widths[i] / 2), currentY + 4.5, { align: 'center' });
}

x += widths[i];
});

currentY += rowH;
});

// Fila total anual
doc.setFillColor(239, 246, 255);
let totalX = tableX;
headers.forEach((_, i) => {
doc.rect(totalX, currentY, widths[i], rowH + 1, 'F');
doc.rect(totalX, currentY, widths[i], rowH + 1);
totalX += widths[i];
});

doc.setFont('helvetica', 'bold');
doc.setTextColor(30, 41, 59);
doc.text('TOTAL AÑO', tableX + 3, currentY + 5);

doc.text(String(resumen.totalAnual || ''), tableX + widths[0] + (widths[1] / 2), currentY + 5, { align: 'center' });

doc.setTextColor(5, 150, 105);
doc.text(String(resumen.ejecutadasAnual || ''), tableX + widths[0] + widths[1] + (widths[2] / 2), currentY + 5, { align: 'center' });

doc.setTextColor(220, 38, 38);
doc.text(String(resumen.pendientesAnual || ''), tableX + widths[0] + widths[1] + widths[2] + (widths[3] / 2), currentY + 5, { align: 'center' });

doc.setTextColor(30, 41, 59);
doc.text(`${resumen.cumplimientoAnual.toFixed(1)}%`, tableX + widths[0] + widths[1] + widths[2] + widths[3] + (widths[4] / 2), currentY + 5, { align: 'center' });

currentY += rowH + 3;

// ===== GRÁFICO =====
const graficoY = currentY + 4;
dibujarGraficoIndicadoresPDF(doc, meses, 12, graficoY, 110, 40);

// ===== RESUMEN EJECUTIVO =====
const resumenBoxX = 130;
const resumenBoxY = graficoY;
const resumenBoxW = 28;
const resumenBoxH = 10;

doc.setFont('helvetica', 'bold');
doc.setFontSize(8);
doc.setTextColor(20, 20, 20);

// Ejecutadas
doc.rect(resumenBoxX, resumenBoxY, resumenBoxW, resumenBoxH);
doc.text('Ejecutadas', resumenBoxX + resumenBoxW / 2, resumenBoxY + 4, { align: 'center' });
doc.text(String(resumen.ejecutadasAnual), resumenBoxX + resumenBoxW / 2, resumenBoxY + 8, { align: 'center' });

// Pendientes
doc.rect(resumenBoxX, resumenBoxY + 14, resumenBoxW, resumenBoxH);
doc.text('Pendientes', resumenBoxX + resumenBoxW / 2, resumenBoxY + 18, { align: 'center' });
doc.text(String(resumen.pendientesAnual), resumenBoxX + resumenBoxW / 2, resumenBoxY + 22, { align: 'center' });

// Cumplimiento
doc.rect(resumenBoxX, resumenBoxY + 28, resumenBoxW, resumenBoxH);
doc.text('Cumplimiento', resumenBoxX + resumenBoxW / 2, resumenBoxY + 32, { align: 'center' });
doc.text(`${resumen.cumplimientoAnual.toFixed(1)}%`, resumenBoxX + resumenBoxW / 2, resumenBoxY + 36, { align: 'center' });

// Observaciones
doc.setTextColor(20, 20, 20);
doc.text('Observaciones:', 170, resumenBoxY + 6);
doc.line(170, resumenBoxY + 10, 285, resumenBoxY + 10);

doc.text('Plan de Acción:', 170, resumenBoxY + 22);
doc.line(170, resumenBoxY + 26, 285, resumenBoxY + 26);

// Footer discreto
doc.setFont('helvetica', 'normal');
doc.setFontSize(7);
doc.setTextColor(120, 130, 140);
doc.text('Documento generado por Sistema GMAO - Alcoholes del Caribe S.A.', pageWidth / 2, pageHeight - 6, { align: 'center' });

// Descargar PDF
const anio = OrdenesTrabajo.anioActual || new Date().getFullYear();
doc.save(`Indicadores_OT_${anio}.pdf`);
}


// ============================================
// 5. MÓDULO DE PERSONAL
// ============================================


// ============================================
// 6. MÓDULO DE REGISTRO DIARIO
// ============================================

function verModuloRegistro() {
    const contenedor = document.getElementById('contenedor-principal');
    
    // ✅ VERIFICAR que equipos exista primero
    if (!equipos || equipos.length === 0) {
        contenedor.innerHTML = `
            <div class="card" style="max-width: 600px; margin: 40px auto; text-align: center;">
                <h2>Cargando equipos...</h2>
                <p style="color: #64748b; margin: 20px 0;">Los datos se están cargando. Espere un momento o recargue la página.</p>
                <button onclick="location.reload()" class="btn-primary">
                    🔄 Recargar Página
                </button>
            </div>
        `;
        return;
    }
    
    const hoy = new Date().toISOString().split('T')[0];
    
    contenedor.innerHTML = `
        <div class="card" style="max-width: 600px; margin: 20px auto;">
            <h2 style="margin-bottom: 20px;">📝 Cargar Actividad Diaria</h2>
            <form id="form-mantenimiento" style="display: flex; flex-direction: column; gap: 15px;">
                <div style="position: relative;">
                    <label>Seleccionar Equipo:</label>
    
                    <input 
                        type="text"
                        id="buscar-equipo"
                        placeholder="Escriba código o nombre del equipo..."
                        autocomplete="off"
                        oninput="filtrarEquiposRegistro()"
                        style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #d1d5db;"
                    >

                    <input type="hidden" id="select-equipo">

                    <div id="resultados-equipos" style="
                        display: none;
                        position: absolute;
                        top: 100%;
                        left: 0;
                        right: 0;
                        background: white;
                        border: 1px solid #d1d5db;
                        border-top: none;
                        border-radius: 0 0 8px 8px;
                        max-height: 220px;
                        overflow-y: auto;
                        z-index: 1000;
                        box-shadow: 0 8px 20px rgba(0,0,0,0.08);
                    "></div>
                </div>

                <div>
                    <label>Fecha:</label>
                    <input type="date" id="fecha-actividad" required style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #d1d5db;" value="${hoy}">
                </div>

                <div>
                    <label>Descripción de la Actividad:</label>
                    <textarea id="desc-actividad" rows="4" placeholder="Ej: Se cambiaron rodamientos, se realizó alineación..." required style="width: 100%; padding: 10px; border-radius: 8px; border: 1px solid #d1d5db; resize: vertical;"></textarea>
                </div>

                <div style="display: flex; gap: 10px; margin-top: 10px;">
                    <button type="button" onclick="guardarActividad()" class="btn-primary" style="flex: 1; justify-content: center;">💾 Guardar Actividad</button>
                    <button type="button" onclick="generarPDFDiario()" style="background: #e74c3c; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 600;">📄 PDF</button>
                </div>
            </form>
        </div>
    `;
}

const renderizarRegistroDiario = verModuloRegistro;

function filtrarEquiposRegistro() {
    const input = document.getElementById('buscar-equipo');
    const resultados = document.getElementById('resultados-equipos');
    const texto = input.value.trim().toLowerCase();

    if (!texto) {
        resultados.style.display = 'none';
        resultados.innerHTML = '';
        return;
    }

    const filtrados = equipos.filter(e => {
        const codigo = (e.codigo || '').toLowerCase();
        const nombre = (e.nombre || '').toLowerCase();
        return codigo.includes(texto) || nombre.includes(texto);
    });

    if (filtrados.length === 0) {
        resultados.innerHTML = `
            <div style="padding: 10px; color: #64748b;">
                No se encontraron equipos
            </div>
        `;
        resultados.style.display = 'block';
        return;
    }

    resultados.innerHTML = filtrados.map(e => `
        <div 
            onclick="seleccionarEquipoRegistro('${e.id}', '${(e.codigo ? e.codigo + ' - ' : '') + e.nombre}')"
            style="padding: 10px; cursor: pointer; border-bottom: 1px solid #f1f5f9;"
            onmouseover="this.style.background='#f8fafc'"
            onmouseout="this.style.background='white'"
        >
            <strong>${e.codigo || ''}</strong> ${e.codigo ? '- ' : ''}${e.nombre}
        </div>
    `).join('');

    resultados.style.display = 'block';
}

function seleccionarEquipoRegistro(id, texto) {
    document.getElementById('select-equipo').value = id;
    document.getElementById('buscar-equipo').value = texto;

    const resultados = document.getElementById('resultados-equipos');
    resultados.style.display = 'none';
    resultados.innerHTML = '';
}

async function guardarActividad() {
    const equipoId = document.getElementById('select-equipo').value;
    const fecha = document.getElementById('fecha-actividad').value;
    const descripcion = document.getElementById('desc-actividad').value.trim();

    if (!equipoId) {
        alert("Debe seleccionar un equipo");
        return;
    }

    if (!descripcion) {
        alert("Por favor, escribe la descripción de la actividad.");
        return;
    }

    if (!fecha) {
        alert("Por favor, selecciona una fecha.");
        return;
    }

    const equipo = equipos.find(e => String(e.id) === String(equipoId));

    if (!equipo) {
        alert("❌ No se encontró el equipo seleccionado.");
        return;
    }

    const equipoNombre = `${equipo.codigo ? equipo.codigo + ' - ' : ''}${equipo.nombre}`;

    const nuevaActividad = {
        id: Date.now(),
        fecha: fecha,
        equipoId: equipo.id,
        equipoNombre: equipoNombre,
        actividad: descripcion,
        timestamp: new Date().toISOString()
    };

    try {
        if (!Array.isArray(actividades)) {
            actividades = [];
        }

        actividades.push(nuevaActividad);

        const resultado = await ApiService.saveActividades(actividades);

        if (resultado && resultado.success) {
            localStorage.setItem('registroActividades', JSON.stringify(actividades));
            alert("✅ Actividad guardada correctamente");

            document.getElementById('select-equipo').value = '';
            document.getElementById('buscar-equipo').value = '';
            document.getElementById('fecha-actividad').value = new Date().toISOString().split('T')[0];
            document.getElementById('desc-actividad').value = '';
        } else {
            alert("❌ No se pudo guardar la actividad");
        }

    } catch (error) {
        console.error("❌ Error guardando actividad:", error);

        if (!Array.isArray(actividades)) {
            actividades = [];
        }

        actividades.push(nuevaActividad);
        localStorage.setItem('registroActividades', JSON.stringify(actividades));

        alert("⚠️ Actividad guardada localmente");
    }
}

// Mantener el alias
const guardarRegistroDiario = guardarActividad;           
            // Limpiar
// ============================================
// 7. MÓDULO DE SUPERVISOR (REGISTRO GLOBAL)
// ============================================

function verModuloRegistroDiarioGlobal() {
    const contenedor = document.getElementById('contenedor-principal');
    const hoy = new Date().toISOString().split('T')[0];
    
    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <div class="chart-box" style="max-width: 900px; margin: 0 auto;">
                <h2 style="margin-bottom: 20px; color: #1e293b;">📋 Consulta de Actividades Realizadas</h2>
                
                <div style="display: flex; gap: 15px; margin: 20px 0; flex-wrap: wrap; align-items: end;">
                    <div style="flex: 1; min-width: 150px;">
                        <label style="display: block; margin-bottom: 5px; color: #374151; font-weight: 600;">Desde:</label>
                        <input type="date" id="filtro-fecha-desde" value="${hoy}" style="width: 100%; padding: 8px; border-radius: 5px; border: 1px solid #ddd;">
                    </div>
                    <div style="flex: 1; min-width: 150px;">
                        <label style="display: block; margin-bottom: 5px; color: #374151; font-weight: 600;">Hasta:</label>
                        <input type="date" id="filtro-fecha-hasta" value="${hoy}" style="width: 100%; padding: 8px; border-radius: 5px; border: 1px solid #ddd;">
                    </div>
                    <div style="flex: 2; min-width: 200px;">
                        <label style="display: block; margin-bottom: 5px; color: #374151; font-weight: 600;">Buscar:</label>
                        <input type="text" id="filtro-texto" placeholder="Ej: bomba, melaza, rodamientos..." style="width: 100%; padding: 8px; border-radius: 5px; border: 1px solid #ddd;">
                    </div>
                    <button onclick="filtrarActividades()" class="btn-primary" style="padding: 8px 20px;">
                        🔍 Buscar
                    </button>
                </div>

                <div id="resultados-actividades" style="margin-top: 20px;">
                    <p style="color: #7f8c8d; text-align: center; padding: 40px;">
                        Selecciona fechas y presiona "Buscar" para ver actividades
                    </p>
                </div>
                
                <div id="botones-exportar" style="display: none; margin-top: 20px; gap: 10px; justify-content: center;">
                    <button onclick="exportarActividadesPDF()" style="background: #e74c3c; color: white; border: none; padding: 12px 20px; border-radius: 8px; cursor: pointer; font-weight: 600;">
                        📄 Descargar PDF
                    </button>
                    <button onclick="exportarActividadesExcel()" style="background: #27ae60; color: white; border: none; padding: 12px 20px; border-radius: 8px; cursor: pointer; font-weight: 600;">
                        📊 Descargar Excel (CSV)
                    </button>
                </div>
            </div>
        </div>
    `;

    // Auto-ejecutar búsqueda al cargar (opcional)
setTimeout(() => {
    filtrarActividades();
}, 100);
}

function filtrarActividades() {
    const desde = document.getElementById('filtro-fecha-desde').value;
    const hasta = document.getElementById('filtro-fecha-hasta').value;
    const texto = document.getElementById('filtro-texto').value.toLowerCase();
    
    // Validación 1: Campos vacíos
    if (!desde || !hasta) {
        alert("Por favor selecciona fechas de inicio y fin");
        return;
    }
    
    // Validación 2: Formato de fechas válido
    const fechaDesde = new Date(desde);
    const fechaHasta = new Date(hasta);
    
    if (isNaN(fechaDesde.getTime()) || isNaN(fechaHasta.getTime())) {
        alert("Las fechas seleccionadas no son válidas");
        return;
    }
    
    // Validación 3: Fecha desde no mayor que hasta
    if (desde > hasta) {
        alert("La fecha 'Desde' no puede ser mayor que 'Hasta'");
        return;
    }
    
    // Validación 4: No permitir fechas futuras (opcional - quita si no la quieres)
    const hoy = new Date();
    hoy.setHours(23, 59, 59, 999); // Fin del día actual
    
    if (fechaHasta > hoy) {
        alert("No se pueden consultar fechas futuras");
        return;
    }
    
    // Validación 5: Límite de rango (opcional - evita rangos muy grandes)
    const diffTiempo = Math.abs(fechaHasta - fechaDesde);
    const diffDias = Math.ceil(diffTiempo / (1000 * 60 * 60 * 24));
    
    if (diffDias > 365) {
        alert("El rango de búsqueda no puede ser mayor a 1 año");
        return;
    }
    
    // Filtrar actividades
    const filtradas = registroActividades.filter(act => {
        const fechaAct = act.fecha;
        const cumpleFecha = fechaAct >= desde && fechaAct <= hasta;
        const cumpleTexto = !texto || 
            act.actividad.toLowerCase().includes(texto) || 
            act.equipoNombre.toLowerCase().includes(texto);
        return cumpleFecha && cumpleTexto;
    });
    
    // Ordenar por fecha más reciente
    filtradas.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Mostrar resultados
    mostrarResultadosActividades(filtradas, desde, hasta);
}

function mostrarResultadosActividades(actividades, desde, hasta) {
    const contenedor = document.getElementById('resultados-actividades');
    const botonesExportar = document.getElementById('botones-exportar');
    
    window.actividadesFiltradas = actividades;
    window.rangoFechas = { desde, hasta };
    
    if (actividades.length === 0) {
        contenedor.innerHTML = `
            <div style="text-align: center; padding: 40px; background: #f8f9fa; border-radius: 8px;">
                <span style="font-size: 48px;">📭</span>
                <p style="color: #7f8c8d; margin-top: 15px;">
                    No se encontraron actividades en este rango de fechas
                </p>
            </div>
        `;
        botonesExportar.style.display = 'none';
        return;
    }
    
    const totalActividades = actividades.length;
    const equiposUnicos = [...new Set(actividades.map(a => a.equipoNombre))].length;
    
    const agrupadas = {};
    actividades.forEach(act => {
        if (!agrupadas[act.fecha]) agrupadas[act.fecha] = [];
        agrupadas[act.fecha].push(act);
    });
    
    let html = `
        <div style="background: #e8f4f8; padding: 15px; border-radius: 8px; margin-bottom: 20px; display: flex; justify-content: space-around; text-align: center;">
            <div>
                <strong style="font-size: 24px; color: #0056b3;">${totalActividades}</strong><br>
                <span style="font-size: 12px; color: #666;">Total Actividades</span>
            </div>
            <div>
                <strong style="font-size: 24px; color: #0056b3;">${equiposUnicos}</strong><br>
                <span style="font-size: 12px; color: #666;">Equipos Atendidos</span>
            </div>
            <div>
                <strong style="font-size: 24px; color: #0056b3;">${Object.keys(agrupadas).length}</strong><br>
                <span style="font-size: 12px; color: #666;">Días con Actividad</span>
            </div>
        </div>
    `;
    
    Object.keys(agrupadas).sort().reverse().forEach(fecha => {
        const acts = agrupadas[fecha];
        html += `
            <div style="margin-bottom: 20px; border: 1px solid #e1e8ed; border-radius: 8px; overflow: hidden;">
                <div style="background: #0056b3; color: white; padding: 10px 15px; font-weight: bold;">
                    📅 ${formatearFecha(fecha)} (${acts.length} actividades)
                </div>
                <div style="padding: 0;">
                    ${acts.map(act => `
                        <div style="padding: 15px; border-bottom: 1px solid #eee; display: flex; justify-content: space-between; align-items: start;">
                            <div style="flex: 1;">
                                <strong style="color: #2c3e50; font-size: 14px;">${act.equipoNombre}</strong>
                                <p style="margin: 5px 0 0 0; color: #555; line-height: 1.4;">${act.actividad}</p>
                                <small style="color: #999;">${new Date(act.timestamp).toLocaleTimeString()}</small>
                            </div>
                            <button onclick="eliminarActividad(${act.id})" 
                                style="background: none; border: none; color: #e74c3c; cursor: pointer; font-size: 16px; padding: 5px;"
                                title="Eliminar registro">
                                🗑️
                            </button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    contenedor.innerHTML = html;
    botonesExportar.style.display = 'flex';
}

function formatearFecha(fechaString) {
    const [año, mes, dia] = fechaString.split('-');
    const fecha = new Date(año, mes - 1, dia);
    return fecha.toLocaleDateString('es-ES', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
}

async function eliminarActividad(id) {
    if (!confirm("¿Estás seguro de eliminar esta actividad?")) return;
    
    registroActividades = registroActividades.filter(a => a.id !== id);
    await ApiService.saveActividades(registroActividades);
    filtrarActividades();
}

function exportarActividadesPDF() {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
        alert("Error: Librería PDF no cargada");
        return;
    }
    
    const acts = window.actividadesFiltradas || [];
    const rango = window.rangoFechas || {};
    
    if (acts.length === 0) {
        alert("No hay actividades para exportar");
        return;
    }
    
    const doc = new jsPDF();
    
    doc.setFillColor(0, 86, 179);
    doc.rect(0, 0, 210, 35, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("ALCOHOLES DEL CARIBE S.A.", 20, 20);
    doc.setFontSize(12);
    doc.text("REGISTRO DE ACTIVIDADES DE MANTENIMIENTO", 20, 30);
    
    doc.setTextColor(44, 62, 80);
    doc.setFontSize(11);
    doc.text(`Período: ${formatearFecha(rango.desde)} al ${formatearFecha(rango.hasta)}`, 20, 45);
    doc.text(`Total de actividades: ${acts.length}`, 20, 52);
    
    doc.line(20, 58, 190, 58);
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("FECHA", 20, 68);
    doc.text("EQUIPO", 55, 68);
    doc.text("ACTIVIDAD REALIZADA", 100, 68);
    doc.line(20, 71, 190, 71);
    
    doc.setFont("helvetica", "normal");
    let y = 80;
    
    const actsSorted = [...acts].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    
    actsSorted.forEach(act => {
        const splitActividad = doc.splitTextToSize(act.actividad, 85);
        const altura = Math.max(splitActividad.length * 5, 10);
        
        if (y + altura > 280) {
            doc.addPage();
            y = 20;
        }
        
        doc.text(act.fecha, 20, y);
        doc.text(doc.splitTextToSize(act.equipoNombre, 40), 55, y);
        doc.text(splitActividad, 100, y);
        
        y += altura + 3;
    });
    
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text("Documento generado por Sistema GMAO", 105, 290, null, null, "center");
    
    doc.save(`Actividades_${rango.desde}_al_${rango.hasta}.pdf`);
}

function exportarActividadesExcel() {
    const acts = window.actividadesFiltradas || [];
    const rango = window.rangoFechas || {};
    
    if (acts.length === 0) {
        alert("No hay actividades para exportar");
        return;
    }
    
    let csv = "\uFEFFFECHA,HORA,EQUIPO,ACTIVIDAD\n";
    
    const actsSorted = [...acts].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    
    actsSorted.forEach(act => {
        const hora = new Date(act.timestamp).toLocaleTimeString();
        const actividad = `"${act.actividad.replace(/"/g, '""')}"`;
        const equipo = `"${act.equipoNombre}"`;
        csv += `${act.fecha},${hora},${equipo},${actividad}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `Actividades_${rango.desde}_al_${rango.hasta}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ============================================
// 8. GENERACIÓN DE PDFs INDIVIDUALES
// ============================================

// ============================================
// 9. EXPORTAR/IMPORTAR DATOS
// ============================================

function exportarDatosCompletos() {
    const datosCompletos = {
        equipos: equipos,
        actividades: registroActividades,
        fechaExportacion: new Date().toISOString(),
        version: "1.0"
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(datosCompletos, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `respaldo_gmao_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    
    alert("Respaldo descargado con éxito.");
}

/// ============================================
// 10. INICIALIZACIÓN Y EVENTOS GLOBALES
// ============================================

// Variable global para rastrear el módulo actual


// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('miModal');
    if (event.target === modal) {
        modal.style.display = "none";
    }
};

// ============================================
// FUNCIÓN DE BÚSQUEDA UNIFICADA
// ============================================

function manejarBusqueda(valor) {
    valor = valor.toLowerCase().trim();
    
    console.log('Buscando:', valor, 'en módulo:', moduloActual);
    
    switch(moduloActual) {
        case 'equipos':
            // Estamos en la vista de lista de áreas
            renderizarAreas(valor);
            break;
            
        case 'equipos-area':
            // Estamos dentro de un área específica
            if (areaActual) {
                renderizarEquiposPorArea(areaActual, valor);
            }
            break;
            
        case 'registro-diario':
            // Filtrar select de equipos si existe
            filtrarSelectEquipos(valor);
            break;
            
        default:
            // En otros módulos, no hacer nada o buscar globalmente
            console.log('Búsqueda no implementada para este módulo');
    }
}

function filtrarSelectEquipos(valor) {
    const select = document.getElementById('select-equipo');
    if (!select) return;
    
    const opciones = select.querySelectorAll('option');
    opciones.forEach(opt => {
        const texto = opt.textContent.toLowerCase();
        opt.style.display = texto.includes(valor) ? '' : 'none';
    });
}

// ============================================
// FUNCIÓN CAMBIAR MÓDULO CORREGIDA
// ============================================

function cambiarModulo(modulo, elementoNav) {
    // Actualizar navegación
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    if (elementoNav) elementoNav.classList.add('active');
    
    // Limpiar contenedor
    const contenedor = document.getElementById('contenedor-principal');
    contenedor.innerHTML = '';
    
    // Resetear área actual
    areaActual = null;
    
    // Actualizar título y subtítulo
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    // Limpiar buscador
    const buscador = document.getElementById('buscador');
    if (buscador) buscador.value = '';
    
    switch(modulo) {
        case 'dashboard':
            moduloActual = 'dashboard';
            if(titulo) titulo.innerText = 'Dashboard';
            if(subtitulo) subtitulo.innerText = 'CORE DASHBOARD | PLANTA ALCOHOLES DEL CARIBE | ' + new Date().toLocaleDateString('es-ES');
            renderizarDashboard();
            break;

        case 'equipos':
            moduloActual = 'equipos';
            if(titulo) titulo.innerText = 'Equipos por Área';
            if(subtitulo) subtitulo.innerText = 'SELECCIONE UN ÁREA PARA VER SUS EQUIPOS';
            renderizarAreas();
            break;
            
        case 'registro-diario':
            moduloActual = 'registro-diario';
            if(titulo) titulo.innerText = 'Registro Diario';
            if(subtitulo) subtitulo.innerText = 'CARGA DE ACTIVIDADES DE MANTENIMIENTO';
            verModuloRegistro();
            break;
            
        case 'personal':
            moduloActual = 'personal';
            if(titulo) titulo.innerText = 'Organigrama de Personal';
            if(subtitulo) subtitulo.innerText = 'ESTRUCTURA ORGANIZACIONAL DE MANTENIMIENTO';
            renderizarPersonal(); // ← Esto ahora viene de organigrama.js
            break;
            
        case 'registro-supervisor':
            moduloActual = 'registro-supervisor';
            if(titulo) titulo.innerText = 'Vista Supervisor';
            if(subtitulo) subtitulo.innerText = 'REGISTRO GLOBAL DE ACTIVIDADES';
            verModuloRegistroDiarioGlobal();
            break;
            
        case 'costos':
            moduloActual = 'costos';
            if(titulo) titulo.innerText = 'Gestion de Costos';
            if(subtitulo) subtitulo.innerText = 'ANÁLISIS DE GASTOS DE MANTENIMIENTO';
            renderizarControlCostos();
            break;
            
        case 'planificacion':
            moduloActual = 'planificacion';
            if(titulo) titulo.innerText = 'Planificación';
            if(subtitulo) subtitulo.innerText = 'GESTIÓN DE PLANIFICACIONES DE MANTENIMIENTO';
            renderizarMenuPlanificacion();
            break;

        case 'formatos':
            moduloActual = 'formatos';
            if(titulo) titulo.innerText = 'Formatos';
            if(subtitulo) subtitulo.innerText = 'GESTIÓN DE FORMATOS Y CHECKLISTS';
            renderizarCronogramaFormatos();
            break;
            
        case 'correctivos':
            moduloActual = 'correctivos';
            if(titulo) titulo.innerText = 'Proyectos Correctivos';
            if(subtitulo) subtitulo.innerText = 'SEGUIMIENTO DE REPARACIONES MAYORES';
            contenedor.innerHTML = '<div class="dashboard-wrapper"><div class="chart-box" style="text-align: center; padding: 60px;"><h3 style="color: #64748b;">Módulo en desarrollo</h3><p style="color: #94a3b8; margin-top: 10px;">Próximamente disponible</p></div></div>';
            break;
            
        default:
            moduloActual = 'dashboard';
            if(titulo) titulo.innerText = 'Dashboard';
            if(subtitulo) subtitulo.innerText = 'CORE DASHBOARD | PLANTA ALCOHOLES DEL CARIBE';
            renderizarDashboard();
    }
}

// ============================================
// RENDERIZAR ÁREAS CON FILTRO
// ============================================


const buscador = document.getElementById('buscador');
if (buscador) {
    let timeoutBusquedaLocal = null;  // Variable local para este scope
    
    // Buscar inmediato al presionar Enter
    buscador.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        manejarBusqueda(e.target.value);
    }
});
}
    
    // Actualizar título del header
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    if(titulo) titulo.innerText = 'Dashboard';
    if(subtitulo) subtitulo.innerText = 'PLANIFICACIÓN DE INSPECCIONES | ' + new Date().toLocaleDateString('es-ES');
    
    // Renderizar dashboard inicial
    if (typeof renderizarDashboard === 'function') {
        renderizarDashboard();
    } else {
        console.error('❌ Error: renderizarDashboard no está definida');
    }
    
    console.log('✅ Aplicación inicializada correctamente');

let timeoutBusqueda = null;

function manejarBusqueda(termino) {
    if (!termino || termino.trim() === '') {
        if (areaActual) {
            renderizarEquiposPorArea(areaActual);
        } else {
            renderizarDashboard();
        }
        return;
    }

    ejecutarBusqueda(termino.trim());
}

function ejecutarBusqueda(termino) {
    termino = String(termino).toLowerCase();

    const areasEncontradas = Object.values(areasPlanta).filter(area =>
        String(area.nombre || '').toLowerCase().includes(termino) ||
        String(area.codigo || '').toLowerCase().includes(termino)
    );

    const equiposEncontrados = equipos.filter(eq =>
        String(eq.codigo || '').toLowerCase().includes(termino) ||
        String(eq.nombre || '').toLowerCase().includes(termino) ||
        String(eq.area || '').toLowerCase().includes(termino) ||
        String(eq.tipoNombre || '').toLowerCase().includes(termino) ||
        String(eq.marca || '').toLowerCase().includes(termino)
    );

    renderizarResultadosBusquedaGlobal(areasEncontradas, equiposEncontrados, termino);
}

function renderizarResultadosBusquedaGlobal(areasEncontradas, equiposEncontrados, termino) {
    const contenedor = document.getElementById('contenedor-principal');

    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <div class="chart-box" style="margin-bottom: 24px;">
                <h3 style="margin-bottom: 10px;">Resultados para: "${termino}"</h3>
                <p style="color: #64748b;">
                    ${areasEncontradas.length} áreas encontradas • ${equiposEncontrados.length} equipos encontrados
                </p>
            </div>

            ${areasEncontradas.length > 0 ? `
                <div class="table-box" style="margin-bottom: 24px;">
                    <div class="table-header">
                        <span class="table-title">Áreas</span>
                    </div>
                    <div style="padding: 16px; display: flex; flex-wrap: wrap; gap: 12px;">
                        ${areasEncontradas.map(area => `
                            <button onclick="entrarEnArea('${area.codigo}')"
                                style="background: white; border: 1px solid #d1d5db; border-radius: 8px; padding: 12px 16px; cursor: pointer;">
                                ${area.icono || '📍'} ${area.nombre}
                            </button>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            ${equiposEncontrados.length > 0 ? `
                <div class="table-box">
                    <div class="table-header">
                        <span class="table-title">Equipos</span>
                    </div>
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Código</th>
                                <th>Nombre</th>
                                <th>Área</th>
                                <th>Tipo</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${equiposEncontrados.map(eq => `
                                <tr onclick="verDetalle(${eq.id})" style="cursor:pointer;">
                                    <td>${eq.codigo || ''}</td>
                                    <td>${eq.nombre || ''}</td>
                                    <td>${eq.area || ''}</td>
                                    <td>${eq.tipoNombre || ''}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            ` : ''}

            ${areasEncontradas.length === 0 && equiposEncontrados.length === 0 ? `
                <div class="chart-box" style="text-align:center; padding:60px;">
                    <h3 style="color:#64748b;">No se encontraron resultados</h3>
                </div>
            ` : ''}
        </div>
    `;
}



    function guardarCambiosEquipo() {
    console.warn('guardarCambiosEquipo no implementado');
    alert('Función en desarrollo');
}

function nuevaActividad() {
    verModuloRegistro();
}

function eliminarConsumible(boton) {
    if (boton && boton.parentElement) {
        boton.parentElement.remove();
    }
}

function calcularTotalProyecto() {
    console.log('calcularTotalProyecto - usar calcularTotalFila');
}

function abrirModal() {
    const modal = document.getElementById('miModal');
    if (modal) modal.style.display = 'block';
}

/// ============================================
// EXPONER FUNCIONES GLOBALMENTE (ÚNICO BLOQUE)
// ============================================

// Navegación y vistas principales
window.renderizarDashboard = renderizarDashboard;
window.cambiarModulo = cambiarModulo;
//window.inicializarApp = inicializarApp;

// Áreas y equipos


window.manejarBusqueda = manejarBusqueda;
//window.filtrarEquipos = filtrarEquipos;

// Detalles de equipos (IMPORTANTE)

// Personal

// Registro diario
window.verModuloRegistro = verModuloRegistro;
window.guardarActividad = guardarActividad;
window.generarPDFDiario = generarPDFDiario;
window.verModuloRegistroDiarioGlobal = verModuloRegistroDiarioGlobal;
window.renderizarRegistroDiario = renderizarRegistroDiario;
window.guardarRegistroDiario = guardarRegistroDiario;
window.nuevaActividad = nuevaActividad;

// Vista supervisor
window.renderizarVistaSupervisor = verModuloRegistroDiarioGlobal;
window.filtrarActividades = filtrarActividades;
window.exportarActividadesPDF = exportarActividadesPDF;
window.exportarActividadesExcel = exportarActividadesExcel;
window.eliminarActividad = eliminarActividad;

// Control de costos y solicitudes
window.renderizarControlCostos = renderizarControlCostos;
window.renderizarSolicitudesCompra = renderizarSolicitudesCompra;
window.nuevaSolicitudCompra = nuevaSolicitudCompra;
window.guardarSolicitudCompra = guardarSolicitudCompra;
window.agregarItemSolicitud = agregarItemSolicitud;
window.verDetalleSolicitud = verDetalleSolicitud;
window.cambiarEstadoSolicitud = cambiarEstadoSolicitud;
window.eliminarSolicitud = eliminarSolicitud;
window.imprimirSolicitudPDF = imprimirSolicitudPDF;
window.mostrarFormularioSolicitud = nuevaSolicitudCompra;
window.cerrarModalSolicitud = cerrarFicha;
window.guardarSolicitud = guardarSolicitudCompra;
window.verDetalleSolicitudCompra = verDetalleSolicitud;
window.exportarSolicitudesPDF = imprimirSolicitudPDF;

// Proyectos
window.renderizarProyectos = renderizarProyectos;
window.nuevoProyecto = nuevoProyecto;
window.guardarProyecto = guardarProyecto;
window.agregarMaterialProyecto = agregarMaterialProyecto;
window.calcularTotalFila = calcularTotalFila;
window.verDetalleProyecto = verDetalleProyecto;
window.exportarProyectosPDF = imprimirProyectoPDF;
window.editarProyecto = editarProyecto;
window.eliminarProyecto = eliminarProyecto;
window.agregarMaterial = agregarMaterialProyecto;
window.agregarConsumible = function() { return agregarMaterialProyecto('consumibles'); };
window.eliminarConsumible = eliminarConsumible;
window.calcularTotalProyecto = calcularTotalProyecto;
window.cargarProyectoEnFormulario = cargarProyectoEnFormulario;
window.resetModoEdicionProyecto = resetModoEdicionProyecto;
window.esperarFormularioProyecto = esperarFormularioProyecto;



// Preventivos y hallazgos
window.renderizarAreasPreventivo = renderizarAreasPreventivo;
window.renderizarHallazgosArea = renderizarHallazgosArea;
window.nuevoHallazgo = nuevoHallazgo;
window.guardarHallazgo = guardarHallazgo;
window.verDetalleHallazgo = verDetalleHallazgo;
window.imprimirHallazgoPDF = imprimirHallazgoPDF;
window.completarHallazgo = completarHallazgo;
window.reabrirHallazgo = reabrirHallazgo;
window.eliminarHallazgo = eliminarHallazgo;
window.renderizarPreventivos = renderizarAreasPreventivo;
window.verDetallePreventivo = verDetalleHallazgo;
window.editarPreventivo = editarProyecto;
window.eliminarPreventivo = eliminarProyecto;
window.exportarPreventivosPDF = imprimirHallazgoPDF;

// Planificación
window.renderizarMenuPlanificacion = renderizarMenuPlanificacion;
window.nuevaInspeccionProgramada = nuevaInspeccionProgramada;
window.renderizarPlanificacionCotidiana = renderizarPlanificacionCotidiana;
window.nuevaTareaCotidiana = nuevaTareaCotidiana;
window.renderizarPlanificacionInspecciones = renderizarPlanificacionInspecciones;
window.cambiarMesInspeccion = cambiarMesInspeccion;
window.registrarInspeccion = registrarInspeccion;
window.guardarRegistroInspeccion = guardarRegistroInspeccion;
window.guardarObservacion = guardarObservacion;
window.exportarCronogramaPDF = exportarCronogramaPDF;
window.renderizarCronogramaFormatos = renderizarCronogramaFormatos;

//window.nuevoFormato = nuevoFormato;
window.obtenerContadorFormatos = obtenerContadorFormatos;
window.renderizarPlanificacion = renderizarMenuPlanificacion;

// Utilidades
window.exportarDatosCompletos = exportarDatosCompletos;
window.exportarDatos = exportarDatosCompletos;
window.buscarEnTabla = manejarBusqueda;
window.abrirModal = abrirModal;
window.cerrarModal = cerrarFicha;


console.log('✅ GMAO: Funciones expuestas globalmente');

// ============================================
// ALIASES (DESPUÉS de exponer funciones)
// ============================================

const cerrarModal = cerrarFicha;  // ← AHORA sí existe cerrarFicha
const renderizarVistaSupervisor = verModuloRegistroDiarioGlobal;
const mostrarFormularioSolicitud = nuevaSolicitudCompra;
const cerrarModalSolicitud = cerrarFicha;
const guardarSolicitud = guardarSolicitudCompra;
const verDetalleSolicitudCompra = verDetalleSolicitud;

// ============================================
// INICIALIZACIÓN DE LA APLICACIÓN
// ============================================

document.addEventListener('datosListos', (e) => {
    console.log('✅ script.js recibió datos listos');
    
    // SINCRONIZAR: Asignar window.* a variables locales
    // Usar let para que las funciones usen estas variables
    if (window.equipos && window.equipos.length > 0) {
        // Sobrescribir la variable global equipos (si existe) o crearla
        equipos = window.equipos;
        console.log('✅ Equipos sincronizados:', equipos.length);
    } else {
        console.warn('⚠️ window.equipos vacío o no definido');
        equipos = [];
    }
    
    if (window.areasPlanta && Object.keys(window.areasPlanta).length > 0) {
        areasPlanta = window.areasPlanta;
        console.log('✅ areasPlanta sincronizado:', Object.keys(areasPlanta).length);
    } else {
        areasPlanta = {};
    }
    
    if (window.personal && window.personal.length > 0) {
        personal = window.personal;
    } else {
        personal = [];
    }
    
    // Ahora exponer las variables locales al window para debugging
    window.equipos = equipos;
    window.areasPlanta = areasPlanta;
    window.personal = personal;
    window.tiposDeEquipo = tiposDeEquipo;
    window.registroActividades = registroActividades;
    window.solicitudesCompra = solicitudesCompra;
    window.proyectos = proyectos;
    window.preventivos = preventivos;
    
    console.log('✅ GMAO: Datos listos -', equipos.length, 'equipos,', Object.keys(areasPlanta).length, 'áreas');
    
    // AHORA sí inicializar la app
    inicializarApp();
});
