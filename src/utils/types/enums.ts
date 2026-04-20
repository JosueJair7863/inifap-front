/**
 * ENUMS para datos_pasaporte Grados de peligro
 */
export enum Grado_peligro_red_list {
  en_peligro = 'En peligro',
  vulnerable = 'Vulnerable',
  casi_amenazado = 'Casi amenazado',
  no_evaluado = 'No evaluado',
}

export enum Grado_peligro_nom059 {
  peligro = 'Peligro de extinción',
  amenazado = 'Amenazado',
  prot_esp = 'Sujeto a protección especial',
  no_evaluado = 'No evaluado',
}

/**
 * ENUM para protocolo de corto plazo
 */
export enum EstadoCortoPlazo {
  no_especificado = 'No especificado',
  prox_mant = 'Próximo para mantenimiento',
  sin_mant = 'Requiere mantenimiento',
  inspeccionado = 'Inspeccionado',
  inactivo = 'Inactivo',
}
/**
 * ENUM para protocolo de crecimiento minimo
 */
export enum EstadoCrMin {
  no_especificado = 'No especificado',
  prox_mant = 'Próximo para mantenimiento',
  sin_mant = 'Requiere mantenimiento',
  inspeccionado = 'Inspeccionado',
  inactivo = 'Inactivo',
}
/**
 * ENUM para protocolo de criopreservacion
 */
export enum EstadoCrio {
  no_especificado = 'No especificado',
  prox_rec = 'Próximo para recuperación',
  sin_rec = 'Requiere recuperación',
  recuperado = 'Recuperado',
  inactivo = 'Inactivo',
}

/**
 * ENUM para reactivos
 */
export enum EstadoReactivo {
  disponible = 'Disponible',
  por_agotarse = 'Por agotarse',
  agotado = 'Agotado',
  inactivo = 'Inactivo',
  no_especificado = 'No especificado',
}

/**
 * ENUM para soluciones
 */
export enum EstadoSolucion {
  activo = 'Activo',
  inactivo = 'Inactivo',
}

/**
 * ENUM de protocolos
 */
export enum Protocolos {
  criopreservacion = 'Criopreservación',
  corto_plazo = 'Corto plazo',
  crecimiento_minimo = 'Crecimiento mínimo',
}

/**
 * ENUM de TipoMant
 */
export enum TipoMant {
  multiplicacion = 'Multiplicación',
  subcultivo = 'Subcultivo',
  establecimiento = 'Establecimiento',
}

/**
 * ENUM usos de plantas
 */
export enum UsosEnum {
  alimento = 'Alimento',
  destilado = 'Destilado',
  medicinal = 'Medicinal',
  ornamental = 'Ornamental',
  otro = 'Otro',
}

/**
 * ENUM subsistema
 */
export enum SubsistemaEnum {
  agricola = 'Agrícola',
  forestal = 'Forestal',
  silvestre = 'Silvestre,'
}
/**
 * ENUM Roles
 */
export enum Roles_validos {
  admin = 'Administrador',
  curador = 'Curador',
  tecnico = 'Técnico',
  consulta = 'Consulta',
}
