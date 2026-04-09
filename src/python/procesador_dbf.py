#!/usr/bin/env python3
"""
PROCESADOR DE ORDENES DE TRABAJO DBF
Convierte archivos DBF a JSON para analisis de mantenimiento
"""

import json
import os
import sys
from datetime import datetime, timedelta, date
from collections import Counter
from dbfread import DBF


class ProcesadorOrdenes:
    def __init__(self, ruta_dbf):
        """Inicializa el procesador con la ruta del archivo DBF"""
        self.ruta_dbf = ruta_dbf
        self.ordenes = []
        self.resultado = {
            "meta": {},
            "resumen": {},
            "distribucion": {},
            "areas_criticas": [],
            "ordenes_urgentes": [],
            "detalle_ordenes": []
        }
        
    def leer_dbf(self):
        """Lee el archivo DBF y carga las ordenes"""
        print("Leyendo archivo:", self.ruta_dbf)
        
        if not os.path.exists(self.ruta_dbf):
            print("ERROR: No existe el archivo", self.ruta_dbf)
            return False
            
        try:
            tabla = DBF(self.ruta_dbf, encoding='latin-1')
            self.ordenes = list(tabla)
            print(len(self.ordenes), "registros leidos")
            return True
            
        except Exception as e:
            print("Error leyendo DBF:", e)
            try:
                tabla = DBF(self.ruta_dbf, encoding='cp850')
                self.ordenes = list(tabla)
                print(len(self.ordenes), "registros leidos (cp850)")
                return True
            except Exception as e2:
                print("Fallo con ambas codificaciones:", e2)
                return False
    
    def normalizar_fecha(self, valor_fecha):
        """Convierte diferentes formatos de fecha a datetime"""
        if valor_fecha is None:
            return None
        
        if isinstance(valor_fecha, datetime):
            return valor_fecha
        
        if isinstance(valor_fecha, date):
            return datetime.combine(valor_fecha, datetime.min.time())
            
        if isinstance(valor_fecha, str):
            formatos = ['%Y-%m-%d', '%d/%m/%Y', '%d-%m-%Y', '%m/%d/%Y']
            for fmt in formatos:
                try:
                    return datetime.strptime(valor_fecha, fmt)
                except:
                    continue
                    
        if isinstance(valor_fecha, (int, float)):
            try:
                return datetime(1899, 12, 30) + timedelta(days=int(valor_fecha))
            except:
                pass
                
        return None
    
    def determinar_estado(self, orden):
        """Determina si la orden esta pendiente o completada"""
        estado = str(orden.get('EST_OT', '')).strip().upper()
        
        if estado in ['A', 'ABIERTA', 'PENDIENTE', 'OPEN']:
            return 'PENDIENTE'
        elif estado in ['P', 'CERRADA', 'COMPLETADA', 'C', 'CLOSED', 'T', 'TERMINADA']:
            return 'COMPLETADA'
            
        fecha_ejec = orden.get('FECHAEJEC') or orden.get('FECHA_EJEC')
        if fecha_ejec and str(fecha_ejec).strip():
            return 'COMPLETADA'
            
        return 'PENDIENTE'
    
    def filtrar_por_mes(self, mes, anio):
        """Filtra ordenes por mes y anio especificos"""
        ordenes_filtradas = []
        
        print("Filtrando para:", str(mes).zfill(2) + "/" + str(anio))
        
        for orden in self.ordenes:
            fecha_campo = orden.get('FECHAOT') or orden.get('FECHA_OT') or orden.get('FECHA')
            fecha = self.normalizar_fecha(fecha_campo)
            
            if fecha and fecha.month == mes and fecha.year == anio:
                orden['_fecha'] = fecha
                orden['_estado'] = self.determinar_estado(orden)
                ordenes_filtradas.append(orden)
                
        print(len(ordenes_filtradas), "ordenes encontradas")
        return ordenes_filtradas
    
    def analizar_ordenes(self, ordenes):
        """Genera estadisticas de las ordenes"""
        if not ordenes:
            print("No hay ordenes para analizar")
            return
            
        total = len(ordenes)
        estados = Counter()
        areas = Counter()
        departamentos = Counter()
        prioridades = Counter()
        urgentes = []
        
        mapa_areas = {
            '00': 'Tanques Receptores',
            '01': 'Administracion',
            '02': 'Romana',
            '03': 'Oficina Coordinador',
            '06': 'Laboratorio',
            '07': 'Planta Trat Efluentes',
            '10': 'Recepcion Materia Prima',
            '30': 'Fermentacion',
            '40': 'Destilacion',
            '41': 'Dilucion',
            '60': 'Servicios Industriales',
            '78': 'Comedor',
            '80': 'Despacho',
            '96': 'Destilacion Columnas'
        }
        
        for orden in ordenes:
            estados[orden['_estado']] += 1
            
            cod_area = str(orden.get('CODAREA', 'SIN')).strip()
            nombre_area = mapa_areas.get(cod_area, 'Area ' + cod_area)
            areas[cod_area + "_" + nombre_area] += 1
            
            cod_dep = str(orden.get('CODDEP', 'SIN')).strip()
            nombre_dep = str(orden.get('SOLICITA', cod_dep))[:20]
            departamentos[cod_dep + "_" + nombre_dep] += 1
            
            nec = str(orden.get('NECESIDAD', '1')).strip()
            prio_num = int(nec) if nec.isdigit() else 1
            prio_nombre = {1: 'NORMAL', 2: 'URGENTE', 3: 'CRITICA', 4: 'ALTA', 5: 'PROGRAMADA'}.get(prio_num, 'NORMAL')
            prioridades[prio_nombre] += 1
            
            if orden['_estado'] == 'PENDIENTE' and prio_nombre in ['URGENTE', 'CRITICA']:
                urgentes.append({
                    'numot': str(orden.get('NUMOT', 'N/A')),
                    'fecha': orden['_fecha'].strftime('%d/%m/%Y') if orden['_fecha'] else 'N/A',
                    'area': nombre_area,
                    'departamento': nombre_dep,
                    'descripcion': str(orden.get('DESCRIPCIO', ''))[:80],
                    'prioridad': prio_nombre
                })
        
        self.resultado['meta'] = {
            'archivo_origen': os.path.basename(self.ruta_dbf),
            'fecha_procesamiento': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'total_registros': len(self.ordenes),
            'ordenes_filtradas': total
        }
        
        self.resultado['resumen'] = {
            'total_ordenes': total,
            'pendientes': estados.get('PENDIENTE', 0),
            'completadas': estados.get('COMPLETADA', 0),
            'porcentaje_completado': round((estados.get('COMPLETADA', 0) / total * 100), 1) if total > 0 else 0
        }
        
        self.resultado['distribucion'] = {
            'por_estado': dict(estados),
            'por_area': dict(areas.most_common(10)),
            'por_departamento': dict(departamentos.most_common(10)),
            'por_prioridad': dict(prioridades)
        }
        
        self.resultado['areas_criticas'] = [
            {'codigo': k.split('_')[0], 'area': k.split('_')[1], 'cantidad': v}
            for k, v in areas.most_common(5)
        ]
        
        self.resultado['ordenes_urgentes'] = urgentes[:10]
        
        self.resultado['detalle_ordenes'] = [
            {
                'numot': str(o.get('NUMOT', 'N/A')),
                'fecha': o['_fecha'].strftime('%d/%m/%Y') if o['_fecha'] else 'N/A',
                'estado': o['_estado'],
                'area_codigo': str(o.get('CODAREA', 'N/A')),
                'area_nombre': mapa_areas.get(str(o.get('CODAREA', '')), "Area " + str(o.get('CODAREA', 'N/A'))),
                'departamento': str(o.get('SOLICITA', 'N/A'))[:25],
                'descripcion': str(o.get('DESCRIPCIO', ''))[:100],
                'prioridad': {1: 'NORMAL', 2: 'URGENTE', 3: 'CRITICA', 4: 'ALTA', 5: 'PROGRAMADA'}.get(int(str(o.get('NECESIDAD', '1')).strip()) if str(o.get('NECESIDAD', '1')).strip().isdigit() else 1, 'NORMAL')
            }
            for o in ordenes
        ]
    
    def guardar_json(self, mes, anio, ruta_salida=None):
        """Guarda los resultados en archivo JSON"""
        if ruta_salida is None:
            ruta_salida = os.path.join("ordenes", "ordenes_" + str(anio) + "_" + str(mes).zfill(2) + ".json")
            
        os.makedirs(os.path.dirname(ruta_salida), exist_ok=True)
        
        with open(ruta_salida, 'w', encoding='utf-8') as f:
            json.dump(self.resultado, f, ensure_ascii=False, indent=2)
            
        print("JSON guardado:", ruta_salida)
        return ruta_salida
    
    def mostrar_resumen(self):
        """Muestra resumen en consola"""
        r = self.resultado['resumen']
        print("\n" + "="*60)
        print("RESUMEN DEL MES")
        print("="*60)
        print("Total ordenes:    ", r['total_ordenes'])
        print("Pendientes:       ", r['pendientes'])
        print("Completadas:      ", r['completadas'])
        print("Eficiencia:       ", r['porcentaje_completado'], "%")
        print("="*60)
        
        if self.resultado['ordenes_urgentes']:
            print("\nORDENES URGENTES:", len(self.resultado['ordenes_urgentes']))
            for ou in self.resultado['ordenes_urgentes'][:3]:
                print("   OT #" + ou['numot'] + " - " + ou['area'] + ": " + ou['descripcion'][:50] + "...")
        
        if self.resultado['areas_criticas']:
            print("\nAREAS CRITICAS:")
            for ac in self.resultado['areas_criticas'][:3]:
                print("   " + ac['area'] + ": " + str(ac['cantidad']) + " ordenes")


