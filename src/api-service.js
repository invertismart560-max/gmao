// ============================================
// API SERVICE - Comunicación con servidor PHP
// ============================================

const ApiService = {
    
    // URL base de la API
    baseURL: 'http://10.10.20.40/gmao/api',
    
    // ========== CARGAR DATOS ==========
// ========== CARGAR DATOS ==========
// ========== CARGAR DATOS ==========
async cargar(tipo) {
    try {
        const url = `${this.baseURL}/cargar.php?tipo=${encodeURIComponent(tipo)}&t=${Date.now()}`;

        const response = await fetch(url, {
            method: 'GET',
            cache: 'no-store',
            headers: {
                'Cache-Control': 'no-cache, no-store, must-revalidate',
                'Pragma': 'no-cache',
                'Expires': '0'
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const datos = await response.json();
        console.log(`✅ ${tipo} cargados desde servidor:`, Array.isArray(datos) ? datos.length : datos);

        return datos;

    } catch (error) {
        console.error(`❌ Error cargando ${tipo} desde servidor:`, error);

        // ⚠️ SOLO como respaldo (no principal)
        console.warn(`⚠️ Modo offline: usando localStorage como respaldo`);

        const localKey = {
            'actividades': 'registroActividades',
            'solicitudes': 'solicitudesCompra',
            'proyectos': 'proyectosGMAO',
            'preventivos': 'preventivosGMAO',
            'equipos': 'datosGMAO'
        }[tipo];

        const local = localStorage.getItem(localKey);
        return local ? JSON.parse(local) : [];
    }
},

    
    // ========== GUARDAR DATOS ==========
    async guardar(tipo, datos) {
        try {
            const response = await fetch(`${this.baseURL}/guardar.php`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    tipo: tipo,
                    datos: datos
                })
            });
            
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || `HTTP ${response.status}`);
            }
            
            const result = await response.json();
            
            if (result.success) {
                console.log(`✅ ${tipo} guardados en servidor:`, result.registros, 'registros');
                
                // ⚠️ Guardar también como respaldo local (NO fuente principal)
                const localKey = {
                    'actividades': 'registroActividades',
                    'solicitudes': 'solicitudesCompra',
                    'proyectos': 'proyectosGMAO',
                    'preventivos': 'preventivosGMAO',
                    'equipos': 'datosGMAO'
                }[tipo];
                
                if (localKey) {
                    localStorage.setItem(localKey, JSON.stringify(datos));
                }
                
                return { success: true, servidor: true, data: result };
            }
            
            throw new Error(result.error || 'Error desconocido del servidor');
            
        } catch (error) {
            console.error(`❌ Error guardando ${tipo} en servidor:`, error);
            
            // ⚠️ SOLO respaldo
            const localKey = {
                'actividades': 'registroActividades',
                'solicitudes': 'solicitudesCompra',
                'proyectos': 'proyectosGMAO',
                'preventivos': 'preventivosGMAO',
                'equipos': 'datosGMAO'
            }[tipo];
            
            if (localKey) {
                localStorage.setItem(localKey, JSON.stringify(datos));
            }
            
            return { 
                success: false, 
                servidor: false, 
                error: error.message,
                mensaje: 'Guardado local (sin conexión al servidor)'
            };
        }
    },
    
    // ========== MÉTODOS ESPECÍFICOS ==========
    
    async getActividades() {
        return await this.cargar('actividades');
    },
    
    async saveActividades(actividades) {
        return await this.guardar('actividades', actividades);
    },
    
    async getSolicitudes() {
        return await this.cargar('solicitudes');
    },
    
    async saveSolicitudes(solicitudes) {
        return await this.guardar('solicitudes', solicitudes);
    },
    
    async getProyectos() {
        return await this.cargar('proyectos');
    },
    
    async saveProyectos(proyectos) {
        return await this.guardar('proyectos', proyectos);
    },
    
    async getPreventivos() {
        return await this.cargar('preventivos');
    },
    
    async savePreventivos(preventivos) {
        return await this.guardar('preventivos', preventivos);
    },
    
    // ========== NUEVOS MÉTODOS PARA EQUIPOS ==========
    
    /**
     * Cargar equipos desde el servidor
     * @returns {Promise<Array>} Lista de equipos
     */
    async getEquipos() {
        return await this.cargar('equipos');
    },
    
    /**
     * Guardar equipos en el servidor
     * @param {Array} equipos - Array de equipos
     * @returns {Promise<Object>} Resultado de la operación
     */
    async saveEquipos(equipos) {
        return await this.guardar('equipos', equipos);
    },
    
    /**
     * 🔥 CRÍTICO: Recargar equipos desde el servidor y actualizar window.equipos
     * Usar después de guardar actividades para ver el historial actualizado
     * @returns {Promise<Array>} Equipos actualizados
     */
    async recargarEquipos() {
    try {
        const equiposActualizados = await this.getEquipos();
        window.equipos = equiposActualizados;
        console.log('✅ Equipos recargados desde servidor:', equiposActualizados.length);
        return equiposActualizados;
    } catch (error) {
        console.error('❌ Error recargando equipos:', error);
        throw error;
    }
},
    
    /**
     * Sincronizar todos los datos desde el servidor
     * Útil al iniciar la aplicación
     * @returns {Promise<Object>} Todos los datos sincronizados
     */
    async sincronizarTodo() {
        console.log('🔄 Sincronizando todos los datos...');
        
        const resultados = {
            actividades: [],
            solicitudes: [],
            proyectos: [],
            preventivos: [],
            equipos: []
        };
        
        try {
            // Cargar todo en paralelo para mayor velocidad [^141^]
            const [actividades, solicitudes, proyectos, preventivos, equipos] = await Promise.all([
                this.getActividades(),
                this.getSolicitudes(),
                this.getProyectos(),
                this.getPreventivos(),
                this.getEquipos()
            ]);
            
            // Actualizar variables globales
            window.registroActividades = actividades;
            window.solicitudesCompra = solicitudes;
            window.proyectos = proyectos;
            window.preventivos = preventivos;
            window.equipos = equipos;
            
            resultados.actividades = actividades;
            resultados.solicitudes = solicitudes;
            resultados.proyectos = proyectos;
            resultados.preventivos = preventivos;
            resultados.equipos = equipos;
            
            console.log('✅ Sincronización completa:', {
                actividades: actividades.length,
                solicitudes: solicitudes.length,
                proyectos: proyectos.length,
                preventivos: preventivos.length,
                equipos: equipos.length
            });
            
            return { success: true, data: resultados };
            
        } catch (error) {
            console.error('❌ Error en sincronización:', error);
            return { success: false, error: error.message };
        }
    },
    
    // ========== VERIFICAR CONEXIÓN ==========
    async verificarConexion() {
        try {
            const response = await fetch(`${this.baseURL}/cargar.php?tipo=actividades`, {
                method: 'HEAD'
            });
            return response.ok;
        } catch {
            return false;
        }
    }
    
};

// Exponer globalmente
window.ApiService = ApiService;

console.log('✅ ApiService cargado correctamente');