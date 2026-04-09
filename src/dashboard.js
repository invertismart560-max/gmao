// ============================================
// DASHBOARD.JS - GMAO Alcoholes del Caribe
// ============================================

const CONFIG = {
    MAX_INTENTOS: 20,
    INTERVALO_VERIFICACION: 500,
    MESES: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 
            'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
    DIAS_SEMANA: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
};

const MAPA_DIAS = { 
    'D': 'Dom', 'L': 'Lun', 'M': 'Mar', 'X': 'Mié', 
    'J': 'Jue', 'V': 'Vie', 'S': 'Sáb' 
};

function getIconoTipo(tipo) {
    const iconos = {
        'torre': '🗼', 'sistema': '⚙️', 'caldera': '♨️', 'bomba': '💧',
        'planta': '🏭', 'area': '📍', 'electrico': '⚡', 'compresor': '💨',
        'admin': '🏢', 'destileria': '🍷', 'laboratorio': '🔬', 'ptb': '📦',
        'pozo': '🕳️', 'tanque': '🛢️', 'highlight': '⚠️', 'default': '📋'
    };
    return iconos[tipo] || '📋';
}

function getColorFondo(color) {
    const colores = {
        'default': 'rgba(59, 130, 246, 0.1)', 'highlight': 'rgba(245, 158, 11, 0.1)',
        'electric': 'rgba(99, 102, 241, 0.1)', 'destileria': 'rgba(16, 185, 129, 0.1)',
        'laboratorio': 'rgba(16, 185, 129, 0.1)', 'pozo': 'rgba(6, 182, 212, 0.1)',
        'tanque': 'rgba(6, 182, 212, 0.1)'
    };
    return colores[color] || 'rgba(59, 130, 246, 0.1)';
}

function getColorBorde(color) {
    const colores = {
        'default': '#3b82f6', 'highlight': '#f59e0b', 'electric': '#6366f1',
        'destileria': '#10b981', 'laboratorio': '#10b981', 'pozo': '#06b6d4', 'tanque': '#06b6d4'
    };
    return colores[color] || '#3b82f6';
}

function obtenerDiaSemana(datosMes, dia) {
    const letra = datosMes.diasSemana[dia - 1];
    return MAPA_DIAS[letra] || '';
}

