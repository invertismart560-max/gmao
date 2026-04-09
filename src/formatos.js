// ============================================
// MÓDULO DE FORMATOS - GMAO Alcoholes del Caribe
// Separado del script.js principal para mejor mantenibilidad
// ============================================

// ==========================================
// 1. BASE DE DATOS DE FORMATOS
// ==========================================

const baseDeFormatos = {
    electricidad: [
        {
            id: 'elec-001',
            codigo: 'AC-FO-MN-005',
            nombre: 'Checklist de mantenimiento preventivo de los generadores eléctricos',
            descripcion: 'Formato de Checklist de mantenimiento preventivo de los generadores eléctricos.',
            archivo: 'formatos/Electricidad/AC-FO-MN-005.pdf',
            icono: '⚡',
            color: '#3b82f6',
        },
        {
            id: 'elec-002',
            codigo: 'AC-FO-MN-015',
            nombre: 'Inspección de los generadores',
            descripcion: 'Formato de Inspección de los generadores.',
            archivo: 'formatos/Electricidad/AC-FO-MN-015.pdf',
            icono: '🔋',
            color: '#3b82f6',
        },
        {
            id: 'elec-003',
            codigo: 'AC-FO-MN-016',
            nombre: 'Rutina de medición de intensidades de corriente de los motores eléctricos',
            descripcion: 'Formato de Rutina de medición de intensidades de corriente de los motores eléctricos.',
            archivo: 'formatos/Electricidad/AC-FO-MN-016.pdf',
            icono: '⚙',
            color: '#3b82f6',
        },
        {
            id: 'elec-004',
            codigo: 'AC-FO-MN-019',
            nombre: 'Inspección de fotoceldas y luminaria de planta',
            descripcion: 'Formato de Inspección de fotoceldas y luminaria de planta.',
            archivo: 'formatos/Electricidad/AC-FO-MN-019.pdf',
            icono: '💡',
            color: '#3b82f6',
        },
        {
            id: 'elec-005',
            codigo: 'AC-FO-MN-030',
            nombre: 'Registro de inspección de instrumentación de procesos',
            descripcion: 'Formato de Registro de inspección de instrumentación de procesos.',
            archivo: 'formatos/Electricidad/AC-FO-MN-030.pdf',
            icono: '🛢️',
            color: '#3b82f6',
        },
        {
            id: 'elec-006',
            codigo: 'AC-FO-MN-018',
            nombre: 'Inspección de temperatura de los tableros eléctricos de planta',
            descripcion: 'Formato de Inspección de temperatura de los tableros eléctricos de planta.',
            archivo: 'formatos/Electricidad/AC-FO-MN-018.pdf',
            icono: '🌡️',
            color: '#3b82f6',
        },
    ],
    mecanica: [
        {
            id: 'mec-001',
            codigo: 'AC-FO-MN-008',
            nombre: 'Lubricación de Equipos Rotativos',
            descripcion: 'Formato de lubricación de bombas, motores, acoples y cajas reductoras. Incluye todas las áreas de planta.',
            archivo: 'formatos/mecanica/AC-FO-MN-008.pdf',
            icono: '🛢️',
            color: '#3b82f6',
        },
        {
            id: 'mec-002',
            codigo: 'AC-FO-MN-017',
            nombre: 'Inspección mecánica de Equipos Rotativos',
            descripcion: 'Formato de Inspección mecánica de equipos rotativos',
            archivo: 'formatos/mecanica/AC-FO-MN-017.pdf',
            icono: '🔧',
            color: '#3b82f6',
        },
        {
            id: 'mec-003',
            codigo: 'AC-FO-MN-031',
            nombre: 'Inspección de cisterna de uso interno',
            descripcion: 'Formato de Inspección de cisterna de uso interno',
            archivo: 'formatos/mecanica/AC-FO-MN-031.pdf',
            icono: '🚰',
            color: '#3b82f6',
        },
    ],
    otros: [
        {
            id: 'gen-001',
            codigo: 'AC-FO-MN-007',
            nombre: 'Control de Botellones',
            descripcion: 'Formato de Control de Botellones',
            archivo: 'formatos/otros/AC-FO-MN-007.pdf',
            icono: '🍶',
            color: '#3b82f6',
        },
        {
            id: 'gen-002',
            codigo: 'AC-FO-MN-020',
            nombre: 'Limpieza de filtros de los aires acondicionados de CACSA',
            descripcion: 'Formato de Limpieza de filtros de los aires acondicionados de CACSA',
            archivo: 'formatos/otros/AC-FO-MN-020.pdf',
            icono: '❄️',
            color: '#3b82f6',
        },
        {
            id: 'gen-003',
            codigo: 'AC-FO-MN-022',
            nombre: 'Conformidad de trabajos de limpieza',
            descripcion: 'Formato de Conformidad de trabajos de limpieza',
            archivo: 'formatos/otros/AC-FO-MN-022.pdf',
            icono: '✨',
            color: '#3b82f6',
        },
    ],
    inspecciones: []
};

// ==========================================
// 2. FUNCIONES PRINCIPALES DE NAVEGACIÓN
// ==========================================

