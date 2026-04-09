// ============================================
// FASE 1 - CONFIGURACIÓN BASE DEL GMAO
// ============================================

// 1) MÓDULOS DEL SISTEMA
const MODULOS_GMAO = {
    dashboard: { nombre: "Dashboard" },
    planificacion: { nombre: "Planificación" },
    registroDiario: { nombre: "Registro Diario" },
    gestionCostos: { nombre: "Gestión de Costos" },
    personal: { nombre: "Personal" },
    equipos: { nombre: "Equipos" },
    formatos: { nombre: "Formatos" },
    actividadesDiarias: { nombre: "Actividades Diarias" },
    ordenesTrabajo: { nombre: "Órdenes de Trabajo" }
};

// 2) ROLES DEL SISTEMA
const ROLES_GMAO = {
    solicitante: {
        nombre: "Solicitante",
        descripcion: "Personal general de la empresa. Solo crea órdenes de trabajo."
    },
    tecnico: {
        nombre: "Técnico",
        descripcion: "Ejecuta trabajos, registra HH, materiales y cierre."
    },
    supervisor: {
        nombre: "Supervisor",
        descripcion: "Gestiona, asigna, revisa y cierra órdenes. Acceso operativo amplio."
    },
    gerencia: {
        nombre: "Gerencia",
        descripcion: "Acceso a consulta global, indicadores, costos y reportes."
    },
    admin: {
        nombre: "Administrador",
        descripcion: "Acceso total al sistema."
    }
};

// 3) PERMISOS POR ROL
const PERMISOS_GMAO = {
    solicitante: {
        modulosVisibles: ["ordenesTrabajo"],
        acciones: {
            ordenesTrabajo: [
                "crear",
                "ver_propias"
            ]
        }
    },

    tecnico: {
        modulosVisibles: [
            "ordenesTrabajo",
            "equipos",
            "registroDiario",
            "actividadesDiarias"
        ],
        acciones: {
            ordenesTrabajo: [
                "ver_asignadas",
                "ejecutar",
                "cerrar",
                "registrar_hh",
                "registrar_materiales"
            ],
            equipos: ["ver"],
            registroDiario: ["crear", "ver"],
            actividadesDiarias: ["crear", "ver"]
        }
    },

    supervisor: {
        modulosVisibles: [
            "dashboard",
            "planificacion",
            "registroDiario",
            "gestionCostos",
            "personal",
            "equipos",
            "formatos",
            "actividadesDiarias",
            "ordenesTrabajo"
        ],
        acciones: {
            dashboard: ["ver"],
            planificacion: ["ver", "editar"],
            registroDiario: ["crear", "ver", "editar"],
            gestionCostos: ["ver"],
            personal: ["ver"],
            equipos: ["ver", "editar"],
            formatos: ["ver", "editar"],
            actividadesDiarias: ["crear", "ver", "editar"],
            ordenesTrabajo: [
                "crear",
                "ver_todas",
                "asignar",
                "reasignar",
                "cambiar_estado",
                "cerrar",
                "aprobar"
            ]
        }
    },

    gerencia: {
        modulosVisibles: [
            "dashboard",
            "planificacion",
            "gestionCostos",
            "personal",
            "equipos",
            "formatos",
            "ordenesTrabajo"
        ],
        acciones: {
            dashboard: ["ver"],
            planificacion: ["ver"],
            gestionCostos: ["ver"],
            personal: ["ver"],
            equipos: ["ver"],
            formatos: ["ver"],
            ordenesTrabajo: ["ver_todas", "ver_reportes"]
        }
    },

    admin: {
        modulosVisibles: Object.keys(MODULOS_GMAO),
        acciones: {
            dashboard: ["ver"],
            planificacion: ["ver", "editar"],
            registroDiario: ["crear", "ver", "editar", "eliminar"],
            gestionCostos: ["ver", "editar"],
            personal: ["ver", "crear", "editar", "eliminar"],
            equipos: ["ver", "crear", "editar", "eliminar"],
            formatos: ["ver", "crear", "editar", "eliminar"],
            actividadesDiarias: ["crear", "ver", "editar", "eliminar"],
            ordenesTrabajo: [
                "crear",
                "ver_todas",
                "ver_propias",
                "asignar",
                "reasignar",
                "cambiar_estado",
                "cerrar",
                "aprobar",
                "eliminar",
                "ver_reportes"
            ]
        }
    }
};

// 4) ESTADOS OFICIALES DE LAS ÓRDENES
const ESTADOS_OT = [
    "Nueva",
    "Asignada",
    "En Proceso",
    "Completada",
    "Cerrada",
    "No Ejecutada"
];

// 5) ESPECIALIDADES / ÁREAS DE ATENCIÓN
const ESPECIALIDADES_OT = [
    "Mecánica",
    "Electricidad",
    "Soldadura",
    "Instrumentación",
    "Servicios Generales",
    "Refrigeración",
    "Civil",
    "Otra"
];

// 6) PRIORIDADES
const PRIORIDADES_OT = [
    "Baja",
    "Media",
    "Alta",
    "Crítica"
];

// 7) FLUJO OFICIAL DE UNA OT
const FLUJO_OT = {
    creacion: {
        actor: "solicitante",
        descripcion: "El usuario crea la orden con datos básicos."
    },
    asignacion: {
        actor: "supervisor",
        descripcion: "Supervisor revisa, asigna técnico y especialidad."
    },
    ejecucion: {
        actor: "tecnico",
        descripcion: "El técnico ejecuta el trabajo y registra HH/materiales si aplica."
    },
    cierre: {
        actor: "tecnico/supervisor",
        descripcion: "Se documenta qué se hizo y se cierra la OT."
    },
    consulta: {
        actor: "supervisor/gerencia/admin",
        descripcion: "Se consulta historial, indicadores y reportes."
    }
};

// 8) FUNCIONES AUXILIARES
function obtenerPermisosRol(rol) {
    return PERMISOS_GMAO[rol] || null;
}

function puedeVerModulo(rol, modulo) {
    const permisos = obtenerPermisosRol(rol);
    if (!permisos) return false;
    return permisos.modulosVisibles.includes(modulo);
}

function puedeEjecutarAccion(rol, modulo, accion) {
    const permisos = obtenerPermisosRol(rol);
    if (!permisos || !permisos.acciones[modulo]) return false;
    return permisos.acciones[modulo].includes(accion);
}