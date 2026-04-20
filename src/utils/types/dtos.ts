import { Roles } from '../types/types'
import {
  EstadoCortoPlazo,
  EstadoCrio,
  EstadoCrMin,
  EstadoReactivo,
  Grado_peligro_nom059,
  Grado_peligro_red_list,
  Protocolos,
  TipoMant,
} from './enums'

export type CrUsuarioDto = {
  nombres: string
  apellidos: string
  username: string
  password: string
  email: string
  telefono: string
  rol: Roles[]
}

export type UpUsuarioDto = {
  nombres: string
  apellidos: string
  password: string
  email: string
  telefono: string
  rol: Roles[]
}
export type CrUsuarios_has_rolesDto = {
  usuario_id: number
  rol_id: number
  fecha_expiracion?: Date | null
  responsable_id?: number | null
}

export type CrUsuarioTemporalDTO = {
  usuario_id: number
  rol_id: number
  fecha_expiracion?: Date | null
  responsable_id?: number | null
}

export type LogsDto = {
  usuario: string
  modulo: string
  accion: string
  descripcion: string
  justificacion?: string | null
}

export type PlanogramaDTO = {
  cuarto: string
  anaquel: string
  sector: string
  fila: string
  no_celda: string
}

export type Datos_pasaporteDTO = {
  numero_trazabilidad: string // Dato unico, calculado desde el front
  etiqueta: string
  numero_previo_CNRG: string
  familia: string
  genero: string
  especie: string
  subespecie: string
  variedad: string
  raza: string
  madre: string
  padre: string
  nombre_comun: string
  nombre_cientifico: string
  latitud: number
  longitud: number
  municipio: string
  estado: string
  pais: string
  colector: string
  fecha_colecta: Date
  tipo_muestra: string
  unidad: string
  cantidad: number
  viabilidad: string
  fecha_recepcion: Date
  ingreso_coleccion: boolean
  fecha_ingreso_coleccion: Date
  observaciones: string
  caracterizacion: string
  esquema_deposito: string
  subsistema: string
  uso: string
  localidad: string
  grado_peligro_red_list: Grado_peligro_red_list
  grado_peligro_nom059: Grado_peligro_nom059
  proyecto_asociado: string
}

export type CrMinDto = {
  medio_cultivo: string
  concentracion_medio: string
  fuente_carbono: string
  concentracion_fuente_carbono: string
  temperatura_incubacion: string
  periodo_conservacion: string
  cm_fecha_establecimiento: Date
  ultimo_subcultivo: Date
  siguiente_subcultivo: Date
  no_subcultivos: number
  planta_id: number
  estado?: EstadoCrMin
  celda_id: number
  celda_temporal: string
  responsable_id: number
  observaciones: string
}

/**
 * A diferencia del otro DTO.
 * Este es para registros masivos
 * ya que en lugar de utilizar planta_id, responsable_id y celda_id,
 * utiliza numero_trazabilidad, username, no_celda
 * para utilizar los valores unicos pero con string y evitar conflictos en los exceles
 */
export type CrsMinsDto = {
  medio_cultivo: string
  concentracion_medio: string
  fuente_carbono: string
  concentracion_fuente_carbono: string
  temperatura_incubacion: string
  periodo_conservacion: string
  cm_fecha_establecimiento: Date
  ultimo_subcultivo: Date
  siguiente_subcultivo: Date
  no_subcultivos: number
  numero_trazabilidad: string
  estado?: EstadoCrMin
  no_celda: string
  celda_temporal?: string
  username: string
  observaciones: string
}

export type CortosPlazosDto = {
  medio_cultivo: string
  concentracion_medio: string
  fuente_carbono: string
  concentracion_fuente_carbono: string
  temperatura_incubacion: string
  periodo_conservacion: string
  cm_fecha_establecimiento: Date
  fecha_ult_inspeccion: Date
  fecha_sig_inspeccion: Date
  no_subcultivos: number
  numero_trazabilidad: string
  estado?: EstadoCortoPlazo
  no_celda: string
  celda_temporal: string
  username: string
  observaciones: string
}

