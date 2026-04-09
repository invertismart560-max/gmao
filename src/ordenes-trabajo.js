// ============================================
// ORDENES-TRABAJO.JS - Integración con DBF (CORREGIDO)
// ============================================

const OrdenesTrabajo = {
    datos: {},
    mesActual: null,
    anioActual: null,
    cargado: false,
    seccionCreada: false,
    datosListos: false,
    datosAnuales: [],
    estadisticasAnuales: {
    total: 0,
    pendientes: 0,
    completadas: 0,
    eficiencia: 0
},
    
    // Inicializar el módulo
    init() {
        console.log('🔄 OrdenesTrabajo: Inicializando...');
        
        const hoy = new Date();
        this.mesActual = hoy.getMonth() + 1;
        this.anioActual = hoy.getFullYear();
        
        // Escuchar cuando el dashboard se renderice
        window.addEventListener('dashboardRenderizado', () => {
            console.log('📡 OrdenesTrabajo: Evento dashboardRenderizado recibido');
            this.cargarDatos();
        });
        
        // También intentar inmediatamente por si el dashboard ya existe
        this.intentarCargaInmediata();
    },
    
    intentarCargaInmediata() {
        const wrapper = document.querySelector('.dashboard-wrapper');
        if (wrapper) {
            console.log('✅ Dashboard ya existe, cargando ordenes inmediatamente...');
            this.cargarDatos();
        } else {
            console.log('⏳ Dashboard no existe aún, esperando evento...');
        }
    },
    
    // Cargar archivos JSON de órdenes
    async cargarDatos(mes = null, anio = null) {
        // ✅ CORRECCIÓN: Permitir recarga si es mes diferente
        const mesCargar = mes || this.mesActual;
        const anioCargar = anio || this.anioActual;
        const esMesDiferente = (mesCargar !== this.mesActual) || (anioCargar !== this.anioActual);
        
        if (this.datosListos && !esMesDiferente) {
            console.log('⚠️ Datos ya cargados, actualizando vista...');
            this.actualizarDashboard();
            return;
        }
        
        // ✅ Resetear flag si es mes diferente
        if (esMesDiferente) {
            this.datosListos = false;
        }
        
        const nombreArchivo = `ordenes_${anioCargar}_${String(mesCargar).padStart(2, '0')}.json`;
        
        // ✅ TIMESTAMP para evitar caché del navegador
        const timestamp = new Date().getTime();
        
        const rutasPosibles = [
            `data/ordenes/${nombreArchivo}?t=${timestamp}`,
            `./data/ordenes/${nombreArchivo}?t=${timestamp}`,
            `../data/ordenes/${nombreArchivo}?t=${timestamp}`,
            `${nombreArchivo}?t=${timestamp}`
        ];
        
        console.log(`📂 Intentando cargar: ${nombreArchivo}`);
        
        for (const ruta of rutasPosibles) {
            try {
                console.log(`  Probando: ${ruta}`);
                const response = await fetch(ruta, {
                    cache: 'no-store' // ✅ Desactivar caché
                });
                
                if (response.ok) {
                    this.datos = await response.json();
                    this.mesActual = mesCargar;
                    this.anioActual = anioCargar;
                    this.cargado = true;
                    this.datosListos = true;

                    await this.cargarDatosAnuales(anioCargar);

                    console.log('✅ Ordenes cargadas desde:', ruta);
                    this.actualizarDashboard();
                    
                    // ✅ ACTUALIZAR TARJETAS DE ARRIBA EN EL DASHBOARD
                    if (typeof window.actualizarKPIsOrdenes === 'function') {
                        window.actualizarKPIsOrdenes();
                    }
                    
                    return true;
                }

            } catch (e) {
                // Silenciar errores
            }
        }
        
        console.warn(`⚠️ No se encontró ${nombreArchivo}`);
        this.datos = {};
        this.cargado = true;
        this.renderizarVacio();
        return false;
    },
    
    getEstadisticas() {
        if (!this.datos || !this.datos.resumen) {
            return { total: 0, pendientes: 0, completadas: 0, eficiencia: 0, urgentes: [], areasCriticas: [] };
        }
        
        return {
            total: this.datos.resumen.total_ordenes || 0,
            pendientes: this.datos.resumen.pendientes || 0,
            completadas: this.datos.resumen.completadas || 0,
            eficiencia: this.datos.resumen.porcentaje_completado || 0,
            urgentes: this.datos.ordenes_urgentes || [],
            areasCriticas: this.datos.areas_criticas || []
        };
    },

    getEstadisticasAnuales() {
    return this.estadisticasAnuales || {
        total: 0,
        pendientes: 0,
        completadas: 0,
        eficiencia: 0
    };
    },
    
    async cargarDatosAnuales(anio = null) {
    const anioCargar = anio || this.anioActual;
    const timestamp = new Date().getTime();

    let todasLasOrdenes = [];

    for (let mes = 1; mes <= 12; mes++) {
        const nombreArchivo = `ordenes_${anioCargar}_${String(mes).padStart(2, '0')}.json`;

        const rutasPosibles = [
            `data/ordenes/${nombreArchivo}?t=${timestamp}`,
            `./data/ordenes/${nombreArchivo}?t=${timestamp}`,
            `../data/ordenes/${nombreArchivo}?t=${timestamp}`,
            `${nombreArchivo}?t=${timestamp}`
        ];

        for (const ruta of rutasPosibles) {
            try {
                const response = await fetch(ruta, { cache: 'no-store' });

                if (response.ok) {
                    const dataMes = await response.json();

                    if (dataMes && Array.isArray(dataMes.detalle_ordenes)) {
                        const ordenesMes = dataMes.detalle_ordenes.map(ot => ({
                            ...ot,
                            _mes: mes,
                            _anio: anioCargar
                        }));

                        todasLasOrdenes = todasLasOrdenes.concat(ordenesMes);
                    }

                    break;
                }
            } catch (e) {
                // Silenciar errores si un mes no existe
            }
        }
    }

    this.datosAnuales = todasLasOrdenes;

    const total = todasLasOrdenes.length;

    const completadas = todasLasOrdenes.filter(ot => {
        const estado = String(ot.estado || '').toUpperCase();
        return estado === 'COMPLETADA' || estado === 'CERRADA' || estado === 'COMPLETADO';
    }).length;

    const pendientes = todasLasOrdenes.filter(ot => {
        const estado = String(ot.estado || '').toUpperCase();
        return estado === 'PENDIENTE' || estado === 'ABIERTA' || estado === 'EN PROCESO';
    }).length;

    const eficiencia = total > 0 ? Math.round((completadas / total) * 100) : 0;

    this.estadisticasAnuales = {
        total,
        pendientes,
        completadas,
        eficiencia
    };
},
    actualizarDashboard() {
        console.log('🎨 Actualizando dashboard con ordenes...');
        
        const wrapper = document.querySelector('.dashboard-wrapper');
        if (!wrapper) {
            console.error('❌ No se encontró dashboard-wrapper');
            return;
        }
        
        let seccion = document.getElementById('seccion-ordenes-trabajo');
        
        if (!seccion) {
            this.crearSeccion();
        } else {
            this.actualizarContenido();
        }
    },
    
    crearSeccion() {
        console.log('🔨 Iniciando crearSeccion...');
        
        const wrapper = document.querySelector('.dashboard-wrapper');
        
        if (!wrapper) {
            console.error('❌ No se encontró dashboard-wrapper');
            return;
        }
        
        if (document.getElementById('seccion-ordenes-trabajo')) {
            console.log('⚠️ La sección ya existe, actualizando...');
            this.actualizarContenido();
            return;
        }
        
        const stats = this.getEstadisticas();
        const statsAnuales = this.getEstadisticasAnuales();
        
        const seccionDiv = document.createElement('div');
        seccionDiv.id = 'seccion-ordenes-trabajo';
        seccionDiv.style.cssText = 'margin-top: 30px; display: block !important;';
        
        seccionDiv.innerHTML = `
            <div style="background: #1e293b; border-radius: 16px; padding: 24px; border: 1px solid #334155;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h3 style="color: white; margin: 0; font-size: 18px;">
                        🔧 Órdenes de Trabajo - ${this.anioActual}
                    </h3>
                    <div>
                        <select id="selector-mes-ordenes" 
                            style="background: #334155; color: white; border: none; padding: 8px 12px; border-radius: 6px; margin-right: 10px;">
                            ${this.generarOpcionesMes()}
                        </select>
                        <button id="btn-ver-detalle" 
                            style="background: #3b82f6; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 12px;">
                            Ver Detalle
                        </button>
                    </div>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px;">
                    <div style="background: rgba(59, 130, 246, 0.1); padding: 16px; border-radius: 12px; text-align: center; border: 1px solid rgba(59, 130, 246, 0.3);">
                        <p style="color: #94a3b8; margin: 0; font-size: 12px;">Total OTs Año</p>
                        <h4 id="kpi-ot-total-abajo" style="color: white; margin: 8px 0 0 0; font-size: 28px;">${statsAnuales.total}</h4>
                    </div>
                    <div style="background: rgba(245, 158, 11, 0.1); padding: 16px; border-radius: 12px; text-align: center; border: 1px solid rgba(245, 158, 11, 0.3);">
                        <p style="color: #94a3b8; margin: 0; font-size: 12px;">Pendientes Año</p>
                        <h4 id="kpi-ot-pendientes-abajo" style="color: #f59e0b; margin: 8px 0 0 0; font-size: 28px;">${statsAnuales.pendientes}</h4>
                    </div>
                    <div style="background: rgba(16, 185, 129, 0.1); padding: 16px; border-radius: 12px; text-align: center; border: 1px solid rgba(16, 185, 129, 0.3);">
                        <p style="color: #94a3b8; margin: 0; font-size: 12px;">Completadas Año</p>
                        <h4 id="kpi-ot-completadas-abajo" style="color: #10b981; margin: 8px 0 0 0; font-size: 28px;">${statsAnuales.completadas}</h4>
                    </div>
                    <div onclick="renderizarFormatoIndicadores()"
                        style="background: rgba(99, 102, 241, 0.1); padding: 16px; border-radius: 12px; text-align: center; border: 1px solid rgba(99, 102, 241, 0.3); cursor: pointer;">
                        <p style="color: #94a3b8; margin: 0; font-size: 12px;">Eficiencia Año</p>
                        <h4 id="kpi-ot-eficiencia-abajo" style="color: #6366f1; margin: 8px 0 0 0; font-size: 28px;">${statsAnuales.eficiencia}%</h4>
                    </div>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
                    <div>
                        <h4 style="color: #ef4444; margin: 0 0 12px 0; font-size: 14px; text-transform: uppercase;">🚨 Órdenes Urgentes</h4>
                        <div id="ordenes-urgentes-container">
                            ${this.generarHTMLUrgentes(stats.urgentes)}
                        </div>
                    </div>
                    <div>
                        <h4 style="color: #f59e0b; margin: 0 0 12px 0; font-size: 14px; text-transform: uppercase;">⚠️ Áreas Críticas</h4>
                        <div id="areas-criticas-container">
                            ${this.generarHTMLAreasCriticas(stats.areasCriticas)}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        wrapper.appendChild(seccionDiv);
        
        const selector = seccionDiv.querySelector('#selector-mes-ordenes');
        const btnDetalle = seccionDiv.querySelector('#btn-ver-detalle');
        
        selector.addEventListener('change', (e) => this.cambiarMes(e.target.value));
        btnDetalle.addEventListener('click', () => this.verDetalleCompleto());
        
        this.seccionCreada = true;
        
        const verificar = document.getElementById('seccion-ordenes-trabajo');
        console.log('🔍 Verificación post-inserción:', verificar ? 'EXITOSO' : 'FALLIDO');
        console.log('✅ Sección de órdenes creada dentro de dashboard-wrapper');
    },
    
    actualizarContenido() {
        const stats = this.getEstadisticas();
        const statsAnuales = this.getEstadisticasAnuales();
        
        const titulo = document.querySelector('#seccion-ordenes-trabajo h3');
        if (titulo) {
            titulo.textContent = `🔧 Órdenes de Trabajo - ${String(this.mesActual).padStart(2, '0')}/${this.anioActual}`;
        }
        
        // Actualizar KPIs de abajo (en la sección de órdenes)
        const kpiTotalAbajo = document.getElementById('kpi-ot-total-abajo');
        const kpiPendAbajo = document.getElementById('kpi-ot-pendientes-abajo');
        const kpiCompAbajo = document.getElementById('kpi-ot-completadas-abajo');
        const kpiEficAbajo = document.getElementById('kpi-ot-eficiencia-abajo');
        
        if (kpiTotalAbajo) kpiTotalAbajo.textContent = statsAnuales.total;
        if (kpiPendAbajo) kpiPendAbajo.textContent = statsAnuales.pendientes;
        if (kpiCompAbajo) kpiCompAbajo.textContent = statsAnuales.completadas;
        if (kpiEficAbajo) kpiEficAbajo.textContent = statsAnuales.eficiencia + '%';
        
        const contUrg = document.getElementById('ordenes-urgentes-container');
        const contAre = document.getElementById('areas-criticas-container');
        
        if (contUrg) contUrg.innerHTML = this.generarHTMLUrgentes(stats.urgentes);
        if (contAre) contAre.innerHTML = this.generarHTMLAreasCriticas(stats.areasCriticas);
        
        const selector = document.getElementById('selector-mes-ordenes');
        if (selector) {
            selector.innerHTML = this.generarOpcionesMes();
            selector.value = `${this.anioActual}-${this.mesActual}`;
        }
    },
    
    async cambiarMes(valor) {
        const [anio, mes] = valor.split('-').map(Number);
        console.log(`📅 Cambiando a: ${mes}/${anio}`);
        
        // ✅ Resetear flag para forzar carga del nuevo mes
        this.datosListos = false;
        await this.cargarDatos(mes, anio);
        
        // ✅ ACTUALIZAR TARJETAS DE ARRIBA DESPUÉS DE CAMBIAR MES
        if (typeof window.actualizarKPIsOrdenes === 'function') {
            window.actualizarKPIsOrdenes();
        }
    },
    
    generarOpcionesMes() {
        const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        let html = '';
        
        // ✅ SOLO AÑO 2026
        const a = 2026;
        for (let m = 1; m <= 12; m++) {
            const selected = (a === this.anioActual && m === this.mesActual) ? 'selected' : '';
            html += `<option value="${a}-${m}" ${selected}>${meses[m-1]} ${a}</option>`;
        }
        return html;
    },
    
    generarHTMLUrgentes(urgentes) {
        if (!urgentes || urgentes.length === 0) {
            return '<p style="color: #64748b; text-align: center; padding: 20px;">No hay órdenes urgentes</p>';
        }
        
        let html = '<div style="display: flex; flex-direction: column; gap: 10px;">';
        urgentes.slice(0, 5).forEach(ot => {
            html += `
                <div style="background: rgba(239, 68, 68, 0.1); border-left: 4px solid #ef4444; padding: 12px; border-radius: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div>
                            <span style="color: #ef4444; font-weight: bold; font-size: 12px;">OT #${ot.numot}</span>
                            <p style="color: white; margin: 4px 0; font-size: 13px; line-height: 1.4;">${ot.descripcion}</p>
                            <p style="color: #94a3b8; margin: 0; font-size: 11px;">📍 ${ot.area}</p>
                        </div>
                        <span style="background: #ef4444; color: white; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: bold;">${ot.prioridad}</span>
                    </div>
                </div>
            `;
        });
        html += '</div>';
        return html;
    },
    
    generarHTMLAreasCriticas(areas) {
        if (!areas || areas.length === 0) {
            return '<p style="color: #64748b; text-align: center; padding: 20px;">No hay áreas críticas</p>';
        }
        
        let html = '<div style="display: flex; flex-direction: column; gap: 8px;">';
        areas.slice(0, 5).forEach(area => {
            html += `
                <div style="display: flex; justify-content: space-between; align-items: center; background: rgba(245, 158, 11, 0.1); padding: 12px; border-radius: 8px; border-left: 4px solid #f59e0b;">
                    <span style="color: white; font-size: 13px;">${area.area}</span>
                    <span style="background: #f59e0b; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: bold;">${area.cantidad}</span>
                </div>
            `;
        });
        html += '</div>';
        return html;
    },
    
    renderizarVacio() {
        const wrapper = document.querySelector('.dashboard-wrapper');
        
        if (!wrapper) {
            console.error('❌ No se encontró dashboard-wrapper para renderizar vacío');
            return;
        }
        
        if (document.getElementById('seccion-ordenes-trabajo')) {
            return;
        }
        
        const seccionDiv = document.createElement('div');
        seccionDiv.id = 'seccion-ordenes-trabajo';
        seccionDiv.style.cssText = 'margin-top: 30px;';
        
        seccionDiv.innerHTML = `
            <div style="background: #1e293b; border-radius: 16px; padding: 24px; border: 1px solid #334155; text-align: center;">
                <p style="color: #64748b;">No hay datos de órdenes de trabajo para este período</p>
                <p style="color: #94a3b8; font-size: 12px;">Ejecute actualizar_ordenes.bat para generar los datos</p>
            </div>
        `;
        
        wrapper.appendChild(seccionDiv);
        this.seccionCreada = true;
    },
    
    verDetalleCompleto() {
        if (!this.datos || !this.datos.detalle_ordenes) {
            alert('No hay datos disponibles');
            return;
        }
        
        const modal = document.createElement('div');
        modal.className = 'modal-ordenes';
        modal.style.cssText = 'position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 10000; display: flex; justify-content: center; align-items: center; padding: 20px;';
        
        let filas = this.datos.detalle_ordenes.map(ot => `
            <tr style="border-bottom: 1px solid #334155;">
                <td style="padding: 12px; color: #3b82f6; font-weight: bold;">${ot.numot}</td>
                <td style="padding: 12px; color: white;">${ot.fecha}</td>
                <td style="padding: 12px;"><span style="padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; ${ot.estado === 'COMPLETADA' ? 'background: #10b981; color: white;' : 'background: #f59e0b; color: white;'}">${ot.estado}</span></td>
                <td style="padding: 12px; color: white;">${ot.area_nombre}</td>
                <td style="padding: 12px; color: #cbd5e1; max-width: 300px;">${ot.descripcion}</td>
                <td style="padding: 12px;"><span style="padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; ${ot.prioridad === 'CRITICA' || ot.prioridad === 'URGENTE' ? 'background: #ef4444; color: white;' : 'background: #3b82f6; color: white;'}">${ot.prioridad}</span></td>
            </tr>
        `).join('');
        
        modal.innerHTML = `
            <div style="background: #1e293b; border-radius: 16px; width: 90%; max-height: 80vh; overflow: hidden; border: 1px solid #334155;">
                <div style="padding: 24px; border-bottom: 1px solid #334155; display: flex; justify-content: space-between; align-items: center;">
                    <h2 style="color: white; margin: 0;">📋 Órdenes de Trabajo - ${String(this.mesActual).padStart(2, '0')}/${this.anioActual}</h2>
                    <button onclick="this.closest('.modal-ordenes').remove()" style="background: #ef4444; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer;">✕ Cerrar</button>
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
                    <span>Total: ${this.datos.detalle_ordenes.length} órdenes</span>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }
};

// Inicializar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => OrdenesTrabajo.init());
} else {
    OrdenesTrabajo.init();
}

window.OrdenesTrabajo = OrdenesTrabajo;