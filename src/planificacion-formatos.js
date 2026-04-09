
// ==========================================
// 1. BASE DE DATOS DE FORMATOS CON REGLAS
// ==========================================

const planifFormatosDefinicion = [
    {
        codigo: 'MN-005',
        nombre: 'Checklist de mantenimiento preventivo de los generadores eléctricos',
        area: 'ELECTRICO',
        frecuencia: 'Semanal (con MN-015)',
        tipo: 'electrico',
        diasSemana: 'mismo_que_MN-015',
        semanas: 'todas',
        vinculadoA: 'MN-015'
    },
    {
        codigo: 'MN-007',
        nombre: 'Control de Botellones',
        area: 'SERVICIOS',
        frecuencia: 'Semanal (Lunes)',
        tipo: 'servicios',
        diasSemana: [1],
        semanas: 'todas',
        puedeChocarCon: ['MN-008', 'MN-022']
    },
    {
        codigo: 'MN-008',
        nombre: 'Lubricación de Equipos Rotativos',
        area: 'MECANICO',
        frecuencia: 'Lunes y Viernes',
        tipo: 'mecanico',
        diasSemana: [1, 5],
        semanas: 'todas',
        puedeChocarCon: ['MN-022', 'MN-007']
    },
    {
        codigo: 'MN-015',
        nombre: 'Inspección de los generadores',
        area: 'ELECTRICO',
        frecuencia: 'Semanal',
        tipo: 'electrico',
        diasSemana: 'cualquiera',
        semanas: 'todas',
        excluirDias: [],
        obligatorioCon: ['MN-005']
    },
    {
        codigo: 'MN-016',
        nombre: 'Rutina de medición de intensidades de corriente de los motores eléctricos',
        area: 'ELECTRICO',
        frecuencia: 'Semanal',
        tipo: 'electrico',
        diasSemana: 'cualquiera',
        semanas: 'todas',
        excluirDias: []
    },
    {
        codigo: 'MN-017',
        nombre: 'Inspección mecánica de equipos rotativos',
        area: 'MECANICO',
        frecuencia: 'Semanal',
        tipo: 'mecanico',
        diasSemana: 'cualquiera',
        semanas: 'todas',
        excluirDias: []
    },
    {
        codigo: 'MN-018',
        nombre: 'Inspección de temperatura de los tableros eléctricos de planta',
        area: 'ELECTRICO',
        frecuencia: 'Mensual',
        tipo: 'electrico',
        diasSemana: 'cualquiera',
        semanas: 'una',
        excluirDias: []
    },
    {
        codigo: 'MN-019',
        nombre: 'Inspección de fotoceldas y luminaria de planta',
        area: 'ELECTRICO',
        frecuencia: 'Mensual',
        tipo: 'electrico',
        diasSemana: 'cualquiera',
        semanas: 'una',
        excluirDias: []
    },
    {
        codigo: 'MN-020',
        nombre: 'Limpieza de filtros de los aires acondicionados de CACSA',
        area: 'REFRIGERACION',
        frecuencia: 'Mensual (L-V)',
        tipo: 'Refrigeracion',
        diasSemana: [1, 2, 3, 4, 5],
        semanas: 'una',
        excluirDias: []
    },
    {
        codigo: 'MN-022',
        nombre: 'Conformidad de trabajos de limpieza',
        area: 'SERVICIOS',
        frecuencia: 'Semanal (Lunes)',
        tipo: 'servicios',
        diasSemana: [1],
        semanas: 'todas',
        puedeChocarCon: ['MN-008', 'MN-007']
    },
    {
        codigo: 'MN-028',
        nombre: 'Rutina de medición de megado de los motores eléctricos',
        area: 'ELECTRICO',
        frecuencia: '2 veces al mes (2 días consecutivos)',
        tipo: 'electrico',
        diasSemana: 'cualquiera',
        semanas: 'dos_periodos',
        duracionDias: 2,
        excluirDias: []
    },
    {
        codigo: 'MN-030',
        nombre: 'Registro de inspección de instrumentación de procesos',
        area: 'INSTRUMENTACION',
        frecuencia: 'Semanal (L-V)',
        tipo: 'instrumentacion',
        diasSemana: [1, 2, 3, 4, 5],
        semanas: 'todas',
        excluirDias: []
    }
];