// ✅ FUNCIÓN MODIFICADA: Generar KPIs de Órdenes de Trabajo con click handlers
function generarKPIsOrdenes(stats) {
    return `
        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 30px;">
            <!-- KPI: Total OTs - CLICKEABLE -->
            <div id="kpi-card-total" onclick="mostrarDetalleOrdenes('TODAS')" 
                 style="background: linear-gradient(135deg, #1e293b 0%, #334155 100%); border-radius: 16px; padding: 24px; border: 1px solid rgba(59, 130, 246, 0.3); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;"
                 onmouseover="this.style.transform='scale(1.02)'; this.style.boxShadow='0 10px 40px rgba(59, 130, 246, 0.3)'" 
                 onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <p style="color: #94a3b8; margin: 0; font-size: 14px; text-transform: uppercase;">Total OTs</p>
                        <h3 id="kpi-ot-total" style="color: white; margin: 8px 0 0 0; font-size: 36px;">${stats.total}</h3>
                    </div>
                    <div style="background: #3b82f6; padding: 12px; border-radius: 12px; font-size: 24px;">🔧</div>
                </div>
            </div>
            
            <!-- KPI: Pendientes - CLICKEABLE -->
            <div id="kpi-card-pendientes" onclick="mostrarDetalleOrdenes('PENDIENTE')" 
                 style="background: linear-gradient(135deg, #7c2d12 0%, #9a3412 100%); border-radius: 16px; padding: 24px; border: 1px solid rgba(245, 158, 11, 0.3); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;"
                 onmouseover="this.style.transform='scale(1.02)'; this.style.boxShadow='0 10px 40px rgba(245, 158, 11, 0.3)'" 
                 onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <p style="color: #fdba74; margin: 0; font-size: 14px; text-transform: uppercase;">Pendientes</p>
                        <h3 id="kpi-ot-pendientes" style="color: white; margin: 8px 0 0 0; font-size: 36px;">${stats.pendientes}</h3>
                    </div>
                    <div style="background: #f59e0b; padding: 12px; border-radius: 12px; font-size: 24px;">⏰</div>
                </div>
            </div>
            
            <!-- KPI: Completadas - CLICKEABLE -->
            <div id="kpi-card-completadas" onclick="mostrarDetalleOrdenes('COMPLETADA')" 
                 style="background: linear-gradient(135deg, #064e3b 0%, #065f46 100%); border-radius: 16px; padding: 24px; border: 1px solid rgba(16, 185, 129, 0.3); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;"
                 onmouseover="this.style.transform='scale(1.02)'; this.style.boxShadow='0 10px 40px rgba(16, 185, 129, 0.3)'" 
                 onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='none'">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <p style="color: #6ee7b7; margin: 0; font-size: 14px; text-transform: uppercase;">Completadas</p>
                        <h3 id="kpi-ot-completadas" style="color: white; margin: 8px 0 0 0; font-size: 36px;">${stats.completadas}</h3>
                    </div>
                    <div style="background: #10b981; padding: 12px; border-radius: 12px; font-size: 24px;">✅</div>
                </div>
            </div>
            
            <!-- KPI: Eficiencia - SOLO INFORMATIVO (NO CLICKEABLE) -->
            <div id="kpi-card-eficiencia" 
                 style="background: linear-gradient(135deg, #312e81 0%, #4338ca 100%); border-radius: 16px; padding: 24px; border: 1px solid rgba(99, 102, 241, 0.3);">
                <div style="display: flex; justify-content: space-between; align-items: start;">
                    <div>
                        <p style="color: #a5b4fc; margin: 0; font-size: 14px; text-transform: uppercase;">Eficiencia</p>
                        <h3 id="kpi-ot-eficiencia" style="color: white; margin: 8px 0 0 0; font-size: 36px;">${stats.eficiencia}%</h3>
                    </div>
                    <div style="background: #6366f1; padding: 12px; border-radius: 12px; font-size: 24px;">📈</div>
                </div>
            </div>
        </div>
    `;
}

function generarCalendarioMini(datosMes, diaHoy, mesActual) {
    window._datosMesActual = datosMes;
    let html = '<div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px;">';
    CONFIG.DIAS_SEMANA.forEach(dia => {
        html += `<div style="text-align: center; padding: 10px; color: #64748b; font-size: 12px; font-weight: 600; text-transform: uppercase;">${dia}</div>`;
    });
    
    for (let dia = 1; dia <= datosMes.diasMes; dia++) {
        const letraDia = datosMes.diasSemana[dia - 1] || '';
        const esHoy = dia === diaHoy;
        const esFinDeSemana = letraDia === 'S' || letraDia === 'D';
        const inspeccionesDia = [];
        datosMes.areas.forEach((area, idx) => {
            if (area.diasInspeccion.includes(dia)) inspeccionesDia.push({...area, areaIndex: idx});
        });
        
        let bgColor = 'transparent', borderColor = '#334155', textColor = '#cbd5e1';
        if (esHoy) { bgColor = '#3b82f6'; borderColor = '#3b82f6'; textColor = 'white'; }
        else if (inspeccionesDia.length > 0) { bgColor = '#22c55e'; borderColor = '#22c55e'; textColor = 'white'; }
        else if (esFinDeSemana) { bgColor = '#1e293b'; borderColor = '#475569'; textColor = '#64748b'; }
        
        const tooltip = inspeccionesDia.map(i => i.nombre).join(', ');
        html += `
            <div style="aspect-ratio: 1; display: flex; align-items: center; justify-content: center; background: ${bgColor}; border: 2px solid ${borderColor}; border-radius: 8px; cursor: ${inspeccionesDia.length > 0 ? 'pointer' : 'default'}; transition: transform 0.2s; font-weight: ${esHoy ? 'bold' : 'normal'}; color: ${textColor}; font-size: 14px; position: relative;"
                 ${inspeccionesDia.length > 0 ? `onclick="verInspeccionesDia(${dia})"` : ''} ${tooltip ? `title="${tooltip}"` : ''}
                 onmouseover="${inspeccionesDia.length > 0 ? 'this.style.transform=\'scale(1.1)\'' : ''}" onmouseout="${inspeccionesDia.length > 0 ? 'this.style.transform=\'scale(1)\'' : ''}">
                ${dia}
                ${inspeccionesDia.length > 1 ? `<span style="position: absolute; top: 2px; right: 2px; background: #ef4444; color: white; font-size: 9px; width: 16px; height: 16px; border-radius: 50%; display: flex; align-items: center; justify-content: center;">${inspeccionesDia.length}</span>` : ''}
            </div>
        `;
    }
    return html + '</div>';
}