def main():
    """Funcion principal"""
    print("="*60)
    print("PROCESADOR DE ORDENES DBF")
    print("="*60)
    print()
    
    # Leer datos desde archivo o interactivo
    try:
        # Intentar leer de archivo/redireccion primero
        if not sys.stdin.isatty():
            # Modo archivo (batch)
            ruta_dbf = sys.stdin.readline().strip()
            mes_line = sys.stdin.readline().strip()
            anio_line = sys.stdin.readline().strip()
            
            mes = int(mes_line)
            anio = int(anio_line)
        else:
            # Modo interactivo
            ruta_dbf = input("Ruta del archivo DBF: ").strip() or "ordenes.dbf"
            
            while True:
                try:
                    mes = int(input("Mes (1-12): "))
                    if 1 <= mes <= 12:
                        break
                    print("Error: Mes debe ser entre 1 y 12")
                except ValueError:
                    print("Error: Ingrese un numero valido")
            
            while True:
                try:
                    anio = int(input("Anio (2020-2030): "))
                    if 2020 <= anio <= 2030:
                        break
                    print("Error: Anio fuera de rango")
                except ValueError:
                    print("Error: Ingrese un numero valido")
                    
    except Exception as e:
        print(f"Error leyendo entrada: {e}")
        return 1
    
    # Validaciones
    if not ruta_dbf:
        ruta_dbf = "ordenes.dbf"
    
    print(f"\nProcesando: {ruta_dbf}")
    print(f"Periodo: {mes:02d}/{anio}")
    
    if not os.path.exists(ruta_dbf):
        print(f"ERROR: No existe el archivo: {ruta_dbf}")
        return 1
    
    # Procesar
    procesador = ProcesadorOrdenes(ruta_dbf)
    
    if not procesador.leer_dbf():
        return 1
        
    ordenes = procesador.filtrar_por_mes(mes, anio)
    
    if not ordenes:
        print("No se encontraron ordenes para ese periodo")
        return 1
    
    procesador.analizar_ordenes(ordenes)
    
    # Guardar
    ruta_salida = os.path.join("ordenes", f"ordenes_{anio}_{str(mes).zfill(2)}.json")
    procesador.guardar_json(mes, anio, ruta_salida)
    
    procesador.mostrar_resumen()
    
    print(f"\nArchivo guardado: {ruta_salida}")
    return 0


if __name__ == '__main__':
    sys.exit(main())