const planifFormatosColoresArea = {
    'MECANICO': '#3b82f6',
    'ELECTRICO': '#f59e0b',
    'INSTRUMENTACION': '#8b5cf6',
    'SERVICIOS': '#10b981',
    'REFRIGERACION': '#384aec'
};

// ==========================================
// 2. GENERADOR DE CRONOGRAMA
// ==========================================

function planifFormatosGenerarCronograma(anio, mes) {
    const diasEnMes = new Date(anio, mes, 0).getDate();
    const cronograma = {};
    
    for (let dia = 1; dia <= diasEnMes; dia++) {
        const fecha = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        cronograma[fecha] = [];
    }
    
    const diasOcupados = new Set();
    
    // 1. Formatos con días fijos (MN-008, MN-022, MN-007)
    planifFormatosDefinicion.forEach(formato => {
        if (formato.codigo === 'MN-008') {
            for (let dia = 1; dia <= diasEnMes; dia++) {
                const fecha = new Date(anio, mes - 1, dia);
                const diaSemana = fecha.getDay();
                const diaAjustado = diaSemana === 0 ? 6 : diaSemana - 1;
                
                if (diaAjustado === 0 || diaAjustado === 4) {
                    const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
                    cronograma[fechaStr].push({ ...formato, estado: 'Pendiente', aplicado: false });
                    diasOcupados.add(fechaStr);
                }
            }
        }
        
        // MN-022 y MN-007 - todos los lunes
        if (formato.codigo === 'MN-022' || formato.codigo === 'MN-007') {
            for (let dia = 1; dia <= diasEnMes; dia++) {
                const fecha = new Date(anio, mes - 1, dia);
                const diaSemana = fecha.getDay();
                const diaAjustado = diaSemana === 0 ? 6 : diaSemana - 1;
                
                if (diaAjustado === 0) {
                    const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
                    cronograma[fechaStr].push({ ...formato, estado: 'Pendiente', aplicado: false });
                }
            }
        }
    });
    
    // 2. MN-015 y MN-005 juntos, UNA VEZ POR SEMANA (todas las semanas)
    for (let semana = 0; semana < 5; semana++) {
        const dia = planifEncontrarDiaLibreSemana(diasEnMes, mes, anio, diasOcupados, semana, 'cualquiera');
        if (dia) {
            const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
            const fmt015 = planifFormatosDefinicion.find(f => f.codigo === 'MN-015');
            const fmt005 = planifFormatosDefinicion.find(f => f.codigo === 'MN-005');
            cronograma[fechaStr].push({ ...fmt015, estado: 'Pendiente', aplicado: false });
            cronograma[fechaStr].push({ ...fmt005, estado: 'Pendiente', aplicado: false });
            diasOcupados.add(fechaStr);
        }
    }
    
    // 3. MN-017 (semanal)
    for (let s = 0; s < 5; s++) {
        const dia = planifEncontrarDiaLibreSemana(diasEnMes, mes, anio, diasOcupados, s, 'cualquiera');
        if (dia) {
            const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
            const fmt = planifFormatosDefinicion.find(f => f.codigo === 'MN-017');
            cronograma[fechaStr].push({ ...fmt, estado: 'Pendiente', aplicado: false });
            diasOcupados.add(fechaStr);
        }
    }
    
    // 4. MN-016 (semanal)
    for (let s = 0; s < 5; s++) {
        const dia = planifEncontrarDiaLibreSemana(diasEnMes, mes, anio, diasOcupados, s, 'cualquiera');
        if (dia) {
            const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
            const fmt = planifFormatosDefinicion.find(f => f.codigo === 'MN-016');
            cronograma[fechaStr].push({ ...fmt, estado: 'Pendiente', aplicado: false });
            diasOcupados.add(fechaStr);
        }
    }
    
    // 5. MN-030 (semanal L-V)
    for (let s = 0; s < 5; s++) {
        const dia = planifEncontrarDiaLibreSemana(diasEnMes, mes, anio, diasOcupados, s, 'laborables');
        if (dia) {
            const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
            const fmt = planifFormatosDefinicion.find(f => f.codigo === 'MN-030');
            cronograma[fechaStr].push({ ...fmt, estado: 'Pendiente', aplicado: false });
            diasOcupados.add(fechaStr);
        }
    }
    
    // 6. MN-028 (2 veces al mes, 2 días consecutivos)
    const d28a = planifEncontrarDiaLibreRango(diasEnMes, mes, anio, diasOcupados, 1, 15, 'cualquiera');
    if (d28a && d28a + 1 <= 15) {
        const f1 = `${anio}-${String(mes).padStart(2, '0')}-${String(d28a).padStart(2, '0')}`;
        const f2 = `${anio}-${String(mes).padStart(2, '0')}-${String(d28a + 1).padStart(2, '0')}`;
        const fmt = planifFormatosDefinicion.find(f => f.codigo === 'MN-028');
        cronograma[f1].push({ ...fmt, estado: 'Pendiente', aplicado: false, dia: 1 });
        cronograma[f2].push({ ...fmt, estado: 'Pendiente', aplicado: false, dia: 2 });
        diasOcupados.add(f1);
        diasOcupados.add(f2);
    }
    
    const d28b = planifEncontrarDiaLibreRango(diasEnMes, mes, anio, diasOcupados, 16, diasEnMes, 'cualquiera');
    if (d28b && d28b + 1 <= diasEnMes) {
        const f1 = `${anio}-${String(mes).padStart(2, '0')}-${String(d28b).padStart(2, '0')}`;
        const f2 = `${anio}-${String(mes).padStart(2, '0')}-${String(d28b + 1).padStart(2, '0')}`;
        const fmt = planifFormatosDefinicion.find(f => f.codigo === 'MN-028');
        cronograma[f1].push({ ...fmt, estado: 'Pendiente', aplicado: false, dia: 1 });
        cronograma[f2].push({ ...fmt, estado: 'Pendiente', aplicado: false, dia: 2 });
        diasOcupados.add(f1);
        diasOcupados.add(f2);
    }
    
    // 7. Mensuales (MN-019, MN-018, MN-020)
    // MN-020: Primer día L-V de los primeros 5 días del mes (puede chocar)
    let diaMN020 = null;
    for (let dia = 1; dia <= 5; dia++) {
        const fecha = new Date(anio, mes - 1, dia);
        const diaSem = fecha.getDay();
        if (diaSem !== 0 && diaSem !== 6) { // Lunes a Viernes
            diaMN020 = dia;
            break;
        }
    }
    
    if (diaMN020) {
        const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(diaMN020).padStart(2, '0')}`;
        const fmt = planifFormatosDefinicion.find(f => f.codigo === 'MN-020');
        if (fmt) {
            cronograma[fechaStr].push({ ...fmt, estado: 'Pendiente', aplicado: false });
            // NO agregamos a diasOcupados para permitir choques
        }
    }
    
    // MN-019 (cualquier día libre)
    for (let dia = 1; dia <= diasEnMes; dia++) {
        const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        if (!diasOcupados.has(fechaStr)) {
            const fmt = planifFormatosDefinicion.find(f => f.codigo === 'MN-019');
            if (fmt) {
                cronograma[fechaStr].push({ ...fmt, estado: 'Pendiente', aplicado: false });
                diasOcupados.add(fechaStr);
            }
            break;
        }
    }
    
    // MN-018 (cualquier día libre)
    for (let dia = 1; dia <= diasEnMes; dia++) {
        const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        if (!diasOcupados.has(fechaStr)) {
            const fmt = planifFormatosDefinicion.find(f => f.codigo === 'MN-018');
            if (fmt) {
                cronograma[fechaStr].push({ ...fmt, estado: 'Pendiente', aplicado: false });
                diasOcupados.add(fechaStr);
            }
            break;
        }
    }
    
    // MN-018 (cualquier día libre)
    for (let dia = 1; dia <= diasEnMes; dia++) {
        const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        if (!diasOcupados.has(fechaStr)) {
            const fmt = planifFormatosDefinicion.find(f => f.codigo === 'MN-018');
            if (fmt) {
                cronograma[fechaStr].push({ ...fmt, estado: 'Pendiente', aplicado: false });
                diasOcupados.add(fechaStr);
            }
            break;
        }
    };
    
    return cronograma;
}

// Funciones auxiliares
function planifEncontrarDiaLibre(diasEnMes, mes, anio, ocupados, tipo) {
    for (let dia = 1; dia <= diasEnMes; dia++) {
        const f = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        if (ocupados.has(f)) continue;
        if (tipo === 'laborables') {
            const d = new Date(anio, mes - 1, dia).getDay();
            if (d === 0 || d === 6) continue;
        }
        return dia;
    }
    return null;
}

function planifEncontrarDiaLibreSemana(diasEnMes, mes, anio, ocupados, semana, tipo) {
    const ini = semana * 7 + 1;
    const fin = Math.min(ini + 6, diasEnMes);
    for (let dia = ini; dia <= fin; dia++) {
        const f = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        if (ocupados.has(f)) continue;
        if (tipo === 'laborables') {
            const d = new Date(anio, mes - 1, dia).getDay();
            if (d === 0 || d === 6) continue;
        }
        return dia;
    }
    return null;
}

function planifEncontrarDiaLibreRango(diasEnMes, mes, anio, ocupados, ini, fin, tipo) {
    for (let dia = ini; dia <= fin; dia++) {
        const f = `${anio}-${String(mes).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        if (ocupados.has(f)) continue;
        if (tipo === 'laborables') {
            const d = new Date(anio, mes - 1, dia).getDay();
            if (d === 0 || d === 6) continue;
        }
        return dia;
    }
    return null;
}