function verInspeccionesDia(dia) {
const contenedor = document.getElementById('contenedor-principal');

const datosMes = window._datosMesActual;

let inspeccionesDia = [];

if (datosMes && datosMes.areas) {
datosMes.areas.forEach((area) => {
if (area.diasInspeccion.includes(dia)) {
inspeccionesDia.push(area);
}
});
}

let html = `
<div class="dashboard-wrapper">
<div style="max-width: 900px; margin: 0 auto;">

<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
<button onclick="renderizarDashboard()"
style="background:#64748b; color:white; border:none; padding:10px 20px; border-radius:8px; cursor:pointer;">
← Volver
</button>

<h2 style="color:white; margin:0;">
Inspecciones del día ${dia}
</h2>
</div>

<div class="chart-box">
`;

if (inspeccionesDia.length === 0) {
html += `
<div style="text-align:center; padding:40px;">
<h3 style="color:#64748b;">No hay inspecciones programadas</h3>
</div>
`;
} else {
html += `<div style="display:flex; flex-direction:column; gap:12px;">`;

inspeccionesDia.forEach((ins) => {
html += `
<div style="border:1px solid #e5e7eb; border-radius:8px; padding:16px; background:white;">
<h3 style="color:#1f2937;">${ins.nombre}</h3>
</div>
`;
});

html += `</div>`;
}

html += `
</div>
</div>
</div>
`;

contenedor.innerHTML = html;
}



function generarProximasInspecciones(proximasInspecciones, datosMes, mesActual) {
    const proximas5 = proximasInspecciones.slice(0, 5);
    let html = `<div style="background: #1e293b; border-radius: 16px; padding: 24px; border: 1px solid #334155;">
        <h3 style="color: white; margin: 0 0 20px 0; font-size: 18px;">🔜 Próximas Inspecciones</h3>`;
    
    if (proximas5.length === 0) {
        html += `<div style="text-align: center; padding: 40px 20px; color: #64748b;"><span style="font-size: 48px;">🎉</span><p style="margin-top: 15px;">No hay más inspecciones este mes</p></div>`;
    } else {
        html += '<div style="display: flex; flex-direction: column; gap: 12px;">';
        proximas5.forEach(ins => {
            html += `
                <div onclick="irAInspeccion('${mesActual}', ${ins.areaIndex}, ${ins.dia})" style="background: ${getColorFondo(ins.color)}; border-left: 4px solid ${getColorBorde(ins.color)}; border-radius: 8px; padding: 16px; cursor: pointer;">
                    <div style="display: flex; justify-content: space-between;">
                        <div><p style="color: #94a3b8; margin: 0; font-size: 12px;">${obtenerDiaSemana(datosMes, ins.dia)} ${ins.dia}</p>
                        <h4 style="color: white; margin: 4px 0 0 0; font-size: 14px;">${ins.area}</h4></div>
                        <span style="font-size: 20px;">${getIconoTipo(ins.tipo)}</span>
                    </div>
                </div>
            `;
        });
        html += '</div>';
    }
    return html + `<button onclick="renderizarPlanificacionInspecciones()" style="width: 100%; margin-top: 20px; background: transparent; color: #3b82f6; border: 2px solid #3b82f6; padding: 12px; border-radius: 8px; cursor: pointer; font-weight: 600;">Ver Todas las Inspecciones</button></div>`;
}

