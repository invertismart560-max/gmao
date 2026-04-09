// ============================================
// ORGANIGRAMA.JS - Módulo de Organigrama Interactivo
// Alcoholes del Caribe S.A. - Sistema GMAO
// 
// Este módulo reemplaza la función renderizarPersonal() 
// del script principal sin crear conflictos de nombres
// ============================================

// Namespace para evitar conflictos globales
const OrgChartApp = {
    // Datos locales (se cargan desde datos.json)
    personalData: [],
    
    // Empleado seleccionado actualmente
    empleadoSeleccionado: null,
    
    // ============================================
    // CONFIGURACIÓN DE ESTRUCTURA ORGANIZACIONAL
    // Jerarquía: Gerente → Planificador → Supervisores → Categorías → Técnicos
    // ============================================
    
    estructuraOrganigrama: {
        id: "T025",                    // NIVEL 1: Gerente de Mantenimiento
        nivel: 1,
        hijos: [
            {
                id: "T009",            // NIVEL 2: Planificador de Mantenimiento
                nivel: 2,
                hijos: [               // NIVEL 3: Los 3 Supervisores
                    {
                        id: "T001",    // Supervisor de Mecánica y Servicios Generales
                        nivel: 3,
                        hijos: [       // NIVEL 4: Categorías
                            {
                                categoria: "Mecánicos",
                                nivel: 4,
                                miembros: ["T003", "T006", "T018", "T020"]
                            },
                            {
                                categoria: "Servicios Generales",
                                nivel: 4,
                                miembros: ["T011", "T021", "T022", "T024", "T019"]
                            }
                        ]
                    },
                    {
                        id: "T012",    // Supervisor de Soldadura e Infraestructura
                        nivel: 3,
                        hijos: [       // NIVEL 4: Categorías
                            {
                                categoria: "Tornero",
                                nivel: 4,
                                miembros: ["T017"]
                            },
                            {
                                categoria: "Soldador",
                                nivel: 4,
                                miembros: ["T004"]
                            },
                            {
                                categoria: "Ayudante",
                                nivel: 4,
                                miembros: ["T023"]
                            }
                        ]
                    },
                    {
                        id: "T016",    // Supervisor de Electricidad e Instrumentación
                        nivel: 3,
                        hijos: [       // NIVEL 4: Categorías
                            {
                                categoria: "Electricistas",
                                nivel: 4,
                                miembros: ["T002", "T007", "T010", "T013", "T015"]
                            },
                            {
                                categoria: "Instrumentistas",
                                nivel: 4,
                                miembros: ["T005", "T014"]
                            }
                        ]
                    }
                ]
            }
        ]
    },

    // ============================================
    // FUNCIONES DE UTILIDAD (privadas)
    // ============================================

    /**
     * Obtiene avatar emoji según el cargo del empleado
     */
    _getAvatar: function(cargo) {
        if (!cargo) return '👤';
        
        const cargoLower = cargo.toLowerCase();
        
        if (cargoLower.includes('gerente')) return '👔';
        if (cargoLower.includes('supervisor')) return '👨‍💼';
        if (cargoLower.includes('planificador')) return '🗓️';
        if (cargoLower.includes('mecanico industrial')) return '🔧';
        if (cargoLower.includes('auxiliar de mecanica')) return '🔧';
        if (cargoLower.includes('mecanico')) return '🔧';
        if (cargoLower.includes('electromecanico')) return '⚡';
        if (cargoLower.includes('electricista')) return '⚡';
        if (cargoLower.includes('instrumentista')) return '📟';
        if (cargoLower.includes('auxiliar de instrumentación')) return '🎛️';
        if (cargoLower.includes('soldador')) return '👩‍🏭';
        if (cargoLower.includes('tornero')) return '🔩';
        if (cargoLower.includes('operador')) return '👷';
        if (cargoLower.includes('ayudante')) return '🔨';
        
        return '👤';
    },

    /**
     * Obtiene color según el turno de trabajo
     */
    _getTurnoColor: function(turno) {
        const colores = {
            'Diario': '#10b981',
            'Turno 1': '#3b82f6',
            'Turno 2': '#8b5cf6',
            'Turno 3': '#f59e0b',
            'Turno 4': '#ef4444'
        };
        return colores[turno] || '#64748b';
    },

    /**
     * Busca un empleado por su ID
     */
    _findEmpleado: function(id) {
        return this.personalData.find(p => p.id === id);
    },

    /**
     * Formatea fecha de yyyy-mm-dd a formato legible
     */
    _formatFecha: function(fechaStr) {
        if (!fechaStr) return 'No especificada';
        
        try {
            const fecha = new Date(fechaStr);
            if (isNaN(fecha.getTime())) return fechaStr;
            
            return fecha.toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch (e) {
            return fechaStr;
        }
    },

    /**
     * Formatea número de cédula con puntos
     */
    _formatCedula: function(cedula) {
        if (!cedula || cedula === 0) return '';
        
        const cedulaStr = cedula.toString();
        if (cedulaStr.length <= 8) {
            return cedulaStr.replace(/(\d{1,2})(\d{3})(\d{3})/, '$1.$2.$3');
        }
        return cedulaStr;
    },

    // ============================================
    // RENDERIZADO DEL ORGANIGRAMA
    // ============================================

    /**
     * Crea el HTML de un nodo de empleado (SIN AVATAR, más compacto)
     */
    /**
 * Crea el HTML de un nodo de empleado (SIN AVATAR, más compacto)
 */
_crearNodoEmpleado: function(id, nivel, esSupervisor = false) {
    const emp = this._findEmpleado(id);
    if (!emp) {
        console.warn(`Empleado ${id} no encontrado en datos`);
        return '';
    }
    
    const colorTurno = this._getTurnoColor(emp.turno);
    const cedulaFormateada = this._formatCedula(emp.cedula);
    
    // Si es supervisor, agregar botón de desplegar (con stopPropagation para no abrir modal)
    const botonDesplegar = esSupervisor ? 
        `<button class="org-toggle-btn" onclick="event.stopPropagation(); OrgChartApp.toggleCategorias(event, '${id}')" data-supervisor="${id}">
            Ver equipo ▼
         </button>` : '';
    
    return `
        <div class="org-node org-level-${nivel}" onclick="OrgChartApp.mostrarDetalleEmpleado('${id}')" data-id="${id}">
            <div class="org-node-content" style="--turno-color: ${colorTurno}">
                <span class="org-node-badge">${emp.id}</span>
                <div class="org-node-name">${emp.nombre}</div>
                <div class="org-node-role">${emp.cargo}</div>
                ${cedulaFormateada ? `<div class="org-node-meta">${cedulaFormateada}</div>` : ''}
            </div>
            ${botonDesplegar}
        </div>
    `;
},

    /**
     * Alternar visibilidad de categorías
     */
    toggleCategorias: function(event, supervisorId) {
        event.stopPropagation();
        
        const btn = event.currentTarget;
        const container = document.getElementById(`supervisor-container-${supervisorId}`);
        
        if (!container) return;
        
        const isActive = container.classList.contains('active');
        
        // Cerrar todos los demás (opcional - para tener solo uno abierto a la vez)
        document.querySelectorAll('.org-branches-container.active').forEach(c => {
            if (c !== container) {
                c.classList.remove('active');
                const otherBtn = document.querySelector(`button[data-supervisor="${c.dataset.supervisor}"]`);
                if (otherBtn) otherBtn.innerHTML = 'Ver equipo ▼';
            }
        });
        
        // Toggle actual
        if (isActive) {
            container.classList.remove('active');
            btn.innerHTML = 'Ver equipo ▼';
        } else {
            container.classList.add('active');
            btn.innerHTML = 'Ocultar equipo ▲';
        }
    },

    /**
     * Crea el HTML de una categoría con sus técnicos
     */
    _crearCategoria: function(categoriaData) {
        const miembrosHTML = categoriaData.miembros.map(id => {
            const emp = this._findEmpleado(id);
            if (!emp) return '';
            
            return `
                <div class="org-tech-card" onclick="OrgChartApp.mostrarDetalleEmpleado('${id}')" data-id="${id}">
                    <div class="org-tech-name">${emp.nombre}</div>
                    <div class="org-tech-role">${emp.cargo}</div>
                </div>
            `;
        }).join('');
        
        return `
            <div class="org-branch">
                <div class="org-category-label">${categoriaData.categoria}</div>
                <div class="org-tech-grid">
                    ${miembrosHTML}
                </div>
            </div>
        `;
    },

    /**
     * Renderiza el organigrama completo
     */
    renderizar: function() {
        const contenedor = document.getElementById('contenedor-principal');
        if (!contenedor) {
            console.error('No se encontró contenedor-principal');
            return;
        }
        
        // Si no hay datos, mostrar mensaje de carga
        if (!this.personalData || this.personalData.length === 0) {
            contenedor.innerHTML = `
                <div class="org-loading">
                    <div class="org-spinner"></div>
                    <p>Cargando datos del personal...</p>
                </div>
            `;
            return;
        }
        
        // Construir HTML del organigrama
        let html = `
            <div class="org-container">
                <div class="org-chart">
                    <!-- NIVEL 1: Gerente -->
                    ${this._crearNodoEmpleado(this.estructuraOrganigrama.id, 1)}
                    
                    <div class="org-connector-v"></div>
                    
                    <!-- NIVEL 2: Planificador -->
                    ${this._crearNodoEmpleado(this.estructuraOrganigrama.hijos[0].id, 2)}
                    
                    <div class="org-connector-v"></div>
                    
                    <!-- NIVEL 3: Supervisores -->
                    <div class="org-supervisor-row">
        `;
        
        const supervisores = this.estructuraOrganigrama.hijos[0].hijos;
        
        supervisores.forEach((supervisor, index) => {
            html += `
                <div class="org-supervisor-col">
                    ${this._crearNodoEmpleado(supervisor.id, 3, true)}
                    
                    <!-- Contenedor desplegable de categorías -->
                    <div class="org-branches-container" id="supervisor-container-${supervisor.id}" data-supervisor="${supervisor.id}">
            `;
            
            if (supervisor.hijos && supervisor.hijos.length > 0) {
                supervisor.hijos.forEach(cat => {
                    html += this._crearCategoria(cat);
                });
            }
            
            html += `
                    </div>
                </div>
            `;
            
            if (index < supervisores.length - 1) {
                html += `<div class="org-connector-h"></div>`;
            }
        });
        
        html += `
                    </div>
                </div>
            </div>
            
            <!-- Modal para detalle de empleado -->
            <div id="org-modal" class="org-modal" onclick="OrgChartApp.cerrarModal(event)">
                <div class="org-modal-content" onclick="event.stopPropagation()">
                    <button class="org-modal-close" onclick="OrgChartApp.cerrarModal()">×</button>
                    <div id="org-modal-body"></div>
                </div>
            </div>
        `;
        
        contenedor.innerHTML = html;
        
        // Agregar CSS dinámicamente si no existe
        this._injectStyles();
    },

    // ============================================
    // MODAL DE DETALLE DE EMPLEADO
    // ============================================

    /**
     * Muestra el modal con los detalles completos del empleado
     */
    mostrarDetalleEmpleado: function(id) {
        const emp = this._findEmpleado(id);
        if (!emp) return;
        
        this.empleadoSeleccionado = emp;
        
        const modal = document.getElementById('org-modal');
        const modalBody = document.getElementById('org-modal-body');
        
        const avatar = this._getAvatar(emp.cargo);
        const colorTurno = this._getTurnoColor(emp.turno);
        const fechaFormateada = this._formatFecha(emp['fecha de ingreso']);
        const cedulaFormateada = this._formatCedula(emp.cedula);
        
        modalBody.innerHTML = `
            <div class="org-modal-header">
                <div class="org-modal-avatar" style="--turno-color: ${colorTurno}">${avatar}</div>
                <div class="org-modal-badge">${emp.id}</div>
                <h2 class="org-modal-name">${emp.nombre}</h2>
                <p class="org-modal-role">${emp.cargo}</p>
            </div>
            
            <div class="org-modal-info">
                ${cedulaFormateada ? `
                    <div class="org-info-item">
                        <span class="org-info-icon">🪪</span>
                        <div>
                            <div class="org-info-label">Cédula</div>
                            <div class="org-info-value">${cedulaFormateada}</div>
                        </div>
                    </div>
                ` : ''}
                
                ${emp.telefono ? `
                    <div class="org-info-item">
                        <span class="org-info-icon">📞</span>
                        <div>
                            <div class="org-info-label">Teléfono</div>
                            <div class="org-info-value">${emp.telefono}</div>
                        </div>
                    </div>
                ` : ''}
                
                <div class="org-info-item">
                    <span class="org-info-icon">🕐</span>
                    <div>
                        <div class="org-info-label">Turno</div>
                        <div class="org-info-value" style="color: ${colorTurno}">${emp.turno}</div>
                    </div>
                </div>
                
                ${emp['fecha de ingreso'] ? `
                    <div class="org-info-item">
                        <span class="org-info-icon">📅</span>
                        <div>
                            <div class="org-info-label">Fecha de Ingreso</div>
                            <div class="org-info-value">${fechaFormateada}</div>
                        </div>
                    </div>
                ` : ''}
                
                ${emp.email ? `
                    <div class="org-info-item">
                        <span class="org-info-icon">📧</span>
                        <div>
                            <div class="org-info-label">Correo</div>
                            <div class="org-info-value" style="font-size: 14px;">${emp.email}</div>
                        </div>
                    </div>
                ` : ''}
            </div>
            
            <div class="org-modal-actions">
                <button class="org-btn org-btn-primary" onclick="OrgChartApp.imprimirFicha()">
                    🖨️ Imprimir Ficha
                </button>
                <button class="org-btn org-btn-secondary" onclick="OrgChartApp.cerrarModal()">
                    Cerrar
                </button>
            </div>
        `;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    /**
     * Cierra el modal
     */
    cerrarModal: function(event) {
        if (!event || event.target.id === 'org-modal') {
            const modal = document.getElementById('org-modal');
            if (modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    },

    // ============================================
    // EXPORTACIÓN E IMPRESIÓN
    // ============================================

    /**
     * Genera PDF de la ficha del empleado seleccionado
     */
    imprimirFicha: function() {
        if (!this.empleadoSeleccionado || typeof window.jspdf === 'undefined') {
            alert('No se puede generar el PDF. Verifique que jsPDF esté cargado.');
            return;
        }
        
        const { jsPDF } = window.jspdf;
        const emp = this.empleadoSeleccionado;
        
        const doc = new jsPDF();
        
        // Header
        doc.setFillColor(15, 23, 42);
        doc.rect(0, 0, 210, 40, 'F');
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(18);
        doc.setFont("helvetica", "bold");
        doc.text("ALCOHOLES DEL CARIBE S.A.", 20, 25);
        doc.setFontSize(12);
        doc.text("FICHA DEL EMPLEADO", 20, 35);
        
        // Info del empleado
        doc.setTextColor(44, 62, 80);
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.text(emp.nombre, 20, 60);
        
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        
        let y = 75;
        doc.text(`ID: ${emp.id}`, 20, y);
        y += 10;
        doc.text(`Cargo: ${emp.cargo}`, 20, y);
        y += 10;
        doc.text(`Turno: ${emp.turno}`, 20, y);
        
        if (emp.cedula) {
            y += 10;
            doc.text(`Cédula: ${emp.cedula}`, 20, y);
        }
        if (emp.telefono) {
            y += 10;
            doc.text(`Teléfono: ${emp.telefono}`, 20, y);
        }
        if (emp['fecha de ingreso']) {
            y += 10;
            doc.text(`Fecha de Ingreso: ${emp['fecha de ingreso']}`, 20, y);
        }
        if (emp.email) {
            y += 10;
            doc.text(`Email: ${emp.email}`, 20, y);
        }
        
        // Footer
        doc.setFontSize(9);
        doc.setTextColor(150);
        doc.text("Documento generado por Sistema GMAO - Alcoholes del Caribe S.A.", 105, 290, null, null, "center");
        
        const nombreArchivo = `Ficha_${emp.nombre.replace(/\s+/g, '_')}_${emp.id}.pdf`;
        doc.save(nombreArchivo);
    },

    // ============================================
    // CARGA DE DATOS
    // ============================================

    /**
     * Carga los datos desde datos.json
     */
    cargarDatos: async function() {
        try {
            const response = await fetch('datos/datos.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Extraer array de personal del JSON
            if (Array.isArray(data)) {
                this.personalData = data;
            } else if (data.personal && Array.isArray(data.personal)) {
                this.personalData = data.personal;
            } else {
                for (let key in data) {
                    if (Array.isArray(data[key]) && data[key].length > 0 && data[key][0].id) {
                        this.personalData = data[key];
                        break;
                    }
                }
            }
            
            console.log(`✅ Organigrama: ${this.personalData.length} empleados cargados`);
            
            // Renderizar una vez cargados los datos
            this.renderizar();
            
        } catch (error) {
            console.error('Error cargando datos:', error);
            
            // Fallback a window.personal si existe
            if (window.personal && Array.isArray(window.personal)) {
                console.log('Usando datos de window.personal como fallback');
                this.personalData = window.personal;
                this.renderizar();
            } else {
                const contenedor = document.getElementById('contenedor-principal');
                if (contenedor) {
                    contenedor.innerHTML = `
                        <div class="org-error">
                            <span style="font-size: 48px;">⚠️</span>
                            <h3>Error al cargar datos</h3>
                            <p>No se pudo cargar el archivo datos/datos.json</p>
                            <button onclick="location.reload()" class="org-btn org-btn-primary" style="margin-top: 20px;">
                                Reintentar
                            </button>
                        </div>
                    `;
                }
            }
        }
    },

    // ============================================
    // INYECCIÓN DE ESTILOS CSS
    // ============================================

    _injectStyles: function() {
        if (document.getElementById('org-chart-styles')) return;
        
        const styles = document.createElement('style');
        styles.id = 'org-chart-styles';
        styles.textContent = `
            /* ============================================
               ORGANIGRAMA STYLES - VERSIÓN COMPACTA Y DESPLEGABLE
               ============================================ */
            
            .org-container {
                padding: 20px;
                min-height: calc(100vh - 200px);
                background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
                overflow-x: auto;
            }
            
            .org-chart {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 20px;
                min-width: 900px;
                padding-bottom: 40px;
            }
            
            /* Nodos principales - COMPACTOS, SIN AVATAR */
            .org-node {
                position: relative;
                animation: orgFadeIn 0.5s ease forwards;
                opacity: 0;
                cursor: pointer;
            }
            
            @keyframes orgFadeIn {
                from { opacity: 0; transform: translateY(15px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .org-level-1 { animation-delay: 0.1s; }
            .org-level-2 { animation-delay: 0.15s; }
            .org-level-3 { animation-delay: 0.2s; }
            
            .org-node-content {
                background: linear-gradient(145deg, #1e293b 0%, #0f172a 100%);
                border: 2px solid var(--turno-color, #3b82f6);
                border-radius: 10px;
                padding: 12px 15px;
                width: 180px;                    /* Ancho fijo */
                min-width: 180px;
                max-width: 180px;
                text-align: center;
                position: relative;
                cursor: pointer;
                box-shadow: 0 4px 15px rgba(0,0,0,0.3);
                transition: all 0.3s ease;
                }
            
            .org-node-content:hover {
                transform: translateY(-3px);
                box-shadow: 0 8px 25px rgba(0,0,0,0.4), 0 0 20px var(--turno-color, #3b82f6)30;
            }
            
            .org-node-badge {
                position: absolute;
                top: -8px;
                right: -8px;
                background: var(--turno-color, #3b82f6);
                color: white;
                padding: 2px 8px;
                border-radius: 10px;
                font-size: 10px;
                font-weight: bold;
            }
            
            .org-node-name {
                font-size: 13px;
                font-weight: 700;
                color: #f8fafc;
                margin-bottom: 4px;
                white-space: nowrap;           /* No saltar línea */
                overflow: hidden;              /* Ocultar desbordamiento */
                text-overflow: ellipsis;       /* "..." si es muy largo */
                max-width: 100%;
                line-height: 1.2;
            }
            
            .org-node-role {
                font-size: 10px;
                color: var(--turno-color, #60a5fa);
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                line-height: 1.2;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                max-width: 100%;
            }
            
            .org-node-meta {
                font-size: 10px;
                color: #64748b;
                margin-top: 4px;
            }
            
            /* Botón desplegable */
            .org-toggle-btn {
                background: linear-gradient(90deg, #3b82f6, #6366f1);
                color: white;
                border: none;
                padding: 6px 16px;
                border-radius: 20px;
                font-size: 11px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: 8px;
                transition: all 0.3s ease;
                margin-top: 8px;
                width: 100%;
                justify-content: center;
                position: relative;
                z-index: 10;
            }
            
            .org-toggle-btn:hover {
                transform: scale(1.05);
                box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
            }
            
            /* Conectores */
            .org-connector-v {
                width: 2px;
                height: 25px;
                background: linear-gradient(to bottom, #3b82f6, #475569);
                position: relative;
            }
            
            .org-connector-v::after {
                content: '';
                position: absolute;
                bottom: -3px;
                left: 50%;
                transform: translateX(-50%);
                width: 6px;
                height: 6px;
                background: #3b82f6;
                border-radius: 50%;
            }
            
            .org-connector-h {
                width: 30px;
                height: 2px;
                background: linear-gradient(90deg, #3b82f6, #475569);
                align-self: flex-start;
                margin-top: 40px;
            }
            
            /* Layout de supervisores */
            .org-supervisor-row {
                display: flex;
                gap: 20px;
                align-items: flex-start;
                justify-content: center;       /* Centrar las 3 columnas */
                position: relative;
                width: 100%;
            }
            
            .org-supervisor-col {
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 15px;
                width: 200px;                  /* Ancho fijo igual para todas */
                min-width: 200px;
                max-width: 200px;
                flex: 0 0 200px;               /* No crecer, no encoger */
            }
            
            /* Contenedor desplegable */
            .org-branches-container {
                display: none;
                flex-direction: column;
                gap: 10px;
                width: 100%;
                animation: orgSlideDown 0.3s ease;
            }
            
            .org-branches-container.active {
                display: flex;
            }
            
            @keyframes orgSlideDown {
                from { opacity: 0; transform: translateY(-10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            /* Rama individual (categoría) */
            .org-branch {
                background: rgba(30, 41, 59, 0.6);
                border: 1px solid #334155;
                border-radius: 10px;
                padding: 10px;
                margin-top: 5px;
            }
            
            .org-category-label {
                background: rgba(59, 130, 246, 0.2);
                color: #60a5fa;
                padding: 4px 12px;
                border-radius: 15px;
                font-size: 10px;
                font-weight: 700;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                text-align: center;
                margin-bottom: 8px;
                border: 1px solid rgba(59, 130, 246, 0.3);
            }
            
            /* Grid de técnicos compacto */
            .org-tech-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 6px;
            }
            
            .org-tech-card {
                background: rgba(15, 23, 42, 0.8);
                border: 1px solid #334155;
                border-radius: 6px;
                padding: 8px 6px;
                text-align: center;
                cursor: pointer;
                transition: all 0.2s ease;
            }
            
            .org-tech-card:hover {
                background: #3b82f6;
                border-color: #3b82f6;
                transform: scale(1.02);
            }
            
            .org-tech-name {
                font-size: 11px;
                font-weight: 600;
                color: #f8fafc;
                line-height: 1.2;
            }
            
            .org-tech-role {
                font-size: 9px;
                color: #94a3b8;
                text-transform: uppercase;
                margin-top: 2px;
            }
            
            .org-tech-card:hover .org-tech-role {
                color: rgba(255,255,255,0.9);
            }
            
            /* Modal - AQUÍ SÍ MOSTRAMOS AVATAR GRANDE */
            .org-modal {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.85);
                backdrop-filter: blur(10px);
                z-index: 1000;
                justify-content: center;
                align-items: center;
                padding: 20px;
            }
            
            .org-modal.active {
                display: flex;
                animation: orgModalFade 0.3s ease;
            }
            
            @keyframes orgModalFade {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            .org-modal-content {
                background: linear-gradient(145deg, #1e293b 0%, #0f172a 100%);
                border: 2px solid #3b82f6;
                border-radius: 20px;
                padding: 30px;
                max-width: 400px;
                width: 100%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
                animation: orgModalSlide 0.4s cubic-bezier(0.4,0,0.2,1);
                box-shadow: 0 25px 50px rgba(0,0,0,0.5), 0 0 60px rgba(59,130,246,0.3);
            }
            
            @keyframes orgModalSlide {
                from { transform: translateY(30px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            
            .org-modal-close {
                position: absolute;
                top: 15px;
                right: 15px;
                background: rgba(255,255,255,0.1);
                border: none;
                color: #f8fafc;
                width: 36px;
                height: 36px;
                border-radius: 50%;
                cursor: pointer;
                font-size: 20px;
                transition: all 0.3s;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .org-modal-close:hover {
                background: #ef4444;
                transform: rotate(90deg);
            }
            
            .org-modal-header {
                text-align: center;
                margin-bottom: 25px;
            }
            
            .org-modal-avatar {
                width: 90px;
                height: 90px;
                border-radius: 50%;
                background: linear-gradient(135deg, var(--turno-color, #3b82f6), #8b5cf6);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 40px;
                margin: 0 auto 15px;
                border: 4px solid #0f172a;
                box-shadow: 0 0 0 4px var(--turno-color, #3b82f6), 0 0 30px var(--turno-color, #3b82f6)50;
            }
            
            .org-modal-badge {
                display: inline-block;
                background: #3b82f6;
                color: white;
                padding: 4px 12px;
                border-radius: 15px;
                font-size: 12px;
                font-weight: bold;
                margin-bottom: 10px;
            }
            
            .org-modal-name {
                font-size: 22px;
                font-weight: 700;
                color: #f8fafc;
                margin-bottom: 6px;
            }
            
            .org-modal-role {
                font-size: 13px;
                color: #60a5fa;
                font-weight: 600;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            
            .org-modal-info {
                display: grid;
                gap: 10px;
                margin-bottom: 25px;
            }
            
            .org-info-item {
                background: rgba(255,255,255,0.05);
                padding: 12px 15px;
                border-radius: 10px;
                display: flex;
                align-items: center;
                gap: 12px;
                border: 1px solid #334155;
                transition: all 0.3s;
            }
            
            .org-info-item:hover {
                background: rgba(59,130,246,0.1);
                border-color: #3b82f6;
            }
            
            .org-info-icon {
                font-size: 20px;
                width: 30px;
                text-align: center;
            }
            
            .org-info-label {
                font-size: 10px;
                color: #64748b;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin-bottom: 2px;
            }
            
            .org-info-value {
                font-size: 14px;
                color: #f8fafc;
                font-weight: 600;
            }
            
            .org-modal-actions {
                display: flex;
                gap: 10px;
            }
            
            .org-btn {
                flex: 1;
                padding: 10px 16px;
                border-radius: 8px;
                border: none;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
                font-size: 13px;
            }
            
            .org-btn-primary {
                background: #3b82f6;
                color: white;
            }
            
            .org-btn-primary:hover {
                background: #2563eb;
                transform: translateY(-2px);
                box-shadow: 0 8px 20px rgba(59,130,246,0.3);
            }
            
            .org-btn-secondary {
                background: transparent;
                color: #94a3b8;
                border: 1px solid #334155;
            }
            
            .org-btn-secondary:hover {
                background: #334155;
                color: #f8fafc;
            }
            
            /* Loading y Error states */
            .org-loading, .org-error {
                text-align: center;
                padding: 40px;
                color: #94a3b8;
            }
            
            .org-spinner {
                width: 40px;
                height: 40px;
                border: 3px solid #334155;
                border-top-color: #3b82f6;
                border-radius: 50%;
                animation: orgSpin 1s linear infinite;
                margin: 0 auto 15px;
            }
            
            @keyframes orgSpin {
                to { transform: rotate(360deg); }
            }
            
            /* Responsive */
            @media (max-width: 1100px) {
                .org-chart {
                    min-width: auto;
                    transform: scale(0.85);
                    transform-origin: top center;
                }
                
                .org-supervisor-row {
                    flex-direction: column;
                    gap: 30px;
                }
                
                .org-connector-h {
                    display: none;
                }
            }
        `;
        
        document.head.appendChild(styles);
    }
};

// ============================================
// INTEGRACIÓN CON SISTEMA PRINCIPAL
// ============================================

/**
 * Función global que reemplaza renderizarPersonal() del script.js
 * Se llama desde el botón "Personal" del dashboard
 */
function renderizarPersonal() {
    // Actualizar título del header si existe
    const titulo = document.querySelector('.header-left h2');
    const subtitulo = document.querySelector('.header-left .subtitle');
    
    if (titulo) titulo.innerText = 'Organigrama de Personal';
    if (subtitulo) subtitulo.innerText = 'ESTRUCTURA ORGANIZACIONAL DE MANTENIMIENTO';
    
    // Actualizar navegación activa
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    const btnPersonal = document.querySelector('[onclick*="renderizarPersonal"]');
    if (btnPersonal) btnPersonal.classList.add('active');
    
    // Limpiar buscador si existe
    const buscador = document.getElementById('buscador');
    if (buscador) buscador.value = '';
    
    // Cargar y renderizar organigrama
    OrgChartApp.cargarDatos();
}

// Alias para compatibilidad
const mostrarOrganigrama = renderizarPersonal;

console.log('✅ Organigrama.js cargado correctamente');
console.log('   Uso: Click en botón "Personal" del dashboard');