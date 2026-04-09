// ============================================
// GMAO - ALCOHOLES DEL CARIBE
// MÓDULO DE EQUIPOS (equipos.js)
// Separado desde script.js
// ============================================

// ============================================
// 1. RENDERIZAR VISTA DE ÁREAS (Dashboard de áreas)
// ============================================

function renderizarAreas(filtro = "") {
    console.log('🎨 Renderizando áreas, filtro:', filtro);
    
    const contenedor = document.getElementById('contenedor-principal');
    if (!contenedor) {
        console.error('❌ No existe contenedor-principal');
        return;
    }
    
    contenedor.innerHTML = '<div class="card-container" id="grid-areas"></div>';
    const grid = document.getElementById('grid-areas');
    
    if (!grid) {
        console.error('❌ No se pudo crear grid-areas');
        return;
    }

    // Normalizar texto para búsqueda
    const normalizar = (texto) => {
        if (!texto) return '';
        return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    };

    // Obtener áreas únicas que tienen equipos
    const areasConEquipos = {};
    window.equipos.forEach(eq => {
        if (!eq.areaCodigo) return;
        
        if (!areasConEquipos[eq.areaCodigo]) {
            const areaInfo = window.areasPlanta['area' + eq.areaCodigo];
            areasConEquipos[eq.areaCodigo] = {
                codigo: eq.areaCodigo,
                nombre: areaInfo?.nombre || eq.area || 'Área ' + eq.areaCodigo,
                equiposCount: 0,
                icono: areaInfo?.icono || '🏭',
                color: areaInfo?.color || '#3b82f6'
            };
        }
        areasConEquipos[eq.areaCodigo].equiposCount++;
    });

    // Convertir a array y ordenar
    let areasArray = Object.values(areasConEquipos).sort((a, b) => {
        return (a.codigo || '').localeCompare(b.codigo || '');
    });
    
    // Aplicar filtro si existe
    if (filtro) {
        const filtroNormalizado = normalizar(filtro);
        areasArray = areasArray.filter(area => 
            normalizar(area.nombre).includes(filtroNormalizado) ||
            normalizar(area.codigo).includes(filtroNormalizado)
        );
    }

    console.log('📊 Áreas a mostrar:', areasArray.length);

    if (areasArray.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: #64748b;">
                <span style="font-size: 64px;">🔍</span>
                <p style="margin-top: 20px; font-size: 18px;">
                    ${filtro ? 'No se encontraron áreas con "' + filtro + '"' : 'No hay áreas con equipos registrados'}
                </p>
            </div>
        `;
        return;
    }

    // Renderizar cada área
    areasArray.forEach(area => {
        const equiposArea = window.equipos.filter(e => e.areaCodigo === area.codigo);
        const operativos = equiposArea.filter(e => e.estado === 'Operativo').length;
        const mantenimiento = equiposArea.filter(e => e.estado === 'Mantenimiento').length;
        
        const card = document.createElement('div');
        card.className = 'card';
        card.style.cssText = 'cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;';
        card.onmouseover = () => { 
            card.style.transform = 'translateY(-5px)'; 
            card.style.boxShadow = '0 10px 25px rgba(0,0,0,0.15)'; 
        };
        card.onmouseout = () => { 
            card.style.transform = ''; 
            card.style.boxShadow = ''; 
        };
        card.onclick = (function(codigoArea) {
    return function() {
        if (typeof window.entrarEnArea === 'function') {
            window.entrarEnArea(codigoArea);
        } else {
            console.error('❌ entrarEnArea no está disponible en window');
        }
    };
        })(area.codigo);
        
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                <span style="font-size: 48px;">${area.icono}</span>
                <span style="background: ${area.color}; color: white; padding: 5px 12px; border-radius: 20px; font-size: 14px; font-weight: bold;">
                    ${area.equiposCount} equipos
                </span>
            </div>
            <h3 style="margin: 10px 0; color: #1e293b; font-size: 18px;">
                ${area.nombre}
            </h3>
            <p style="color: #64748b; font-size: 14px; margin-bottom: 15px;">
                Código: ${area.codigo}
            </p>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                <span style="background: #d1fae5; color: #065f46; padding: 4px 10px; border-radius: 4px; font-size: 12px;">
                    ${operativos} Operativos
                </span>
                ${mantenimiento > 0 ? `<span style="background: #fef3c7; color: #92400e; padding: 4px 10px; border-radius: 4px; font-size: 12px;">${mantenimiento} Mant.</span>` : ''}
            </div>
        `;
        
        grid.appendChild(card);
    });
    
    console.log('✅ Áreas renderizadas correctamente');
}