// ✅ FUNCIÓN AUXILIAR: Obtener estadísticas de órdenes
function getEstadisticasOrdenes() {
    // Si OrdenesTrabajo está disponible y tiene datos, usarlos
    if (typeof OrdenesTrabajo !== 'undefined' && OrdenesTrabajo.datos && OrdenesTrabajo.datos.resumen) {
        return {
            total: OrdenesTrabajo.datos.resumen.total_ordenes || 0,
            pendientes: OrdenesTrabajo.datos.resumen.pendientes || 0,
            completadas: OrdenesTrabajo.datos.resumen.completadas || 0,
            eficiencia: OrdenesTrabajo.datos.resumen.porcentaje_completado || 0
        };
    }
    // Valores por defecto si aún no hay datos
    return { total: 0, pendientes: 0, completadas: 0, eficiencia: 0 };
}

function renderizarDashboard() {
    const contenedor = document.getElementById('contenedor-principal');
    if (!contenedor) { console.error('❌ renderizarDashboard: No existe contenedor-principal'); return; }
    if (!window.planificacionInspecciones2026) {
        console.error('❌ renderizarDashboard: planificacionInspecciones2026 no está definido');
        mostrarErrorCarga(contenedor, 'Error: Datos de planificación no disponibles. Recargando...');
        setTimeout(() => { if (window.planificacionInspecciones2026) renderizarDashboard(); }, 1000);
        return;
    }
    
    const hoy = new Date();
    const mesActual = CONFIG.MESES[hoy.getMonth()];
    const datosMes = window.planificacionInspecciones2026[mesActual] || window.planificacionInspecciones2026['enero'];
    
    if (!datosMes) { console.error('❌ renderizarDashboard: No hay datos para el mes:', mesActual); mostrarErrorCarga(contenedor, 'Error: No hay datos de planificación para este mes'); return; }
    if (!datosMes.areas || !Array.isArray(datosMes.areas)) { console.error('❌ renderizarDashboard: datosMes.areas no es válido'); mostrarErrorCarga(contenedor, 'Error: Estructura de datos inválida'); return; }
    
    try {
        const totalAreas = datosMes.areas.length;
        const totalInspecciones = datosMes.areas.reduce((sum, area) => sum + (area.diasInspeccion?.length || 0), 0);
        const registrosGuardados = JSON.parse(localStorage.getItem('registrosInspecciones')) || [];
        const completadas = registrosGuardados.filter(r => r.mes === mesActual && r.estado === 'realizada').length;
        const pendientes = totalInspecciones - completadas;
        
        const diaHoy = hoy.getDate();
        const proximasInspecciones = [];
        datosMes.areas.forEach((area, idx) => {
            if (area.diasInspeccion?.length) {
                area.diasInspeccion.forEach(dia => { if (dia >= diaHoy) proximasInspecciones.push({area: area.nombre || 'Sin nombre', dia, tipo: area.tipo || 'default', color: area.color || 'default', areaIndex: idx}); });
            }
        });
        proximasInspecciones.sort((a, b) => a.dia - b.dia);
        
        // ✅ OBTENER ESTADÍSTICAS DE ÓRDENES
        const statsOrdenes = getEstadisticasOrdenes();
        
        let html = `<div class="dashboard-wrapper" style="padding: 24px;">
            <div style="margin-bottom: 30px;">
                <h2 style="color: white; margin: 0; font-size: 28px;">📅 Planificación ${datosMes.nombre || mesActual}</h2>
                <p style="color: #94a3b8; margin: 8px 0 0 0;">Gestión de inspecciones de mantenimiento preventivo</p>
            </div>
            ${generarKPIsOrdenes(statsOrdenes)}
            <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 24px;">
                <div style="background: #1e293b; border-radius: 16px; padding: 24px; border: 1px solid #334155;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                        <h3 style="color: white; margin: 0; font-size: 18px;">📆 Calendario de Inspecciones</h3>
                        <button onclick="renderizarPlanificacionInspecciones()" style="background: #3b82f6; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer; font-weight: 600;">Ver Planificación Completa →</button>
                    </div>
                    ${generarCalendarioMini(datosMes, diaHoy, mesActual)}
                    <div style="display: flex; gap: 20px; margin-top: 20px;">
                        <div style="display: flex; align-items: center; gap: 8px;"><div style="width: 16px; height: 16px; background: #22c55e; border-radius: 4px;"></div><span style="color: #cbd5e1; font-size: 12px;">Inspección programada</span></div>
                        <div style="display: flex; align-items: center; gap: 8px;"><div style="width: 16px; height: 16px; background: #3b82f6; border-radius: 4px;"></div><span style="color: #cbd5e1; font-size: 12px;">Hoy</span></div>
                    </div>
                </div>
                ${generarProximasInspecciones(proximasInspecciones, datosMes, mesActual)}
            </div>
        </div>`;
        
        contenedor.innerHTML = html;
        
        // Notificar que el dashboard ha sido renderizado
        window.dispatchEvent(new CustomEvent('dashboardRenderizado'));
        console.log('✅ Dashboard renderizado y evento disparado');
        
        // Dar tiempo para que OrdenesTrabajo se renderice
        setTimeout(() => {
            if (typeof OrdenesTrabajo !== 'undefined' && OrdenesTrabajo.cargado && !OrdenesTrabajo.seccionCreada) {
                console.log('🔄 Forzando renderizado de órdenes post-dashboard...');
                OrdenesTrabajo.actualizarDashboard();
            }
            // ✅ ACTUALIZAR KPIs cuando OrdenesTrabajo esté listo
            if (typeof OrdenesTrabajo !== 'undefined' && OrdenesTrabajo.cargado) {
                actualizarKPIsOrdenes();
            }
        }, 100);
        
    } catch (error) {
        console.error('❌ Error en renderizarDashboard:', error);
        mostrarErrorCarga(contenedor, 'Error al renderizar el dashboard: ' + error.message);
    }
}