function renderizarCronogramaFormatos() {
    const contenedor = document.getElementById('contenedor-principal');
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if(titulo) titulo.innerText = 'Formatos';
    if(subtitulo) subtitulo.innerText = 'GESTIÓN DE FORMATOS Y CHECKLISTS';
    
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    
    // Contar formatos por categoría
    const countElectricidad = baseDeFormatos.electricidad?.length || 0;
    const countMecanica = baseDeFormatos.mecanica?.length || 0;
    const countOtros = baseDeFormatos.otros?.length || 0;
    const countInspecciones = baseDeFormatos.inspecciones?.length || 0;
    
    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <!-- Botón volver -->
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding: 0 24px;">
                <button onclick="renderizarDashboard()" style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                    ← Volver al Dashboard
                </button>
                <h2 style="color: white; margin: 0;">Biblioteca de Formatos</h2>
                <div style="width: 100px;"></div>
            </div>
            
            <!-- Grid de 4 tarjetas -->
            <div class="kpi-grid" style="grid-template-columns: repeat(4, 1fr); max-width: 1200px; margin: 0 auto; padding: 0 24px;">
                
                <!-- Tarjeta Electricidad -->
                <div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; min-height: 220px; display: flex; flex-direction: column; justify-content: center; align-items: center; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border: 2px solid #f59e0b;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 15px 30px rgba(245, 158, 11, 0.3)'" 
                     onmouseout="this.style.transform=''; this.style.boxShadow=''"
                     onclick="verFormatosElectricidad()">
                    <div style="font-size: 64px; margin-bottom: 20px;">⚡</div>
                    <h3 style="color: #92400e; font-size: 22px; margin-bottom: 10px; font-weight: 700;">Formatos Electricidad</h3>
                    <p style="color: #a16207; font-size: 14px; text-align: center; padding: 0 20px;">
                        Checklists de mantenimiento eléctrico, pruebas de aislamiento, conexiones y tableros
                    </p>
                    <span style="background: #f59e0b; color: white; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 15px;">
                        ${countElectricidad} formato${countElectricidad !== 1 ? 's' : ''}
                    </span>
                </div>

                <!-- Tarjeta Mecánica -->
                <div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; min-height: 220px; display: flex; flex-direction: column; justify-content: center; align-items: center; background: linear-gradient(135deg, #dbeafe 0%, #93c5fd 100%); border: 2px solid #3b82f6;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 15px 30px rgba(59, 130, 246, 0.3)'" 
                     onmouseout="this.style.transform=''; this.style.boxShadow=''"
                     onclick="verFormatosMecanica()">
                    <div style="font-size: 64px; margin-bottom: 20px;">⚙️</div>
                    <h3 style="color: #1e40af; font-size: 22px; margin-bottom: 10px; font-weight: 700;">Formatos Mecánica</h3>
                    <p style="color: #1e3a8a; font-size: 14px; text-align: center; padding: 0 20px;">
                        Lubricación, alineación, vibraciones, sellos mecánicos y rodamientos
                    </p>
                    <span style="background: #3b82f6; color: white; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 15px;">
                        ${countMecanica} formato${countMecanica !== 1 ? 's' : ''}
                    </span>
                </div>

                <!-- Tarjeta Otros -->
                <div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; min-height: 220px; display: flex; flex-direction: column; justify-content: center; align-items: center; background: linear-gradient(135deg, #f3f4f6 0%, #d1d5db 100%); border: 2px solid #6b7280;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 15px 30px rgba(107, 114, 128, 0.3)'" 
                     onmouseout="this.style.transform=''; this.style.boxShadow=''"
                     onclick="verFormatosOtros()">
                    <div style="font-size: 64px; margin-bottom: 20px;">📋</div>
                    <h3 style="color: #374151; font-size: 22px; margin-bottom: 10px; font-weight: 700;">Formatos Otros</h3>
                    <p style="color: #4b5563; font-size: 14px; text-align: center; padding: 0 20px;">
                    limpieza y formatos generales
                    </p>
                    <span style="background: #6b7280; color: white; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 15px;">
                        ${countOtros} formato${countOtros !== 1 ? 's' : ''}
                    </span>
                </div>

                <!-- Tarjeta Inspecciones -->
                <div class="card" style="cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; min-height: 220px; display: flex; flex-direction: column; justify-content: center; align-items: center; background: linear-gradient(135deg, #d1fae5 0%, #6ee7b7 100%); border: 2px solid #10b981;" 
                     onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 15px 30px rgba(16, 185, 129, 0.3)'" 
                     onmouseout="this.style.transform=''; this.style.boxShadow=''"
                     onclick="verFormatosInspecciones()">
                    <div style="font-size: 64px; margin-bottom: 20px;">🔍</div>
                    <h3 style="color: #065f46; font-size: 22px; margin-bottom: 10px; font-weight: 700;">Formatos Inspecciones</h3>
                    <p style="color: #047857; font-size: 14px; text-align: center; padding: 0 20px;">
                        Checklists de inspección visual, rutinaria, por área y equipos críticos
                    </p>
                    <span style="background: #10b981; color: white; padding: 8px 16px; border-radius: 20px; font-size: 12px; font-weight: bold; margin-top: 15px;">
                        ${countInspecciones} formato${countInspecciones !== 1 ? 's' : ''}
                    </span>
                </div>

            </div>
        </div>
    `;
}

// ==========================================
// 3. FUNCIONES DE NAVEGACIÓN POR CATEGORÍA
// ==========================================

function verFormatosElectricidad() {
    renderizarVistaFormatos('electricidad', 'Formatos de Electricidad', 'CHECKLISTS Y FORMATOS ELÉCTRICOS');
}

function verFormatosMecanica() {
    renderizarVistaFormatos('mecanica', 'Formatos de Mecánica', 'CHECKLISTS Y FORMATOS MECÁNICOS');
}

function verFormatosOtros() {
    renderizarVistaFormatos('otros', 'Otros Formatos', 'FORMATOS GENERALES Y ESPECIALIZADOS');
}

function verFormatosInspecciones() {
    renderizarVistaFormatos('inspecciones', 'Formatos de Inspecciones', 'CHECKLISTS DE INSPECCIÓN VISUAL Y RUTINARIA');
}

// ==========================================
// 4. RENDERIZADO DE VISTA DE FORMATOS
// ==========================================

function renderizarVistaFormatos(categoria, tituloPagina, subtituloPagina) {
    const contenedor = document.getElementById('contenedor-principal');
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if(titulo) titulo.innerText = tituloPagina;
    if(subtitulo) subtitulo.innerText = subtituloPagina;
    
    const formatos = baseDeFormatos[categoria] || [];
    
    let tarjetasHTML = '';
    
    if (formatos.length === 0) {
        tarjetasHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: #64748b; background: #1e293b; border-radius: 16px;">
                <span style="font-size: 64px;">📭</span>
                <h3 style="margin-top: 20px; color: #94a3b8;">No hay formatos disponibles</h3>
                <p>Agrega los archivos PDF a la carpeta formatos/${categoria}/</p>
            </div>
        `;
    } else {
        tarjetasHTML = formatos.map(fmt => `
            <div class="card" style="border-top: 4px solid ${fmt.color}; transition: transform 0.2s, box-shadow 0.2s;" 
                 onmouseover="this.style.transform='translateY(-5px)'; this.style.boxShadow='0 10px 25px rgba(0,0,0,0.15)'" 
                 onmouseout="this.style.transform=''; this.style.boxShadow=''">
                
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                    <span style="font-size: 48px;">${fmt.icono}</span>
                    <div style="text-align: right;">
                        <span style="background: ${fmt.color}; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; display: block; margin-bottom: 4px;">
                            ${fmt.codigo}
                        </span>
                    </div>
                </div>
                
                <h3 style="color: #1e293b; font-size: 18px; margin-bottom: 10px;">
                    ${fmt.nombre}
                </h3>
                
                <p style="color: #64748b; font-size: 14px; margin-bottom: 20px; line-height: 1.5;">
                    ${fmt.descripcion}
                </p>
                
                <div style="display: flex; gap: 10px;">
                    <a href="${fmt.archivo}" 
                       download="${fmt.codigo}.pdf"
                       style="flex: 1; background: ${fmt.color}; color: white; border: none; padding: 12px; border-radius: 8px; cursor: pointer; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px; text-decoration: none;">
                        ⬇️ Descargar
                    </a>
                    <a href="${fmt.archivo}" 
                       target="_blank"
                       style="background: #f3f4f6; color: #374151; border: 1px solid #d1d5db; padding: 12px; border-radius: 8px; cursor: pointer; font-weight: 600; display: flex; align-items: center; justify-content: center; text-decoration: none;">
                        👁️
                    </a>
                </div>
            </div>
        `).join('');
    }
    
    contenedor.innerHTML = `
        <div class="dashboard-wrapper">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; padding: 0 24px;">
                <button onclick="renderizarCronogramaFormatos()" 
                        style="background: #64748b; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
                    ← Volver a Formatos
                </button>
            </div>
            <div class="card-container" style="padding: 0 24px;">
                ${tarjetasHTML}
            </div>
        </div>
    `;
}

// ==========================================
// 5. FUNCIONES AUXILIARES
// ==========================================

function obtenerContadorFormatos(categoria) {
    if (categoria && baseDeFormatos[categoria]) {
        return baseDeFormatos[categoria].length;
    }
    return 0;
}

// ==========================================
// 6. EXPONER FUNCIONES GLOBALMENTE
// ==========================================

window.baseDeFormatos = baseDeFormatos;
window.renderizarCronogramaFormatos = renderizarCronogramaFormatos;
window.verFormatosElectricidad = verFormatosElectricidad;
window.verFormatosMecanica = verFormatosMecanica;
window.verFormatosOtros = verFormatosOtros;
window.verFormatosInspecciones = verFormatosInspecciones;
window.renderizarVistaFormatos = renderizarVistaFormatos;
window.obtenerContadorFormatos = obtenerContadorFormatos;

console.log('✅ Módulo de Formatos cargado correctamente');