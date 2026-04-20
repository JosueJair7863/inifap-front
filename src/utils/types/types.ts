import {
  EstadoCortoPlazo,
  EstadoCrio,
  EstadoCrMin,
  EstadoReactivo,
  EstadoSolucion,
  Grado_peligro_nom059,
  Grado_peligro_red_list,
  Protocolos,
  TipoMant,
  UsosEnum,
} from './enums'

export type Roles = {
  id_rol: number
  nombre_rol: string
  descripcion: string
}

export type Usuarios = {
  id_usuario: number
  nombres: string
  apellidos: string
  username: string
  telefono: string
  email: string
  activo: boolean
  created_at: Date
}

export type Usuarios_has_roles = {
  id_us_rol: number
  usuario_id: Usuarios
  rol_id: Roles
  fecha_expiracion?: Date | null
  responsable_id?: Usuarios | null
}

export type Usuario_has_roles = {
  id_us_rol: number
  usuario_id: Usuarios
  rol_id: Roles[]
  fecha_expiracion?: Date | null
  responsable_id?: Usuarios | null
}
export type Logs = {
  id: number
  usuario: string
  modulo: string
  accion: string
  descripcion: string
  fecha_accion: string
  justificacion?: string | null
  ip: string
}
export type Planograma = {
  id_celda: number
  cuarto: string
  anaquel: string
  sector: string
  fila: string
  no_celda: string
  created_at: Date
}
export type Datos_pasaporte = {
  id_dato: number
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
  localidad: string
  grado_peligro_red_list: Grado_peligro_red_list
  grado_peligro_nom059: Grado_peligro_nom059
  proyecto_asociado: string
  activo: boolean
  uso: UsosEnum
  created_at: Date
}
export type Corto_plazo = {
  id_cr_plazo: number
  medio_cultivo: string
  concentracion_medio: number
  fuente_carbono: string
  concentracion_fuente_carbono: number
  temperatura_incubacion: number
  periodo_conservacion: string
  cm_fecha_establecimiento: Date
  fecha_ult_inspeccion: Date
  fecha_sig_inspeccion: Date
  no_subcultivos: number
  created_at: Date
  planta_id: Datos_pasaporte
  estado: EstadoCortoPlazo
  celda_id: Planograma
  celda_temporal: Planograma | null
  responsable_id: Usuarios
  observaciones: string
}

export type Crecimiento_minimo = {
  id_cr_min: number
  medio_cultivo: string
  concentracion_medio: number
  fuente_carbono: string
  concentracion_fuente_carbono: number
  temperatura_incubacion: number
  periodo_conservacion: string
  cm_fecha_establecimiento: Date
  ultimo_subcultivo: Date
  siguiente_subcultivo: Date
  no_subcultivos: number
  created_at: Date
  planta_id: Datos_pasaporte
  estado: EstadoCrMin
  celda_id: Planograma
  celda_temporal?: Planograma | null
  responsable_id: Usuarios
  observaciones: string
}

export type Criopreservacion = {
  id_criop: number
  tecnica: string
  tamano_explante: string
  medio_precultivo: string
  tiempo_precultivo: number
  concentracion_suc_precultivo: number
  concentracion_alginato: number
  concentracion_cloruro: number
  tiempo_polimerizacion: number
  concentracion_ls: number
  tiempo_ls: number
  concentracion_sol_recalentamiento: number
  tiempo_sol_recalentamiento: number
  medio_recuperacion: string
  rcv_recuperacion: string
  tipo_vitrificacion: string
  tiempo_vitrificacion: number
  fecha_ultima_recuperacion: Date
  fecha_sig_recuperacion: Date
  fecha_establecimiento: Date
  estado: EstadoCrio
  observaciones: string
  celda: string //Columna temporal, en teoría, se maneja un planeograma distino en plantas
  // en crio preservacion
  planta_id: Datos_pasaporte
  responsable_id: Usuarios
}

export type Protocolos_general = {
  id_prt_gen: number
  planta_id: Datos_pasaporte
  corto_plazo?: Corto_plazo | null
  cr_min?: Crecimiento_minimo | null
  criop?: Criopreservacion | null
  duplicado: boolean
  created_at: Date
}

export type Reactivos = {
  id_reactivo: number
  nombre_reactivo: string
  lote: string
  fecha_caducidad: Date
  estado: EstadoReactivo
  cantidad: number
  unidad: string
  ubicacion: string
  observaciones?: string | null
  investigador_id: Usuarios
  proyecto_asociado: string
  created_at: Date
}
export type Soluciones_con_reactivos = {
  solucion_id: Soluciones
  //El back está arreglado para que arroje los registros de salidas_reactivos
  //en el mismo objeto que de soluciones, para mayor facilidad de manejo en el front
  reactivo_id: Reactivos[]
  //Estas cantidades deben estar relacionadas al reactivo utilizado
  //Este registro se recupera de la tabla salidas_reactivos, el back se encargará de arrojar
  //este objeto de números relacionados para mayor fácil acceso en el front
  cantidades_utilizadas: number[]
}
export type Soluciones = {
  id_solucion: number
  nombre_solucion: string
  concentracion: string
  cantidad_preparada: number
  unidad: string
  ph: number
  fecha_preparacion: Date
  ubicacion: string
  lote: string
  observaciones: string | null
  created_at: Date
  estado: EstadoSolucion
  responsable_id: Usuarios
}
export type Salidas_reactivo = {
  id_salida: number
  cantidad_utilizada: number
  created_at: Date
  reactivo_id: Reactivos
  solucion_id: Soluciones
}

export type Mermas_reactivo = {
  id_merma: number
  cantidad_merma: number
  unidad: string
  observaciones: string
  fecha_termino: Date
  created_at: Date
  reactivo_id: Reactivos
}

export type HistMant = {
  id_mantenimiento: number
  descripcion: string
  observaciones: string
  protocolo: Protocolos
  tipo: TipoMant
  fecha: Date
  planta_id: Datos_pasaporte
}

export type Celda_temporal_crmin = {
  id_crmin_celda: number
  celda_id: Planograma
  cr_min_id: Crecimiento_minimo
  created_at: Date
}

export type Celda_temporal_cr_plazo = {
  id_crplazo_celda: number
  celda_id: Planograma
  cr_plazo_id: Corto_plazo
  created_at: Date
}

export type ImgUs = {
  id_img_us: number
  ruta_img: string
  usuario_id: Usuarios
  created_at: Date
}