// ✅ NUEVA FUNCIÓN: Actualizar KPIs de órdenes cuando cambian los datos
function actualizarKPIsOrdenes() {
    const stats = getEstadisticasOrdenes();
    
    const kpiTotal = document.getElementById('kpi-ot-total');
    const kpiPend = document.getElementById('kpi-ot-pendientes');
    const kpiComp = document.getElementById('kpi-ot-completadas');
    const kpiEfic = document.getElementById('kpi-ot-eficiencia');
    
    if (kpiTotal) kpiTotal.textContent = stats.total;
    if (kpiPend) kpiPend.textContent = stats.pendientes;
    if (kpiComp) kpiComp.textContent = stats.completadas;
    if (kpiEfic) kpiEfic.textContent = stats.eficiencia + '%';
}

// ✅ NUEVA FUNCIÓN: Mostrar detalle de órdenes filtradas desde las tarjetas KPI
function mostrarDetalleOrdenes(filtroEstado) {
    // Verificar que OrdenesTrabajo esté disponible y tenga datos
    if (typeof OrdenesTrabajo === 'undefined' || !OrdenesTrabajo.datos || !OrdenesTrabajo.datos.detalle_ordenes) {
        alert('No hay datos de órdenes disponibles. Espere a que cargue el módulo de órdenes de trabajo.');
        return;
    }
    
    const todasLasOrdenes = OrdenesTrabajo.datos.detalle_ordenes;
    let ordenesFiltradas = [];
    let tituloModal = '';
    let colorHeader = '';
    
    // Filtrar según el tipo de tarjeta presionada
    switch(filtroEstado) {
        case 'TODAS':
            ordenesFiltradas = todasLasOrdenes;
            tituloModal = `📋 Todas las Órdenes - ${String(OrdenesTrabajo.mesActual).padStart(2, '0')}/${OrdenesTrabajo.anioActual}`;
            colorHeader = '#3b82f6'; // Azul
            break;
        case 'PENDIENTE':
            ordenesFiltradas = todasLasOrdenes.filter(ot => ot.estado === 'PENDIENTE' || ot.estado === 'ABIERTA' || ot.estado === 'EN PROCESO');
            tituloModal = `⏰ Órdenes Pendientes - ${String(OrdenesTrabajo.mesActual).padStart(2, '0')}/${OrdenesTrabajo.anioActual}`;
            colorHeader = '#f59e0b'; // Naranja
            break;
        case 'COMPLETADA':
            ordenesFiltradas = todasLasOrdenes.filter(ot => ot.estado === 'COMPLETADA' || ot.estado === 'CERRADA');
            tituloModal = `✅ Órdenes Completadas - ${String(OrdenesTrabajo.mesActual).padStart(2, '0')}/${OrdenesTrabajo.anioActual}`;
            colorHeader = '#10b981'; // Verde
            break;
        default:
            ordenesFiltradas = todasLasOrdenes;
            tituloModal = `📋 Órdenes de Trabajo - ${String(OrdenesTrabajo.mesActual).padStart(2, '0')}/${OrdenesTrabajo.anioActual}`;
            colorHeader = '#3b82f6';
    }
    
    // Si no hay órdenes filtradas, mostrar mensaje
    if (ordenesFiltradas.length === 0) {
        alert(`No hay órdenes ${filtroEstado === 'TODAS' ? '' : filtroEstado.toLowerCase()} para mostrar.`);
        return;
    }
    
    // Crear el modal (misma estructura que verDetalleCompleto en ordenes-trabajo.js)
    const modal = document.createElement('div');
    modal.className = 'modal-ordenes-kpi';
    modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 10000; display: flex; justify-content: center; align-items: center; padding: 20px;';
    
    // Generar filas de la tabla
    let filas = ordenesFiltradas.map(ot => `
        <tr style="border-bottom: 1px solid #334155;">
            <td style="padding: 12px; color: #3b82f6; font-weight: bold;">${ot.numot}</td>
            <td style="padding: 12px; color: white;">${ot.fecha}</td>
            <td style="padding: 12px;">
                <span style="padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; ${
                    ot.estado === 'COMPLETADA' || ot.estado === 'CERRADA' 
                    ? 'background: #10b981; color: white;' 
                    : ot.estado === 'PENDIENTE' || ot.estado === 'ABIERTA'
                    ? 'background: #f59e0b; color: white;'
                    : 'background: #3b82f6; color: white;'
                }">${ot.estado}</span>
            </td>
            <td style="padding: 12px; color: white;">${ot.area_nombre}</td>
            <td style="padding: 12px; color: #cbd5e1; max-width: 300px;">${ot.descripcion}</td>
            <td style="padding: 12px;">
                <span style="padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; ${
                    ot.prioridad === 'CRITICA' || ot.prioridad === 'URGENTE' 
                    ? 'background: #ef4444; color: white;' 
                    : ot.prioridad === 'ALTA'
                    ? 'background: #f59e0b; color: white;'
                    : 'background: #3b82f6; color: white;'
                }">${ot.prioridad}</span>
            </td>
        </tr>
    `).join('');
    
    // HTML del modal
    modal.innerHTML = `
        <div style="background: #1e293b; border-radius: 16px; width: 90%; max-height: 80vh; overflow: hidden; border: 1px solid #334155;">
            <div style="padding: 24px; border-bottom: 1px solid #334155; display: flex; justify-content: space-between; align-items: center; background: ${colorHeader};">
                <h2 style="color: white; margin: 0; font-size: 20px;">${tituloModal}</h2>
                <button onclick="this.closest('.modal-ordenes-kpi').remove()" 
                    style="background: rgba(255,255,255,0.2); color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: bold;">
                    ✕ Cerrar
                </button>
            </div>
            <div style="overflow-y: auto; max-height: 60vh; padding: 0;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead style="background: #0f172a; position: sticky; top: 0;">
                        <tr>
                            <th style="padding: 12px; text-align: left; color: #94a3b8; font-size: 12px;">OT #</th>
                            <th style="padding: 12px; text-align: left; color: #94a3b8; font-size: 12px;">Fecha</th>
                            <th style="padding: 12px; text-align: left; color: #94a3b8; font-size: 12px;">Estado</th>
                            <th style="padding: 12px; text-align: left; color: #94a3b8; font-size: 12px;">Área</th>
                            <th style="padding: 12px; text-align: left; color: #94a3b8; font-size: 12px;">Descripción</th>
                            <th style="padding: 12px; text-align: left; color: #94a3b8; font-size: 12px;">Prioridad</th>
                        </tr>
                    </thead>
                    <tbody>${filas}</tbody>
                </table>
            </div>
            <div style="padding: 16px 24px; border-top: 1px solid #334155; display: flex; justify-content: space-between; color: #94a3b8; font-size: 14px;">
                <span>Mostrando ${ordenesFiltradas.length} de ${todasLasOrdenes.length} órdenes</span>
                <span>Filtro: ${filtroEstado === 'TODAS' ? 'Todas' : filtroEstado}</span>
            </div>
        </div>
    `;
    
    // Cerrar al hacer click fuera del modal
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    document.body.appendChild(modal);
}