export type CortoPlazoDto = {
  medio_cultivo: string
  concentracion_medio: string
  fuente_carbono: string
  concentracion_fuente_carbono: string
  temperatura_incubacion: string
  periodo_conservacion: string
  cm_fecha_establecimiento: Date
  fecha_ult_inspeccion: Date
  fecha_sig_inspeccion: Date
  no_subcultivos: number
  planta_id: number
  estado?: EstadoCortoPlazo
  celda_id: number
  celda_temporal: string
  responsable_id: number
  observaciones: string
}

export type CriopreservacionDTO = {
  tecnica: string
  tamano_explante: string
  medio_precultivo: string
  tiempo_precultivo: string
  concentracion_suc_precultivo: string
  concentracion_alginato: string
  concentracion_cloruro: string
  tiempo_polimerizacion: string
  concentracion_ls: string
  tiempo_ls: string
  concentracion_sol_recalentamiento: string
  tiempo_sol_recalentamiento: string
  medio_recuperacion: string
  rcv_recuperacion: string
  tipo_vitrificacion: string
  tiempo_vitrificacion: string
  fecha_establecimiento: Date
  fecha_ultima_recuperacion: Date
  fecha_sig_recuperacion: Date
  observaciones: string
  // fecha_establecimiento: Date Este es un dato que se crea por default
  estado: EstadoCrio //Enum estado opcional
  celda: string //Columna temporal, en teoría, se maneja un planeograma distino en plantas
  // en crio preservacion
  planta_id: number //usar llave primaria del dato_pasaporte
  responsable_id: number // usar llave primaria del usuario
}

export type CriopreservacionesDTO = {
  tecnica: string
  tamano_explante: string
  medio_precultivo: string
  tiempo_precultivo: string
  concentracion_suc_precultivo: string
  concentracion_alginato: string
  concentracion_cloruro: string
  tiempo_polimerizacion: string
  concentracion_ls: string
  tiempo_ls: string
  concentracion_sol_recalentamiento: string
  tiempo_sol_recalentamiento: string
  medio_recuperacion: string
  rcv_recuperacion: string
  tipo_vitrificacion: string
  tiempo_vitrificacion: string
  fecha_establecimiento: Date
  fecha_ultima_recuperacion: Date
  fecha_sig_recuperacion: Date
  observaciones: string
  estado: EstadoCrio //Enum estado opcional
  celda: string //Columna temporal, en teoría, se maneja un planeograma distino en plantas
  // en crio preservacion
  numero_trazabilidad: string //Numero de trazabilidad de la planta
  username: string //Codigos de los usuarios responsables de los mantenimientos
}

export type ReactivoDto = {
  nombre_reactivo: string
  lote: string
  fecha_caducidad: Date
  estado: EstadoReactivo
  cantidad: number
  unidad: string
  ubicacion: string
  observaciones?: string | null
  investigador_id: number
  proyecto_asociado: string
}

export type SolucionesDto = {
  nombre_solucion: string
  concentracion: string
  cantidad_preparada: number
  unidad: string
  ph: number
  fecha_preparacion: Date
  ubicacion: string
  observaciones: string | null
  lote: string
  /**
   * Traer la llave primaria del usuario a relacionar con el registro de la solucion
   * El back se encargará de encontrar y relacionar el objeto con el registro nuevo
   */
  responsable_id: number
  reactivos: number[]
  cantidades_utilizadas: number[]
}

export type Salidas_reactivosDTO = {
  //Traer las llaves primarias de los reactivos seleccionados para la solucion,
  //Esto para hacer el registro en la tabla salidas_reactivo
  reactivos: number[]
  //También, las cantidades utilizadas relacionadas a los reactivos utilizados en la solucion
  cantidades_utilizadas: number[]
  //La llave primaria de la solución (se obtiene después de crear el registro de la solucion)
  //donde estará relacionados los reactivos y las cantidades
  solucion: number
}
export type HistMantDto = {
  observaciones: string
  descripcion: string
  protocolo: Protocolos
  tipo: TipoMant
  siguiente_fecha: Date
  /**
   * Traer las llaves primarias (no de id), el back se encarga
   * de buscar los registros en la bd
   */
  responsable_id: number
  planta_id: number
}

export type imgUsDto = {
  ruta_img: string
  usuario_id: number
}

/**
 * Usar este tipo en caso de que el usuario tenga que registrar un reactivo
 * agotado manualmente
 */
export type Mermas_reactivoDto = {
  cantidad_merma: number
  unidad: string
  observaciones: string
  fecha_termino: Date
  created_at: Date
  reactivo_id: number
}