export const environment = {
  production: false,
  ApiIP: 'http://localhost:3000/api/',
  ApiUP: 'http://localhost:3000/uploads/',

  /**
   * General
   */
  ApiLogin: 'auth/login', //Post

  /**
   * Roles
   */
  ApiGetRoles: 'roles/', //GET Obtiene los roles registrados en la BD
  ApiGetUsuariosByRoles: 'roles/usuarios',
  ApiGetUsuariosByRolesSeparados: 'roles/usuarios/separados',
  ApiGetUsuarioByRolesSeparados: 'roles/usuario/separados/', //GET :id_usuario
  ApiGetUsuarioWRoles: 'roles/usuario/', //GET :id_usuario

  /**
   * Usuarios
   */
  ApiGetUsuarios: 'usuarios/', //GET Obtiene todos los usuarios registrados en la BD
  ApiGetUsuarioPorId: 'usuarios', //GET
  ApiCrearUsuarios: 'usuarios/crear',// POST
  ApiCrearUsuarioTemporal: 'usuarios/crearTemporal', //POST
  ApiActualizarUsuario: 'usuarios/actualizar/', //PATCH
  ApiReactivarUsuario: 'usuarios/reactivar/', //PATCH
  ApiDesactivarUsuario: 'usuarios/desactivar/', //PATCH
  ApiCompararContrasena: 'usuarios/comparar/', // GET /:password/:id_usuario
  ApiCambiarContrasena: 'usuarios/cambiarContrasena/', //PATCH /:id_usuario

  /**
   * Img-us
   */
  ApiSubirImgUs: 'img-us/subir-img', //POST
  ApiRegistrarImgUs: 'img-us/crear', //POST
  ApiGetImgUsPorUs: 'img-us/', //GET /:id_usuario
  ApiUpImgUs: 'img-us/actualizar/', //PATCH /:id_img_us
  /**
   * Datos pasaporte
   */
  ApiGetDatosPasaporte: 'datos-pasaporte/', //GET
  ApiGetDatoPasaporte: 'datos-pasaporte/', //GET :id_dato
  ApiCrearDatoPasaporte: 'datos-pasaporte/crear', //POST
  ApiRegistroMasivoDatosPasaporte: 'datos-pasaporte/registroMasivo', //POST
  ApiActualizarDatoPasaporte: 'datos-pasaporte/actualizar/', //PATCH
  ApiReactivarDatoPasaporte: 'datos-pasaporte/reactivar/', //PATCH
  ApiDesactivarDatoPasaporte: 'datos-pasaporte/desactivar/', //PATCH
  /**
   * Crecimiento minimo
   */
  ApiGetCrMinimos: 'crecimiento-minimo', //GET
  ApiGetCrMinimo: 'crecimiento-minimo/', //GET :id_cr_min
  ApiGetCeldasTempCrMin: 'crecimiento-minimo/todas_celdas_temporales', //GET
  ApiGetCeldaTempCrMin: 'crecimiento-minimo/celda_temporal/', //GET :id_cr_min
  ApiRegistrarCrMinimo: 'crecimiento-minimo/registrar', //POST
  ApiRegistroMasivoCrMininimos: 'crecimiento-minimo/registrosMasivos', //POST + body: CrMinDto[]
  ApiMantenimientoCrMinimo: 'crecimiento-minimo/mantenimiento/', //PATCH + body
  ApiActualizarCrMinimo: 'crecimiento-minimo/actualizar/', //PATCH :id_cr_min
  ApiDesReacCrMinimo: 'crecimiento-minimo/des-reac/', // PATCH :id_cr_min
  ApiEliminarCrMinimo: 'crecimiento-minimo/eliminar/', // DELETE :id_cr_min
  /**
   * Criopreservacion
   */
  ApiGetCriopreservacion: 'criopreservacion/', // GET
  ApiGetOneCriopreservacion: 'criopreservacion/', //GET :id_criop
  ApiRegistrarCriopreservacion: 'criopreservacion/registrar', //POST
  ApiRegistroMasivoCriopreservacion: 'criopreservacion/registroMasivo', //POST + body: CriopreservacionDto[]
  ApiMantenimientoCriopreservacion: 'criopreservacion/mantenimiento/', //PATCH /:id_criop + body
  ApiActualizarCriopreservacion: 'criopreservacion/actualizar/', //PATCH :id_criop
  ApiDesReacCriopreservacion: 'criopreservacion/des-reac/', //PATCH :id_criop
  /**
   * Corto_plazo
   */
  ApiGetCortosPlazos: 'corto-plazo', //GET
  ApiGetCortoPlazo: 'corto-plazo/', //GET /:id_cr_plazo
  ApiGetCeldasTempCrPlazo: 'corto-plazo/todas_celdas_temporales', //GET
  ApiGetCeldaTempCrPlazo: 'corto-plazo/celda_temporal/', //GET + :id_cr_plazo
  ApiCrCortoPlazo: 'corto-plazo/registrar', //POST + body: CortoPlazoDto
  ApiRegistroMasivoCortosPlazos: 'corto-plazo/registroMasivo', //POST + body: CortoPlazoDto[]
  ApiMantenimientoCortoPlazo: 'corto-plazo/mantenimiento/', //PATCH + body
  ApiUpCortoPlazo: 'corto-plazo/actualizar/', //PATCH + Param :id_cr_plazo + body: CortoPlazoDto
  ApiDesReacCortoPlazo: 'corto-plazo/des-reac/', //PATCH + Param :id_cr_plazo + body = {}
  /**
   * Protocolos_general
   */
  ApiGetProtocolosGeneral: 'protocolos-general', //GET
  ApiCambiarEstadoDuplicado: 'protocolos-general/duplicado/', //PATCH + planta_id
  /**
   * Logs
   */
  ApiGetLogs: 'logs', //GET
  ApiCrearLog: 'logs/crear', //POST
  /**
   * Reactivos
   */
  ApiGetReactivos: 'reactivos', //GET
  ApiGetReactivo: 'reactivos/', //GET
  ApiCrReactivo: 'reactivos/registrar', //POST + body: ReactivoDto
  ApiUpReactivo: 'reactivos/actualizar/', //PATCH + param :id_reactivo + body: ReactivoDto
  ApiDesReacReactivo: 'reactivos/des-reac/', //PATCH + param :id_reactivo + body = {}
  ApiRegistroMasivoReactivos: 'reactivos/registroMasivo', //POST + body: ReactivoDto[]
  /**
   * Soluciones
   */
  ApiGetSoluciones: 'soluciones/', //GET
  ApiGetSalidasReactivo: 'soluciones/salidas_reactivo/', //GET :id_solucion
  ApiGetSolucionConReactivos: 'soluciones/con_reactivos/', //GET :id_solucion
  ApiCrSolucion: 'soluciones/registrar', //POST + body: SolucionesDto
  ApiUpSolucion: 'soluciones/actualizar/', //PATCH + param :id_solucion + body: SolucionesDto
  ApiDesReacSolucion: 'soluciones/des-reac/', //PATCH + param :id_solucion + body = {}
  ApiRegistroMasivoSoluciones: 'soluciones/registroMasivo', //POST + body: SolucionesDto[]
  /**
   * Historial-mantenimiento
   */
  ApiGetHistMant: 'historial-mantenimiento/', //GET
  ApiCrHistMant: 'historial-mantenimiento/registrar', //POST + body: HistMantDto
  ApiUpHistMant: 'historial-mantenimiento/actualizar/', //PATCH + param id_mantenimiento + body: HistMantDto
  /**
   * Planograma
   */
  ApiGetCeldasPlanograma: 'planograma', //GET
  ApiCrCeldaPlanograma: 'planograma/registrar', //POST
  ApiUpCeldaPlanograma: 'planograma/actualizar/', //PATCH /id_celda
}