function mostrarErrorCarga(contenedor, mensaje) {
    if (!contenedor) return;
    contenedor.innerHTML = `<div style="padding: 60px; text-align: center; color: white;"><span style="font-size: 64px;">⚠️</span><h3 style="margin-top: 20px; color: #ef4444;">${mensaje}</h3><p style="color: #94a3b8; margin-top: 10px;">Intenta recargar la página o contacta al administrador</p><button onclick="location.reload()" style="margin-top: 20px; background: #3b82f6; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">🔄 Recargar Página</button><button onclick="renderizarDashboard()" style="margin-top: 20px; margin-left: 10px; background: #10b981; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">🔄 Reintentar</button></div>`;
}

function irAInspeccion(mes, areaIndex, dia) {
    localStorage.setItem('mesInspeccionSeleccionado', mes);
    if (typeof renderizarPlanificacionInspecciones === 'function') {
        renderizarPlanificacionInspecciones();
        setTimeout(() => { if (typeof registrarInspeccion === 'function') registrarInspeccion(mes, areaIndex, dia); }, 500);
    }
}

function inicializarDashboard() {
    console.log('🔄 Dashboard: Iniciando verificación de datos...');
    if (window.planificacionInspecciones2026 && window.datosSistema) {
        console.log('✅ Dashboard: Datos ya disponibles, renderizando inmediatamente...');
        renderizarDashboard();
        return;
    }
    
    const handlerDatosListos = () => { console.log('✅ Dashboard: Evento datosListos recibido'); renderizarDashboard(); window.removeEventListener('datosListos', handlerDatosListos); };
    window.addEventListener('datosListos', handlerDatosListos);
    
    let intentos = 0;
    const intervalo = setInterval(() => {
        intentos++;
        if (window.planificacionInspecciones2026 && window.datosSistema) {
            clearInterval(intervalo);
            window.removeEventListener('datosListos', handlerDatosListos);
            renderizarDashboard();
        } else if (intentos >= CONFIG.MAX_INTENTOS) {
            clearInterval(intervalo);
            window.removeEventListener('datosListos', handlerDatosListos);
            const contenedor = document.getElementById('contenedor-principal');
            if (contenedor) mostrarErrorCarga(contenedor, 'No se pudieron cargar los datos del sistema después de 10 segundos.');
        }
    }, CONFIG.INTERVALO_VERIFICACION);
}

// Exponer funciones globales
window.actualizarKPIsOrdenes = actualizarKPIsOrdenes;
window.mostrarDetalleOrdenes = mostrarDetalleOrdenes; // ✅ NUEVA FUNCIÓN EXPUESTA

window.renderizarDashboard = renderizarDashboard;
window.mostrarErrorCarga = mostrarErrorCarga;
window.generarCalendarioMini = generarCalendarioMini;
window.generarProximasInspecciones = generarProximasInspecciones;
window.obtenerDiaSemana = obtenerDiaSemana;
window.getIconoTipo = getIconoTipo;
window.getColorFondo = getColorFondo;
window.getColorBorde = getColorBorde;
window.irAInspeccion = irAInspeccion;

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicializarDashboard);
else inicializarDashboard();

console.log('✅ Módulo de Dashboard cargado (con KPIs de Órdenes de Trabajo clickeables)');