// ==========================================
// 3. RENDERIZADO DEL CALENDARIO
// ==========================================

function renderizarPlanifCalendarioFormatos() {
    const contenedor = document.getElementById('contenedor-principal');
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if(titulo) titulo.innerText = 'Cronograma de Formatos';
    if(subtitulo) subtitulo.innerText = 'APLICACIÓN DE FORMATOS DE MANTENIMIENTO';
    
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    
    const mesActual = localStorage.getItem('planifMesSeleccionado') || new Date().getMonth() + 1;
    const anioActual = 2026;
    const storageKey = `planifCronograma_${anioActual}_${mesActual}`;
    
    let cronograma = JSON.parse(localStorage.getItem(storageKey));
    if (!cronograma) {
        cronograma = planifFormatosGenerarCronograma(anioActual, parseInt(mesActual));
        localStorage.setItem(storageKey, JSON.stringify(cronograma));
    }
    
    const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                   'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const diasSem = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    
    const diasEnMes = new Date(anioActual, mesActual, 0).getDate();
    const primerDia = new Date(anioActual, mesActual - 1, 1).getDay();
    const ajuste = primerDia === 0 ? 6 : primerDia - 1;
    const totalCeldas = Math.ceil((diasEnMes + ajuste) / 7) * 7;
    
    let html = `
        <div class="dashboard-wrapper">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding: 0 24px; flex-wrap: wrap; gap: 15px;">
                <button onclick="renderizarMenuPlanificacion()" style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                    ← Volver
                </button>
                
                <div style="display: flex; align-items: center; gap: 15px;">
                    <h2 style="color: white; margin: 0; font-size: 20px;">📋 ${meses[mesActual - 1]} ${anioActual}</h2>
                    <select id="planifSelMes" onchange="planifCambiarMes(this.value)" 
                        style="padding: 8px 15px; border-radius: 6px; border: 1px solid #d1d5db; font-size: 14px; cursor: pointer; background: white;">
                        ${meses.map((m, i) => `<option value="${i + 1}" ${i + 1 == mesActual ? 'selected' : ''}>${m} ${anioActual}</option>`).join('')}
                    </select>
                </div>
                
                <div style="display: flex; gap: 10px;">
                    <button onclick="planifRegenerar()" style="background: #f59e0b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                        🔄 Regenerar
                    </button>
                    <button onclick="planifExportarPDF()" style="background: #3b82f6; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                        📄 Exportar PDF
                    </button>
                </div>
            </div>
            
            <div style="margin: 0 24px 20px 24px; padding: 15px; background: white; border-radius: 8px; display: flex; gap: 20px; flex-wrap: wrap; align-items: center;">
                <span style="font-weight: bold; color: #374151;">Leyenda:</span>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 20px; height: 20px; background: #ef4444; border-radius: 4px; border: 2px solid #dc2626;"></div>
                    <span style="font-size: 13px; color: #4b5563;">Pendiente</span>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <div style="width: 20px; height: 20px; background: #22c55e; border-radius: 4px; border: 2px solid #16a34a;"></div>
                    <span style="font-size: 13px; color: #4b5563;">Aplicado</span>
                </div>
                <div style="margin-left: auto; font-size: 12px; color: #6b7280;">
                    💡 Haz clic en un formato para marcarlo como aplicado
                </div>
            </div>
            
            <div style="padding: 0 24px;">
                <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); background: #1e293b; color: white;">
                        ${diasSem.map(d => `<div style="padding: 12px; text-align: center; font-weight: 600; font-size: 14px;">${d}</div>`).join('')}
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(7, 1fr); background: #f3f4f6; gap: 1px;">
    `;
    
    for (let i = 0; i < ajuste; i++) {
        html += `<div style="background: #f9fafb; min-height: 120px;"></div>`;
    }
    
    for (let dia = 1; dia <= diasEnMes; dia++) {
        const fStr = `${anioActual}-${String(mesActual).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
        const formatos = cronograma[fStr] || [];
        const hoy = fStr === new Date().toISOString().split('T')[0];
        const ordenados = formatos.sort((a, b) => (a.aplicado === b.aplicado) ? 0 : a.aplicado ? 1 : -1);
        
        html += `
            <div style="background: ${hoy ? '#eff6ff' : 'white'}; min-height: 120px; padding: 8px; border-right: 1px solid #e5e7eb; border-bottom: 1px solid #e5e7eb; display: flex; flex-direction: column; gap: 4px;">
                <div style="font-weight: ${hoy ? 'bold' : '600'}; color: ${hoy ? '#2563eb' : '#374151'}; font-size: 16px; margin-bottom: 4px;">
                    ${dia} ${hoy ? '•' : ''}
                </div>
                ${ordenados.length === 0 ? '<span style="color: #9ca3af; font-size: 11px; font-style: italic;">Sin formatos</span>' :
                    ordenados.map((fmt) => `
                        <div onclick="planifToggle('${fStr}', '${fmt.codigo}')" 
                            style="cursor: pointer; padding: 6px 8px; border-radius: 6px; font-size: 11px; font-weight: 500; 
                                   background: ${fmt.aplicado ? '#dcfce7' : '#fee2e2'}; 
                                   color: ${fmt.aplicado ? '#166534' : '#991b1b'}; 
                                   border: 2px solid ${fmt.aplicado ? '#22c55e' : '#ef4444'};
                                   transition: all 0.2s; line-height: 1.3;"
                            onmouseover="this.style.transform='scale(1.02)'; this.style.boxShadow='0 2px 4px rgba(0,0,0,0.1)'"
                            onmouseout="this.style.transform=''; this.style.boxShadow=''">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <strong>${fmt.codigo}</strong>
                                <span style="font-size: 10px;">${fmt.aplicado ? '✓' : '○'}</span>
                            </div>
                            <div style="font-size: 10px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${fmt.area}</div>
                        </div>
                    `).join('')
                }
            </div>
        `;
    }
    
    for (let i = 0; i < totalCeldas - (ajuste + diasEnMes); i++) {
        html += `<div style="background: #f9fafb; min-height: 120px;"></div>`;
    }
    
    html += `
                    </div>
                </div>
                
                <div style="margin-top: 24px; background: white; padding: 20px; border-radius: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                    <h3 style="color: #1e293b; margin-bottom: 15px; font-size: 18px;">📊 Resumen del Mes</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px;">
                        ${planifResumen(cronograma)}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    contenedor.innerHTML = html;
}

// ==========================================
// 4. FUNCIONES DE INTERACCIÓN
// ==========================================

function planifCambiarMes(mes) {
    localStorage.setItem('planifMesSeleccionado', mes);
    renderizarPlanifCalendarioFormatos();
}

function planifToggle(fechaStr, codigoFormato) {
    const mes = localStorage.getItem('planifMesSeleccionado') || new Date().getMonth() + 1;
    const anio = 2026;
    const key = `planifCronograma_${anio}_${mes}`;
    const cronograma = JSON.parse(localStorage.getItem(key));
    
    if (!cronograma || !cronograma[fechaStr]) return;
    
    // Buscar el formato por su código, no por índice
    const fmt = cronograma[fechaStr].find(f => f.codigo === codigoFormato);
    if (!fmt) return;
    
    fmt.aplicado = !fmt.aplicado;
    fmt.estado = fmt.aplicado ? 'Aplicado' : 'Pendiente';
    fmt.fechaAplicacion = fmt.aplicado ? new Date().toISOString() : null;
    
    localStorage.setItem(key, JSON.stringify(cronograma));
    renderizarPlanifCalendarioFormatos();
}

function planifRegenerar() {
    const pwd = prompt('⚠️ ATENCIÓN: Esto eliminará TODO el progreso del mes.\n\nContraseña:');
    if (pwd !== 'Manuel1992') {
        alert('❌ Contraseña incorrecta.');
        return;
    }
    if (!confirm('🔴 ¿ESTÁ COMPLETAMENTE SEGURO?\n\nSe perderán todos los formatos aplicados.\n\nEsta acción NO se puede deshacer.')) {
        return;
    }
    
    const mes = localStorage.getItem('planifMesSeleccionado') || new Date().getMonth() + 1;
    const anio = 2026;
    localStorage.removeItem(`planifCronograma_${anio}_${mes}`);
    renderizarPlanifCalendarioFormatos();
    
    console.log(`[AUDITORÍA] Regenerado: ${mes}/${anio} - ${new Date().toISOString()}`);
    alert('✅ Cronograma regenerado.');
}

function planifResumen(cronograma) {
    const res = {};
    Object.values(cronograma).forEach(lista => {
        lista.forEach(fmt => {
            if (!res[fmt.codigo]) {
                res[fmt.codigo] = { ...fmt, total: 0, aplicados: 0, pendientes: 0 };
            }
            res[fmt.codigo].total++;
            if (fmt.aplicado) res[fmt.codigo].aplicados++;
            else res[fmt.codigo].pendientes++;
        });
    });
    
    return Object.values(res).map(fmt => `
        <div style="padding: 15px; background: #f8fafc; border-radius: 8px; border-left: 4px solid ${planifFormatosColoresArea[fmt.area] || '#64748b'};">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">
                <strong style="color: #1e293b; font-size: 14px;">${fmt.codigo}</strong>
                <span style="font-size: 11px; color: #64748b; background: white; padding: 2px 8px; border-radius: 10px;">${fmt.area}</span>
            </div>
            <div style="font-size: 12px; color: #4b5563; margin-bottom: 8px; line-height: 1.3;">${fmt.nombre}</div>
            <div style="display: flex; gap: 10px; font-size: 12px;">
                <span style="color: #22c55e; font-weight: 600;">✓ ${fmt.aplicados}</span>
                <span style="color: #ef4444; font-weight: 600;">○ ${fmt.pendientes}</span>
                <span style="color: #6b7280;">/ ${fmt.total}</span>
            </div>
            <div style="margin-top: 8px; height: 6px; background: #e5e7eb; border-radius: 3px; overflow: hidden;">
                <div style="width: ${(fmt.aplicados / fmt.total * 100)}%; height: 100%; background: #22c55e;"></div>
            </div>
        </div>
    `).join('');
}

function planifExportarPDF() {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
        alert("Error: Librería PDF no cargada");
        return;
    }
    
    const mes = localStorage.getItem('planifMesSeleccionado') || new Date().getMonth() + 1;
    const anio = 2026;
    const key = `planifCronograma_${anio}_${mes}`;
    const cronograma = JSON.parse(localStorage.getItem(key));
    
    if (!cronograma) {
        alert("No hay datos para exportar");
        return;
    }
    
    const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                   'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const diasSem = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    
    // TAMAÑO CARTA (Letter): 279 x 216 mm (landscape)
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'letter' });
    
    // ===== HEADER =====
    doc.setFillColor(0, 86, 179);
    doc.rect(0, 0, 279, 16, 'F'); // Reducido de 18 a 16mm
    
    try {
        doc.addImage('corporacin_alcoholes_del_caribe_cacsa_logo.jpg', 'JPEG', 10, 2, 12, 12); // Logo más pequeño
    } catch(e) {}
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(14); // Reducido de 16
    doc.setFont("helvetica", "bold");
    doc.text("ALCOHOLES DEL CARIBE S.A.", 139.5, 6, { align: "center" });
    doc.setFontSize(10); // Reducido de 11
    doc.text(`CALENDARIO DE FORMATOS - ${meses[mes - 1].toUpperCase()} ${anio}`, 139.5, 11, { align: "center" });
    
    // ===== CALENDARIO =====
    const diasEnMes = new Date(anio, mes, 0).getDate();
    const primerDiaSem = new Date(anio, mes - 1, 1).getDay();
    
    const margenX = 8;
    const startY = 19; // Reducido de 22
    const anchoTotalUtil = 279 - (margenX * 2);
    const anchoCelda = (anchoTotalUtil - (6 * 1.5)) / 7;
    const altoCelda = 27; // Reducido de 30 para dar más espacio a leyenda
    const espacioEntre = 1.5;
    
    // Headers días
    doc.setFillColor(30, 41, 59);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    
    for (let i = 0; i < 7; i++) {
        const x = margenX + (i * (anchoCelda + espacioEntre));
        doc.setFillColor(30, 41, 59);
        doc.rect(x, startY, anchoCelda, 5.5, 'F');
        doc.setTextColor(255, 255, 255);
        doc.text(diasSem[i].toUpperCase(), x + (anchoCelda/2), startY + 3.8, { align: 'center' });
    }
    
    // Días del calendario
    let diaActual = 1;
    let fila = 0;
    
    while (diaActual <= diasEnMes) {
        for (let col = 0; col < 7; col++) {
            if (fila === 0 && col < primerDiaSem) continue;
            if (diaActual > diasEnMes) break;
            
            const x = margenX + (col * (anchoCelda + espacioEntre));
            const y = startY + 6.5 + (fila * (altoCelda + espacioEntre));
            const fechaStr = `${anio}-${String(mes).padStart(2, '0')}-${String(diaActual).padStart(2, '0')}`;
            const formatos = cronograma[fechaStr] || [];
            
            // Fondo celda
            if (col === 0 || col === 6) {
                doc.setFillColor(248, 250, 252);
            } else {
                doc.setFillColor(255, 255, 255);
            }
            doc.rect(x, y, anchoCelda, altoCelda, 'F');
            
            // Borde
            doc.setDrawColor(180, 180, 180);
            doc.setLineWidth(0.3);
            doc.rect(x, y, anchoCelda, altoCelda);
            
            // Número día
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(11);
            doc.setFont("helvetica", "bold");
            doc.text(diaActual.toString(), x + 2.5, y + 4.5);
            
            // Línea separadora
            doc.setDrawColor(200, 200, 200);
            doc.line(x, y + 6.5, x + anchoCelda, y + 6.5);
            
            // Formatos (máximo 3 en vez de 4)
            doc.setFontSize(7);
            doc.setFont("helvetica", "bold");
            let yFormato = y + 9.5;
            
            formatos.slice(0, 3).forEach(fmt => {
                let bgColor = fmt.aplicado ? [34, 197, 94] : 
                    fmt.area === 'MECANICO' ? [59, 130, 246] :
                    fmt.area === 'ELECTRICO' ? [245, 158, 11] :
                    fmt.area === 'INSTRUMENTACION' ? [139, 92, 246] :
                    fmt.area === 'SERVICIOS' ? [16, 185, 129] : [107, 114, 128];
                
                doc.setFillColor(...bgColor);
                doc.setTextColor(255, 255, 255);
                doc.roundedRect(x + 1.5, yFormato, anchoCelda - 3, 4.5, 0.8, 0.8, 'F');
                doc.text(fmt.codigo, x + (anchoCelda/2), yFormato + 3.1, { align: 'center' });
                yFormato += 5;
            });
            
            diaActual++;
        }
        fila++;
    }
    
    // ===== LEYENDA =====
    const yLeyenda = startY + 7 + (fila * (altoCelda + espacioEntre)) + 1;
    
    const formatosUnicos = {};
    Object.values(cronograma).forEach(lista => {
        lista.forEach(fmt => {
            if (!formatosUnicos[fmt.codigo]) {
                formatosUnicos[fmt.codigo] = fmt;
            }
        });
    });
    
    const ordenados = Object.values(formatosUnicos).sort((a, b) => a.codigo.localeCompare(b.codigo));
    
    const anchoCol = 87;
    const altoItem = 4;
    const itemsPorColumna = Math.ceil(ordenados.length / 3);
    
    for (let col = 0; col < 3; col++) {
        let yItem = yLeyenda;
        const xCol = margenX + (col * anchoCol);
        
        ordenados.slice(col * itemsPorColumna, (col + 1) * itemsPorColumna).forEach((fmt) => {
            doc.setFont("helvetica", "bold");
            doc.setFontSize(8);
            doc.setTextColor(0, 86, 179);
            doc.text(fmt.codigo, xCol, yItem);
            
            doc.setFont("helvetica", "normal");
            doc.setFontSize(7.5);
            doc.setTextColor(0, 0, 0);
            
            const nombre = fmt.nombre || '';
            const textoAjustado = doc.splitTextToSize(nombre, anchoCol - 22);
            doc.text(textoAjustado[0], xCol + 19, yItem);
            
            yItem += altoItem;
        });
    }
    
    doc.save(`Calendario_Formatos_${meses[mes - 1]}_${anio}.pdf`);
}

// ==========================================
// 5. CONTADOR PARA TARJETA DEL MENÚ
// ==========================================

function obtenerContadorPlanifFormatos() {
    const mes = new Date().getMonth() + 1;
    const anio = 2026;
    const key = `planifCronograma_${anio}_${mes}`;
    const cronograma = JSON.parse(localStorage.getItem(key));
    
    if (!cronograma) return 0;
    
    const hoy = new Date().toISOString().split('T')[0];
    const formatosHoy = cronograma[hoy] || [];
    
    return formatosHoy.filter(f => !f.aplicado).length;
}

// ==========================================
// 6. EXPONER GLOBALMENTE
// ==========================================

window.renderizarPlanifCalendarioFormatos = renderizarPlanifCalendarioFormatos;
window.planifCambiarMes = planifCambiarMes;
window.planifToggle = planifToggle;
window.planifRegenerar = planifRegenerar;
window.planifExportarPDF = planifExportarPDF;
window.obtenerContadorPlanifFormatos = obtenerContadorPlanifFormatos;

console.log('✅ Módulo Planificación-Formatos cargado correctamente');