// ============================================
// 2. ENTRAR EN UN ÁREA ESPECÍFICA
// ============================================

function entrarEnArea(areaCodigo) {
    window.areaActual = areaCodigo;
    window.moduloActual = 'equipos-area';
    
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    const areaInfo = window.areasPlanta['area' + areaCodigo];
    
    if(titulo) titulo.innerText = `Área: ${areaInfo?.nombre || areaCodigo}`;
    if(subtitulo) subtitulo.innerText = `CÓDIGO ${areaCodigo} | ${window.equipos.filter(e => e.areaCodigo === areaCodigo).length} EQUIPOS`;
    
    // Limpiar buscador al entrar en área
    const buscador = document.getElementById('buscador');
    if (buscador) buscador.value = '';
    
    renderizarEquiposPorArea(areaCodigo);
}

// ============================================
// 3. RENDERIZAR EQUIPOS POR ÁREA
// ============================================

function renderizarEquiposPorArea(areaCodigo, filtro = "") {
    const contenedor = document.getElementById('contenedor-principal');
    const areaInfo = window.areasPlanta['area' + areaCodigo];
    const nombreArea = areaInfo ? areaInfo.nombre : `Área ${areaCodigo}`;
    
    // Normalizar texto para búsqueda sin acentos
    const normalizar = (texto) => {
        if (!texto) return '';
        return texto.toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
    };
    
    const filtroNormalizado = normalizar(filtro);
    
    // Filtrar equipos de esta área
    let equiposArea = window.equipos.filter(e => e.areaCodigo === areaCodigo);
    
    // Aplicar filtro de búsqueda si existe
    if (filtro) {
        equiposArea = equiposArea.filter(e => {
            return normalizar(e.nombre).includes(filtroNormalizado) || 
                   normalizar(e.codigo).includes(filtroNormalizado) ||
                   normalizar(e.marca).includes(filtroNormalizado);
        });
    }

    // Header con botón de volver y buscador
    let html = `
        <div style="padding: 0 24px 20px 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 15px;">
                <div>
                    <button onclick="volverAEquipos()" style="background: #64748b; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 14px; display: flex; align-items: center; gap: 5px;">
                        ← Volver a Áreas
                    </button>
                    <h2 style="margin-top: 15px; color: white; font-size: 24px;">
                        ${areaInfo?.icono || '🏭'} ${nombreArea}
                    </h2>
                    <p style="color: #94a3b8; font-size: 14px;">
                        Código: ${areaCodigo} | ${equiposArea.length} equipos mostrados
                    </p>
                </div>
                <div class="search-box" style="position: relative;">
                    <span class="search-icon" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: #64748b;">🔍</span>
                    <input type="text" 
                           id="buscador-area-interno" 
                           placeholder="Buscar en esta área..." 
                           value="${filtro}"
                           onkeyup="renderizarEquiposPorArea('${areaCodigo}', this.value)"
                           style="width: 280px; padding: 10px 14px 10px 38px; background: #1e293b; border: 1px solid #334155; border-radius: 8px; color: white; font-size: 14px;">
                </div>
            </div>
        </div>
        <div class="card-container" id="grid-equipos-area">
    `;
    
    contenedor.innerHTML = html;
    const grid = document.getElementById('grid-equipos-area');

    if (equiposArea.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: #64748b;">
                <span style="font-size: 48px;">🔍</span>
                <p style="margin-top: 20px; font-size: 16px;">
                    ${filtro ? 'No se encontraron equipos con "' + filtro + '"' : 'No hay equipos en esta área'}
                </p>
                ${filtro ? `<button onclick="renderizarEquiposPorArea('${areaCodigo}')" style="margin-top: 15px; background: #3b82f6; color: white; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer;">Limpiar búsqueda</button>` : ''}
            </div>
        `;
        return;
    }

    // Renderizar equipos
    equiposArea.forEach(e => {
        const esNuevo = e.tipo && window.tiposDeEquipo[e.tipo];
        const icono = esNuevo ? window.tiposDeEquipo[e.tipo].icono : '🔧';
        const codigo = e.codigo ? `<span style="background: #ecf0f1; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; color: #2c3e50; margin-left: 10px;">${e.codigo}</span>` : '';
        
        let infoExtra = '';
        if (esNuevo) {
            infoExtra = renderizarInfoRapida(e);
        } else {
            infoExtra = `<p><strong>Marca:</strong> ${e.marca || 'N/A'}</p><p><strong>Área:</strong> ${e.area}</p>`;
        }

        const estadoClass = e.estado.toLowerCase().replace(/\s+/g, '-');
        const estadoColor = e.estado === 'Operativo' ? '#27ae60' : e.estado === 'Mantenimiento' ? '#f59e0b' : '#e74c3c';

        grid.innerHTML += `
            <div class="card" style="${e.codigo ? 'border-left: 4px solid ' + estadoColor + ';' : ''}">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                    <span class="status-badge status-${estadoClass}">${e.estado}</span>
                    ${codigo}
                </div>
                <h3 style="margin: 10px 0; display: flex; align-items: center; gap: 8px; font-size: 16px;">
                    ${icono} ${e.nombre}
                </h3>
                ${infoExtra}
                <button onclick="verDetalle('${e.id}')" style="margin-top: 15px; width: 100%; padding: 10px; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">
                    📄 Ver Ficha Técnica
                </button>
            </div>
        `;
    });
}

// ============================================
// 4. VOLVER A VISTA DE ÁREAS
// ============================================

function volverAEquipos() {
    window.areaActual = null;
    window.moduloActual = 'equipos';
    
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if(titulo) titulo.innerText = 'Equipos por Área';
    if(subtitulo) subtitulo.innerText = 'SELECCIONE UN ÁREA PARA VER SUS EQUIPOS';
    
    // Limpiar buscador
    const buscador = document.getElementById('buscador');
    if (buscador) buscador.value = '';
    
    renderizarAreas();
}

// ============================================
// 5. RENDERIZAR TODOS LOS EQUIPOS (VISTA GENERAL)
// ============================================

function renderizarEquipos(filtro = "") {
    const contenedor = document.getElementById('contenedor-principal');
    contenedor.innerHTML = '<div class="card-container" id="grid-equipos"></div>';
    const grid = document.getElementById('grid-equipos');

    const filtrados = window.equipos.filter(e => 
        e.nombre.toLowerCase().includes(filtro.toLowerCase()) || 
        e.area.toLowerCase().includes(filtro.toLowerCase()) ||
        (e.codigo && e.codigo.toLowerCase().includes(filtro.toLowerCase()))
    );

    if (filtrados.length === 0) {
        grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #64748b;">No se encontraron equipos</div>';
        return;
    }

    filtrados.forEach(e => {
        const esNuevo = e.tipo && window.tiposDeEquipo[e.tipo];
        const icono = esNuevo ? window.tiposDeEquipo[e.tipo].icono : '🔧';
        const codigo = e.codigo ? `<span style="background: #ecf0f1; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; color: #2c3e50; margin-left: 10px;">${e.codigo}</span>` : '';
        
        let infoExtra = '';
        if (esNuevo) {
            infoExtra = renderizarInfoRapida(e);
        } else {
            infoExtra = `<p><strong>Marca:</strong> ${e.marca || 'N/A'}</p><p><strong>Área:</strong> ${e.area}</p>`;
        }

        const estadoClass = e.estado.toLowerCase().replace(/\s+/g, '-');
        const estadoColor = e.estado === 'Operativo' ? '#27ae60' : e.estado === 'Mantenimiento' ? '#f59e0b' : '#e74c3c';

        grid.innerHTML += `
            <div class="card" style="${e.codigo ? 'border-left: 4px solid ' + estadoColor + ';' : ''}">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                    <span class="status-badge status-${estadoClass}">${e.estado}</span>
                    ${codigo}
                </div>
                <h3 style="margin: 10px 0; display: flex; align-items: center; gap: 8px; font-size: 16px;">
                    ${icono} ${e.nombre}
                </h3>
                ${infoExtra}
                <button onclick="verDetalle(${e.id})" style="margin-top: 15px; width: 100%; padding: 10px; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">
                    📄 Ver Ficha Técnica
                </button>
            </div>
        `;
    });
}

// ============================================
// 6. INFORMACIÓN RÁPIDA DE EQUIPO (tarjeta resumen)
// ============================================

function renderizarInfoRapida(eq) {
    if (!eq.especificaciones) return `<p><strong>Área:</strong> ${eq.area}</p>`;
    
    const specs = eq.especificaciones;
    let info = `<p style="font-size: 12px; color: #666; margin: 5px 0;"><strong>${eq.tipoNombre}</strong> | ${eq.area}</p>`;
    
    switch(eq.tipo) {
        case 'tanque':
            if (specs.volumen) info += `<p style="font-size: 12px; margin: 2px 0;">📊 Volumen: ${specs.volumen} m³</p>`;
            if (specs.material) info += `<p style="font-size: 12px; margin: 2px 0;">🔩 Material: ${specs.material}</p>`;
            break;
        case 'bomba':
            if (specs.marca) info += `<p style="font-size: 12px; margin: 2px 0;">🏭 Marca: ${specs.marca}</p>`;
            if (specs.caudal) info += `<p style="font-size: 12px; margin: 2px 0;">💧 Caudal: ${specs.caudal} m³/h</p>`;
            if (specs.rodamientoRadial) info += `<p style="font-size: 11px; margin: 2px 0; color: #666;">Rod. Radial: ${specs.rodamientoRadial}</p>`;
            break;
        case 'motorElectrico':
            if (specs.potencia) info += `<p style="font-size: 12px; margin: 2px 0;">⚡ Potencia: ${specs.potencia}</p>`;
            if (specs.rpm) info += `<p style="font-size: 12px; margin: 2px 0;">🔄 RPM: ${specs.rpm}</p>`;
            break;
        default:
            info += `<p style="font-size: 12px; margin: 2px 0;">📍 ${eq.area}</p>`;
    }
    
    return info;
}

// ============================================
// 7. FICHA TÉCNICA DETALLADA (para el modal)
// ============================================

function renderizarFichaTecnica(eq) {
    if (!eq.tipo || !window.tiposDeEquipo[eq.tipo] || !eq.especificaciones) {
        return '';
    }
    
    const tipoInfo = window.tiposDeEquipo[eq.tipo];
    let camposHTML = '';
    
    for (const [key, value] of Object.entries(eq.especificaciones)) {
        const campoDef = tipoInfo.campos[key];
        if (campoDef && value !== undefined && value !== null && value !== '') {
            let valorMostrar = value;
            if (typeof value === 'boolean') {
                valorMostrar = value ? 'Sí ✓' : 'No ✗';
            }
            
            camposHTML += `
                <div style="flex: 1; min-width: 200px; margin: 8px 0;">
                    <strong style="color: #0056b3; font-size: 11px; text-transform: uppercase; display: block; margin-bottom: 3px;">
                        ${campoDef.label}:
                    </strong>
                    <span style="font-size: 14px; color: #2c3e50;">${valorMostrar}</span>
                </div>
            `;
        }
    }
    
    const infoComun = `
        <div style="flex: 1; min-width: 200px; margin: 8px 0;">
            <strong style="color: #0056b3; font-size: 11px; text-transform: uppercase; display: block; margin-bottom: 3px;">
                Área:
            </strong>
            <span style="font-size: 14px; color: #2c3e50;">${eq.area}</span>
        </div>
        <div style="flex: 1; min-width: 200px; margin: 8px 0;">
            <strong style="color: #0056b3; font-size: 11px; text-transform: uppercase; display: block; margin-bottom: 3px;">
                Criticidad:
            </strong>
            <span style="font-size: 14px; color: #2c3e50;">${eq.criticidad || 'Media'}</span>
        </div>
        <div style="flex: 1; min-width: 200px; margin: 8px 0;">
            <strong style="color: #0056b3; font-size: 11px; text-transform: uppercase; display: block; margin-bottom: 3px;">
                Estado:
            </strong>
            <span style="font-size: 14px; color: #2c3e50;">${eq.estado}</span>
        </div>
    `;
    
    return `
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 15px 0; border: 1px solid #e1e8ed;">
            <h4 style="color: #2c3e50; margin-bottom: 15px; border-bottom: 2px solid #0056b3; padding-bottom: 8px; display: flex; align-items: center; gap: 8px;">
                ${tipoInfo.icono} ${tipoInfo.nombre}
            </h4>
            <div style="display: flex; flex-wrap: wrap; gap: 15px;">
                ${infoComun}
                ${camposHTML}
            </div>
        </div>
    `;
}

// ============================================
// 8. VER DETALLE EN MODAL (ficha completa)
// ============================================

async function verDetalle(id) {
    try {
        // ✅ Recargar equipos desde servidor
        if (window.ApiService && typeof window.ApiService.recargarEquipos === 'function') {
            await window.ApiService.recargarEquipos();
            console.log('✅ Equipos recargados antes de abrir ficha técnica');
        }

        // ✅ NUEVO: Recargar actividades desde servidor
        if (window.ApiService && typeof window.ApiService.getActividades === 'function') {
            const actividadesActualizadas = await window.ApiService.getActividades();
            window.registroActividades = actividadesActualizadas;
            registroActividades = actividadesActualizadas;
            console.log('✅ Actividades recargadas antes de abrir ficha técnica:', actividadesActualizadas.length);
        }

    } catch (error) {
        console.warn('⚠️ No se pudieron recargar equipos/actividades antes de abrir ficha, usando datos en memoria:', error);
    }

    const eq = window.equipos.find(e => String(e.id) === String(id));
    if (!eq) {
        console.error('❌ Equipo no encontrado:', id);
        return;
    }

    const detalle = document.getElementById('detalle-equipo');
    if (!detalle) {
        console.error('❌ Elemento detalle-equipo no encontrado');
        return;
    }

    const esNuevo = eq.tipo && window.tiposDeEquipo[eq.tipo];
    let contenidoEspecifico = '';

    if (esNuevo) {
        contenidoEspecifico = renderizarFichaTecnica(eq);
    } else {
        contenidoEspecifico = `
            <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0;">
                <h4 style="color: #2c3e50; margin-bottom: 10px;">📋 Información General</h4>
                <p><strong>Marca:</strong> ${eq.marca || 'No especificada'}</p>
                <p><strong>Área:</strong> ${eq.area}</p>
                <p><strong>Estado:</strong> ${eq.estado}</p>
            </div>
        `;
    }

    // ✅ Historial construido desde actividades actualizadas del servidor
    const actividadesEquipo = (window.registroActividades || [])
        .filter(a => String(a.equipoId) === String(eq.id))
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    const historialHTML = actividadesEquipo.length > 0
        ? actividadesEquipo.map((a) => `
            <div style="border-bottom: 1px solid #eee; padding: 10px; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <b style="font-size:12px; color:#0056b3;">${a.fecha}</b><br>
                    <span style="font-size:14px; color: #2c3e50;">${a.actividad}</span>
                </div>
            </div>
        `).join('')
        : '<p style="color:#64748b; padding:10px;">No hay registros aún.</p>';

    const codigoHTML = eq.codigo
        ? `<span style="background: #0056b3; color: white; padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: bold;">${eq.codigo}</span>`
        : '';

    const icono = esNuevo ? window.tiposDeEquipo[eq.tipo].icono : '🔧';

    const modalTitulo = document.getElementById('modal-titulo');
    if (modalTitulo) {
        modalTitulo.innerText = 'Ficha Técnica del Equipo';
    }

    detalle.innerHTML = `
        <div id="ficha-para-pdf" style="padding:10px; background:white;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                <h2 style="color:#0056b3; border-bottom:2px solid #0056b3; padding-bottom:10px; margin: 0; flex: 1;">
                    ${icono} ${eq.nombre}
                </h2>
                ${codigoHTML}
            </div>

            ${contenidoEspecifico}

            <h3 style="background:#f4f7f6; padding:8px; border-radius:5px; font-size:16px; margin-top: 20px; color: #1e293b;">
                Historial de Mantenimiento
            </h3>
            <div style="max-height:300px; overflow-y:auto;">
                ${historialHTML}
            </div>
        </div>

        <div style="display: flex; gap: 10px; margin-top: 20px;">

<button onclick="descargarHistorialPDF(${eq.id})"
                style="flex: 1; background:#27ae60; color:white; border:none; padding:12px; border-radius:8px; cursor:pointer; font-weight:bold;">
                📥 Descargar Historial (PDF)
            </button>
            <button onclick="cerrarFicha()"
                style="background:#6b7280; color:white; border:none; padding:12px 24px; border-radius:8px; cursor:pointer;">
                Cerrar
            </button>
        </div>
    `;

    const modal = document.getElementById('miModal');
    if (modal) {
        modal.style.display = "block";
    } else {
        console.error('❌ Modal miModal no encontrado');
    }
}

// Alias para compatibilidad con código antiguo
window.verDetalleEquipo = verDetalle;

function cerrarFicha() { 
    const modal = document.getElementById('miModal');
    if (modal) modal.style.display = "none"; 
}

function borrarEntradaHistorial() {
    alert('La eliminación directa desde la ficha técnica está temporalmente desactivada hasta conectar esta acción con actividades.json.');
}

// ============================================
// 9. EXPORTAR HISTORIAL A PDF
// ============================================

function descargarHistorialPDF(id) {
    const { jsPDF } = window.jspdf;
    if (!jsPDF) {
        alert("Error: Librería PDF no cargada");
        return;
    }

    const eq = window.equipos.find(e => String(e.id) === String(id));
    if (!eq) return;

    const actividadesEquipo = (window.registroActividades || [])
        .filter(a => String(a.equipoId) === String(eq.id))
        .sort((a, b) => new Date(a.fecha) - new Date(b.fecha));

    const doc = new jsPDF();

    doc.setFillColor(0, 86, 179);
    doc.rect(0, 0, 210, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("ALCOHOLES DEL CARIBE S.A.", 20, 25);

    doc.setTextColor(44, 62, 80);
    doc.setFontSize(16);
    doc.text(`HISTORIAL: ${eq.nombre}`, 20, 55);

    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text(`Código: ${eq.codigo || 'N/A'}`, 20, 65);
    doc.text(`Área: ${eq.area}`, 20, 72);
    doc.text(`Marca: ${eq.marca || 'N/A'}`, 20, 79);
    doc.text(`Fecha de generación: ${new Date().toLocaleDateString()}`, 140, 65);

    doc.line(20, 85, 190, 85);

    doc.setFont("helvetica", "bold");
    doc.text("FECHA", 20, 95);
    doc.text("DESCRIPCIÓN", 60, 95);
    doc.line(20, 98, 190, 98);

    doc.setFont("helvetica", "normal");
    let y = 105;

    if (actividadesEquipo.length === 0) {
        doc.text("No hay registros de mantenimiento.", 20, y);
    } else {
        actividadesEquipo.forEach((a) => {
            const splitAccion = doc.splitTextToSize(a.actividad, 125);
            doc.text(a.fecha, 20, y);
            doc.text(splitAccion, 60, y);
            y += (splitAccion.length * 7);
            if (y > 270) {
                doc.addPage();
                y = 20;
            }
        });
    }

    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text("Documento generado por Sistema GMAO", 105, 285, null, null, "center");

    doc.save(`Historial_${(eq.codigo || eq.nombre).replace(/[^a-z0-9]/gi, '_')}.pdf`);
}

// ============================================
// 10. BÚSQUEDA Y RESULTADOS GLOBALES
// ============================================

function renderizarResultadosBusqueda(equiposEncontrados, termino) {
    const contenedor = document.getElementById('contenedor-principal');
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    // Actualizar título
    if(titulo) titulo.innerText = 'Resultados de Búsqueda';
    if(subtitulo) subtitulo.innerText = `"${termino}" - ${equiposEncontrados.length} equipos encontrados`;
    
    // Calcular estadísticas
    const operativos = equiposEncontrados.filter(e => e.estado === 'Operativo').length;
    const mantenimiento = equiposEncontrados.filter(e => e.estado === 'Mantenimiento').length;
    const fueraServicio = equiposEncontrados.filter(e => e.estado === 'Fuera de Servicio').length;
    
    // Agrupar por área para mostrar secciones
    const equiposPorArea = {};
    equiposEncontrados.forEach(eq => {
        if (!equiposPorArea[eq.areaCodigo]) {
            equiposPorArea[eq.areaCodigo] = {
                nombre: eq.area,
                codigo: eq.areaCodigo,
                equipos: []
            };
        }
        equiposPorArea[eq.areaCodigo].equipos.push(eq);
    });
    
    let html = `
        <div class="dashboard-wrapper">
            <!-- Header de resultados -->
            <div style="padding: 0 24px 20px 24px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 15px;">
                    <div>
                        <button onclick="${window.areaActual ? `renderizarEquiposPorArea('${window.areaActual}')` : 'volverAEquipos()'}" 
                                style="background: #64748b; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 14px; display: flex; align-items: center; gap: 5px;">
                            ← ${window.areaActual ? 'Volver al Área' : 'Volver a Áreas'}
                        </button>
                        <h2 style="margin-top: 15px; color: white; font-size: 24px;">
                            🔍 Resultados: "${termino}"
                        </h2>
                        <p style="color: #94a3b8; font-size: 14px;">
                            ${equiposEncontrados.length} equipos en ${Object.keys(equiposPorArea).length} áreas
                        </p>
                    </div>
                    
                    <!-- Estadísticas rápidas -->
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                        <span style="background: #d1fae5; color: #065f46; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;">
                            ✅ ${operativos} Operativos
                        </span>
                        ${mantenimiento > 0 ? `
                            <span style="background: #fef3c7; color: #92400e; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;">
                                🔧 ${mantenimiento} Mantenimiento
                            </span>
                        ` : ''}
                        ${fueraServicio > 0 ? `
                            <span style="background: #fee2e2; color: #991b1b; padding: 8px 16px; border-radius: 20px; font-size: 14px; font-weight: 600;">
                                ⚠️ ${fueraServicio} Fuera de Servicio
                            </span>
                        ` : ''}
                    </div>
                </div>
            </div>
    `;
    
    // Si no hay resultados
    if (equiposEncontrados.length === 0) {
        html += `
            <div style="padding: 0 24px;">
                <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: #64748b; background: #1e293b; border-radius: 16px;">
                    <span style="font-size: 64px;">🔍</span>
                    <h3 style="margin-top: 20px; color: #94a3b8;">No se encontraron equipos</h3>
                    <p style="margin-top: 10px;">Intenta con otro término de búsqueda</p>
                    <button onclick="limpiarBusqueda()" style="margin-top: 20px; background: #3b82f6; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600;">
                        Limpiar Búsqueda
                    </button>
                </div>
            </div>
        </div>`;
        
        contenedor.innerHTML = html;
        return;
    }
    
    // Mostrar equipos agrupados por área
    Object.values(equiposPorArea).forEach(areaData => {
        const areaInfo = window.areasPlanta['area' + areaData.codigo];
        
        html += `
            <div style="padding: 0 24px; margin-bottom: 30px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <h3 style="color: white; font-size: 18px; display: flex; align-items: center; gap: 10px;">
                        ${areaInfo?.icono || '🏭'} ${areaData.nombre}
                        <span style="background: #3b82f6; color: white; padding: 4px 12px; border-radius: 12px; font-size: 12px;">
                            ${areaData.equipos.length} equipos
                        </span>
                    </h3>
                    <button onclick="entrarEnArea('${areaData.codigo}')" 
                            style="background: transparent; color: #3b82f6; border: 1px solid #3b82f6; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 12px;">
                        Ver Área Completa →
                    </button>
                </div>
                
                <div class="card-container">
        `;
        
        // Renderizar equipos de esta área
        areaData.equipos.forEach(e => {
            const esNuevo = e.tipo && window.tiposDeEquipo[e.tipo];
            const icono = esNuevo ? window.tiposDeEquipo[e.tipo].icono : '🔧';
            const codigo = e.codigo ? `<span style="background: #ecf0f1; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; color: #2c3e50; margin-left: 10px;">${e.codigo}</span>` : '';
            
            let borderColor = '#e74c3c';
            if (e.estado === 'Operativo') borderColor = '#27ae60';
            else if (e.estado === 'Mantenimiento') borderColor = '#f59e0b';
            
            const estadoClass = e.estado.toLowerCase().replace(/\s+/g, '-');
            
            let infoExtra = '';
            if (esNuevo) {
                infoExtra = renderizarInfoRapida(e);
            } else {
                infoExtra = `
                    <p style="font-size: 13px; color: #64748b; margin: 4px 0;"><strong>Marca:</strong> ${e.marca || 'N/A'}</p>
                `;
            }

            html += `
                <div class="card" style="border-left: 4px solid ${borderColor}; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.15)'" 
                     onmouseout="this.style.transform=''; this.style.boxShadow=''">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 10px;">
                        <span class="status-badge status-${estadoClass}">${e.estado}</span>
                        ${codigo}
                    </div>
                    <h3 style="margin: 10px 0; display: flex; align-items: center; gap: 8px; font-size: 16px; color: #1e293b;">
                        ${icono} ${e.nombre}
                    </h3>
                    ${infoExtra}
                    <button onclick="verDetalle(${e.id})" style="margin-top: 15px; width: 100%; padding: 10px; background: #3b82f6; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; transition: background 0.2s;"
                            onmouseover="this.style.background='#2563eb'" 
                            onmouseout="this.style.background='#3b82f6'">
                        📄 Ver Ficha Técnica
                    </button>
                </div>
            `;
        });
        
        html += `</div></div>`;
    });
    
    html += `</div>`;
    contenedor.innerHTML = html;
}

function limpiarBusqueda() {
    const buscador = document.getElementById('buscador');
    if (buscador) {
        buscador.value = '';
        buscador.focus();
    }
    
    // Si estamos en un área, volver a esa área. Si no, al dashboard
    if (window.areaActual) {
        renderizarEquiposPorArea(window.areaActual);
    } else {
        volverAEquipos();
    }
}

// ============================================
// 11. GUARDAR CAMBIOS (placeholder para futuro)
// ============================================

function guardarCambiosEquipo() {
    console.warn('guardarCambiosEquipo no implementado');
    alert('Función en desarrollo');
}

// ============================================
// EXPONER FUNCIONES GLOBALMENTE
// ============================================

window.renderizarAreas = renderizarAreas;
window.entrarEnArea = entrarEnArea;
window.volverAEquipos = volverAEquipos;
window.renderizarEquiposPorArea = renderizarEquiposPorArea;
window.renderizarEquipos = renderizarEquipos;
window.renderizarInfoRapida = renderizarInfoRapida;
window.renderizarFichaTecnica = renderizarFichaTecnica;
window.verDetalle = verDetalle;
window.cerrarFicha = cerrarFicha;
window.borrarEntradaHistorial = borrarEntradaHistorial;
window.descargarHistorialPDF = descargarHistorialPDF;
window.guardarCambiosEquipo = guardarCambiosEquipo;
window.renderizarResultadosBusqueda = renderizarResultadosBusqueda;
window.limpiarBusqueda = limpiarBusqueda;

console.log('✅ Módulo de Equipos (equipos.js) cargado correctamente');