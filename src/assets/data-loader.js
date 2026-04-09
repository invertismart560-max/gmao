// ============================================
// DATA LOADER - GMAO Alcoholes del Caribe S.A.
// ============================================

// ============================================
// 1. PLANIFICACIÓN DE INSPECCIONES 2026 (PRIMERO)
// ============================================

const planificacionInspecciones2026 = {
    enero: {
        nombre: "Enero 2026",
        diasMes: 31,
        diasSemana: ["L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [5, 6, 12, 13, 19, 20, 26, 27], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [8, 15, 22, 29], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [8, 15, 22, 29], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo", tipo: "sistema", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [8, 9, 15, 16, 22, 23, 29, 30], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [8, 9, 15, 16, 22, 23, 29, 30], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [9, 16, 23, 30], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [9, 16, 23, 30], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [9, 16, 23, 30], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa", tipo: "bomba", diasInspeccion: [10, 17, 24, 31], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Sistema hidroneumático", tipo: "sistema", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Administración", tipo: "admin", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [9, 16, 23, 30], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [13, 20, 27], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [5, 12, 19, 26], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [7, 14, 21, 28], color: "laboratorio" },
            { nombre: "PTB #1 y 2", tipo: "ptb", diasInspeccion: [15, 22, 29], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [9, 16, 23, 30], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [9, 16, 23, 30], color: "tanque" }
        ]
    },
    febrero: {
        nombre: "Febrero 2026",
        diasMes: 28,
        diasSemana: ["D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [12, 13], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [2, 9, 16, 23], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [3, 10, 17, 24], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [3, 10, 17, 24], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [4, 11, 18, 25], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [5, 6, 12, 13, 19, 20, 26, 27], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [6, 13, 20, 27], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [11, 18, 25], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [1, 15], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [2, 16], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [2, 16], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [1, 15], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [5, 12, 19, 26], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [2, 16], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [14], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [21], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [28], color: "tanque" }
        ]
    },
    marzo: {
        nombre: "Marzo 2026",
        diasMes: 31,
        diasSemana: ["D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [15, 16], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [3, 10, 17, 24, 31], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [3, 10, 17, 24, 31], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [4, 11, 18, 25], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [5, 6, 12, 13, 19, 20, 26, 27], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [6, 13, 20, 27], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [11, 18, 25], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [1, 15, 29], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [3, 17, 30], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [3, 17, 30], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [1, 15, 29], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [2, 9, 16, 23, 30], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [2, 16, 30], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [14], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [21], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [21], color: "tanque" }
        ]
    },
    abril: {
        nombre: "Abril 2026",
        diasMes: 30,
        diasSemana: ["M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [7, 8, 29, 30], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [1, 8, 15, 22, 29], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [2, 3, 9, 10, 16, 17, 23, 24, 30], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [3, 10, 17, 24], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [3, 10, 17, 24], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [3, 10, 17, 24], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [8, 15, 22], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [5, 19], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [6, 20], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [6, 20], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [5, 19], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [2, 9, 16, 23, 30], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [6, 20], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [11], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [18], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [25], color: "tanque" }
        ]
    },
    mayo: {
        nombre: "Mayo 2026",
        diasMes: 31,
        diasSemana: ["V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [21, 22], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [6, 13, 20, 27], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [1, 7, 8, 14, 15, 21, 22, 28, 29], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [1, 8, 15, 22, 29], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [6, 20], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [3, 17, 31], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [4, 18], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [4, 18], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [3, 17, 31], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [7, 14, 21, 28], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [4, 18], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [9], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [16], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [23], color: "tanque" }
        ]
    },
    junio: {
        nombre: "Junio 2026",
        diasMes: 30,
        diasSemana: ["L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [11, 12], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [3, 10, 17, 24], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [3, 10, 17, 24], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [3, 10, 17, 24], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [4, 5, 11, 12, 18, 19, 25, 26], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [5, 12, 19, 26], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [3, 17], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [14, 28], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [1, 15, 29], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [1, 15, 29], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [14, 28], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [4, 11, 18, 25], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [1], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [13], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [20], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [27], color: "tanque" }
        ]
    },
    julio: {
        nombre: "Julio 2026",
        diasMes: 31,
        diasSemana: ["M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [16, 17], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [1, 8, 15, 22, 29], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [2, 3, 9, 10, 16, 17, 23, 24, 30, 31], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [3, 10, 17, 24, 31], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [3, 10, 17, 24, 31], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [3, 10, 17, 24, 31], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [1, 15, 29], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [5, 19], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [6, 20], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [6, 20], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [5, 19], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [2, 9, 16, 23, 30], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [6], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [11], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [18], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [25], color: "tanque" }
        ]
    },
    agosto: {
        nombre: "Agosto 2026",
        diasMes: 31,
        diasSemana: ["S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [7, 8, 27, 28], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [3, 10, 17, 24, 31], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [5, 12, 19, 26], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [6, 7, 13, 14, 20, 21, 27, 28], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [7, 14, 21, 28], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [5, 19], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [2, 16, 30], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [3, 17, 31], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [3, 17, 31], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [2, 16, 30], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [6, 13, 20, 27], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [3], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [8], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [15], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [22], color: "tanque" }
        ]
    },
    septiembre: {
        nombre: "Septiembre 2026",
        diasMes: 30,
        diasSemana: ["M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [17, 18], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [2, 9, 16, 23, 30], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [3, 4, 10, 11, 17, 18, 24, 25], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [4, 11, 18, 25], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [2, 16, 30], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [13, 27], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [7, 21], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [7, 21], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [13, 27], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [3, 10, 17, 24], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [7], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [12], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [19], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [26], color: "tanque" }
        ]
    },
    octubre: {
        nombre: "Octubre 2026",
        diasMes: 31,
        diasSemana: ["J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [9, 10, 30, 31], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [7, 14, 21, 28], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [1, 2, 8, 9, 15, 16, 22, 23, 29, 30], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [2, 9, 16, 23, 30], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [7, 21], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [3, 10, 17, 24, 31], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [3, 10, 17, 24, 31], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [4, 18], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [5, 19], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [5, 19], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [4, 18], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [1, 8, 15, 22, 29], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [5], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [10], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [17], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [24], color: "tanque" }
        ]
    },
    noviembre: {
        nombre: "Noviembre 2026",
        diasMes: 30,
        diasSemana: ["D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [12, 13], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [3, 10, 17, 24], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [3, 10, 17, 24], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [4, 11, 18, 25], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [5, 6, 12, 13, 19, 20, 26, 27], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [6, 13, 20, 27], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [6, 13, 20, 27], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [4, 18], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [1, 15, 29], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [2, 16], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [2, 16], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [1, 15, 29], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [5, 12, 19, 26], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [2], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [14], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [21], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [28], color: "tanque" }
        ]
    },
    diciembre: {
        nombre: "Diciembre 2026",
        diasMes: 31,
        diasSemana: ["M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J", "V", "S", "D", "L", "M", "M", "J"],
        areas: [
            { nombre: "Mantenimiento a Torres de Enfriamiento", tipo: "torre", diasInspeccion: [10, 11], color: "default" },
            { nombre: "Mantenimiento del sistema hidroneumático", tipo: "sistema", diasInspeccion: [7, 14, 21, 28], color: "default" },
            { nombre: "Mantenimiento preventivo área de caldera", tipo: "caldera", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Mantenimiento a Bombas del desaireador", tipo: "bomba", diasInspeccion: [1, 8, 15, 22, 29], color: "default" },
            { nombre: "Planta de suavización de agua", tipo: "planta", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Sistema de cuba volante, alimentación de agua caliente y bombeo de vinaza", tipo: "sistema", diasInspeccion: [2, 9, 16, 23, 30], color: "default" },
            { nombre: "Área de dilución", tipo: "area", diasInspeccion: [2, 9, 16, 23, 30], color: "highlight" },
            { nombre: "Área de fermentación", tipo: "area", diasInspeccion: [3, 4, 10, 11, 17, 18, 24, 25, 31], color: "highlight" },
            { nombre: "Generador eléctrico 1500kVA y 100kVA", tipo: "electrico", diasInspeccion: [4, 11, 18, 25], color: "electric" },
            { nombre: "Compresor Davey", tipo: "compresor", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Compresor Nash", tipo: "compresor", diasInspeccion: [4, 11, 18, 25], color: "default" },
            { nombre: "Bombas de efluentes y bombeo de melaza fosa 10/3", tipo: "bomba", diasInspeccion: [2, 16, 30], color: "default" },
            { nombre: "Bombas del área de despacho de producto terminado", tipo: "bomba", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Área de químicos y resección de extracciones", tipo: "area", diasInspeccion: [5, 12, 19, 26], color: "default" },
            { nombre: "Sistema hidroneumático Administración", tipo: "sistema", diasInspeccion: [6, 20], color: "default" },
            { nombre: "Área del comedor", tipo: "area", diasInspeccion: [7, 21], color: "highlight" },
            { nombre: "Área administrativa y la romana", tipo: "admin", diasInspeccion: [7, 21], color: "default" },
            { nombre: "Cercado Eléctrico", tipo: "electrico", diasInspeccion: [6, 20], color: "default" },
            { nombre: "Destilería", tipo: "area", diasInspeccion: [3, 10, 17, 24, 31], color: "destileria" },
            { nombre: "Laboratorio", tipo: "area", diasInspeccion: [7], color: "laboratorio" },
            { nombre: "PTR #1 y 2", tipo: "ptb", diasInspeccion: [12], color: "default" },
            { nombre: "Pozos de agua #1, 2, 3, 4", tipo: "pozo", diasInspeccion: [19], color: "pozo" },
            { nombre: "Reactores", tipo: "tanque", diasInspeccion: [26], color: "tanque" }
        ]
    }
};

// ============================================
// 2. EXPONER INMEDIATAMENTE AL WINDOW (ANTES DE CUALQUIER ASYNC)
// ============================================

// ✅ CRÍTICO: Exponer planificacionInspecciones2026 globalmente INMEDIATAMENTE
window.planificacionInspecciones2026 = planificacionInspecciones2026;

console.log('✅ planificacionInspecciones2026 expuesto globalmente:', Object.keys(window.planificacionInspecciones2026));

// ============================================
// 3. CLASE DATALOADER
// ============================================

class DataLoader {
    constructor() {
        this.cache = null;
        this.ultimaActualizacion = null;
    }

    async cargarDatos() {
        console.log('🔄 Cargando datos del sistema...');
        
        try {
            const respuesta = await fetch(`../data/datos.json?t=${Date.now()}`);
            
            if (!respuesta.ok) {
                throw new Error(`HTTP ${respuesta.status}`);
            }
            
            const datos = await respuesta.json();
            console.log('✅ Datos cargados desde JSON');
            
            localStorage.setItem('datosGMAO', JSON.stringify(datos));
            this.cache = datos;
            this.ultimaActualizacion = new Date();
            
            console.log(`📊 ${datos.personal?.length || 0} técnicos, ${datos.areas?.length || 0} áreas, ${datos.equipos?.length || 0} equipos`);
            
            return datos;
            
        } catch (error) {
            console.warn('⚠️ Error cargando JSON, usando localStorage:', error.message);
            return this.cargarDesdeLocalStorage();
        }
    }

    cargarDesdeLocalStorage() {
        const datos = localStorage.getItem('datosGMAO');
        if (datos) {
            console.log('✅ Datos cargados desde localStorage');
            return JSON.parse(datos);
        }
        
        console.log('⚠️ Usando datos de emergencia');
        return {
            personal: [],
            areas: [],
            equipos: [],
            metadata: { version: "0.0", fecha_actualizacion: new Date().toISOString() }
        };
    }

    guardarDatos(datos) {
        localStorage.setItem('datosGMAO', JSON.stringify(datos));
        this.cache = datos;
    }

    getDatos() {
        return this.cache || this.cargarDesdeLocalStorage();
    }
}

// Instancia global
const dataLoader = new DataLoader();

// ============================================
// 4. FUNCIÓN DE INICIALIZACIÓN
// ============================================

async function inicializarDatosSistema() {
    console.log('🔄 Inicializando datos del sistema...');
    
    const datos = await dataLoader.cargarDatos();
    
    // Hacer disponibles globalmente
    window.datosSistema = datos;
    window.personal = datos.personal || [];
    window.areas = datos.areas || [];
    window.equipos = datos.equipos || [];
    window.dataLoader = dataLoader;
    
    // Construir areasPlanta
    window.areasPlanta = {};
    
    const iconosDefault = {
        'Romana': '⚖️', 'Planta Tratamiento Efluentes': '🏭', 'Almacén Vinaza': '🛢️',
        'Recepción Materia Prima': '📦', 'Tanques Químicos': '☣️', 'Dilución': '💧',
        'Fermentación': '🧪', 'Destilación': '🏭', 'Pasteurización': '🌡️',
        'Servicios Industriales Vapor': '♨️', 'Servicios Industriales Agua': '💧',
        'Servicios Industriales Torres Enfriamiento': '🗼', 'Pozos Subterráneos': '🕳️',
        'Tanque Subterráneo': '🛢️', 'Tanque Subterráneo Administración': '🏢',
        'SCI': '🔧', 'Recepción Producto Terminado': '📦', 'Almacén Producto Terminado': '🏭',
        'Desnaturalización': '⚗️', 'Almacén Envejecimiento': '🥃', 'Laboratorio': '🔬',
        'Caldera': '♨️', 'Reactores': '⚗️', 'Administración': '🏢', 'Comedor': '🍽️',
        'Cercado Eléctrico': '⚡','Administración y Romana': '🏢',
    };
    
    window.areas.forEach(area => {
        const clave = 'area' + area.codigo;
        window.areasPlanta[clave] = {
            codigo: area.codigo,
            nombre: area.nombre,
            icono: area.icono || iconosDefault[area.nombre] || '🏭',
            descripcion: area.descripcion || '',
            responsable: area.responsable || '',
            color: area.color || '#3b82f6',
            equiposCount: area.equiposCount || 0,
            tipo: area.tipo || 'area'
        };
    });
    
    // Inicializar otras variables globales
    window.registroActividades = JSON.parse(localStorage.getItem('registroActividades')) || [];
    window.solicitudesCompra = JSON.parse(localStorage.getItem('solicitudesCompra')) || [];
    window.proyectos = JSON.parse(localStorage.getItem('proyectosGMAO')) || [];
    window.preventivos = JSON.parse(localStorage.getItem('preventivosGMAO')) || [];
    window.areaActual = null;
    window.moduloActual = 'dashboard';
    
    // Asegurar que planificacionInspecciones2026 esté disponible (ya debería estarlo)
    if (!window.planificacionInspecciones2026) {
        window.planificacionInspecciones2026 = planificacionInspecciones2026;
    }
    
    console.log('✅ Sistema listo. areasPlanta construido:', Object.keys(window.areasPlanta).length, 'áreas');
    console.log('✅ planificacionInspecciones2026 disponible:', !!window.planificacionInspecciones2026);
    
    // Evento personalizado para notificar que todo está listo
    window.dispatchEvent(new CustomEvent('datosListos', { detail: datos }));
    
    return datos;
}

// ============================================
// CARGA DE DATOS DINÁMICOS DESDE SERVIDOR
// ============================================

async function cargarDatosDinamicos() {
    console.log('🔄 Cargando datos dinámicos desde servidor...');
    
    try {
        // Cargar desde servidor (o localStorage si falla)
        const [actividades, solicitudes, proyectos, preventivos] = await Promise.all([
            ApiService.getActividades(),
            ApiService.getSolicitudes(),
            ApiService.getProyectos(),
            ApiService.getPreventivos()
        ]);
        
        // Asignar a variables globales
        window.registroActividades = actividades;
        window.solicitudesCompra = solicitudes;
        window.proyectos = proyectos;
        window.preventivos = preventivos;
        
        console.log('✅ Datos dinámicos cargados:', {
            actividades: actividades.length,
            solicitudes: solicitudes.length,
            proyectos: proyectos.length,
            preventivos: preventivos.length
        });
        
        return true;
        
    } catch (error) {
        console.error('❌ Error cargando datos dinámicos:', error);
        
        // Fallback: usar localStorage
        window.registroActividades = JSON.parse(localStorage.getItem('registroActividades')) || [];
        window.solicitudesCompra = JSON.parse(localStorage.getItem('solicitudesCompra')) || [];
        window.proyectos = JSON.parse(localStorage.getItem('proyectosGMAO')) || [];
        window.preventivos = JSON.parse(localStorage.getItem('preventivosGMAO')) || [];
        
        return false;
    }
}

// Modificar la función de inicialización para incluir datos dinámicos
const originalInicializar = inicializarDatosSistema;

window.inicializarDatosSistema = async function() {
    // Primero ejecutar la original (carga datos.json, equipos, áreas, etc.)
    await originalInicializar();
    
    // Luego cargar datos dinámicos desde servidor
    await cargarDatosDinamicos();
    
    // Notificar que TODO está listo (incluyendo datos del servidor)
    window.dispatchEvent(new CustomEvent('datosCompletos', { 
        detail: {
            estaticos: window.datosSistema,
            dinamicos: {
                actividades: window.registroActividades,
                solicitudes: window.solicitudesCompra,
                proyectos: window.proyectos,
                preventivos: window.preventivos
            }
        }
    }));
    
    console.log('✅ Sistema completamente inicializado (estáticos + dinámicos)');
};

// ============================================
// 5. EXPOSICIÓN GLOBAL Y AUTO-INICIALIZACIÓN
// ============================================

window.inicializarDatosSistema = inicializarDatosSistema;
window.cargarDatos = () => dataLoader.cargarDatos();

// Auto-inicializar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarDatosSistema);
} else {
    inicializarDatosSistema();
}