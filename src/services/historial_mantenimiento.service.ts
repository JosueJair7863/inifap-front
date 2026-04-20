import axios from 'axios'
import { JwtService } from './jwt.service'
import { environment } from '../utils/environment'
import { HistMantDto } from '../utils/types/dtos'
import { Protocolos, TipoMant } from '../utils/types/enums'

export class HistMantService {
  constructor(private readonly jwtService: JwtService) {}

  /**
   * Obtiene todos los registros de la Tabla historial_mantenimiento de la base de datos.
   * Utilizar HistMant para los datos recibidos, se encuentra en types.ts
   * @returns Arreglo de objetos de HistMant. Utilizar type HistMant para tener
   * la estructura de los datos recibidos
   */
  async getHistMant() {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetHistMant, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar obtener los registros de historial_mantenimiento',
        error,
      )
      throw error
    }
  }

  /**
   * Hace petición de registro en la tabla de historial_mantenimiento. Utilizar el tipo
   * HistMantDto para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección
   * @param body Utiliza la estructura HistMantDto para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registro en historial_mantenimiento
   */
  async crearHistMant(body: {
    observaciones: string
    descripcion: string
    protocolo: Protocolos
    tipo: TipoMant
    /**
     * Traer las llaves primarias (no de id), el back se encarga
     * de buscar los registros en la bd
     */
    responsable_id: number
    planta_id: number
  }) {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiCrHistMant, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato HistMant (se encuentra en types.ts)
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar hacer un registro en historial_mantenimiento',
        error,
      )
      throw error
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de historial_mantenimiento.
   * Utiliza  HistMantDto, procura que ningún dato haga falta (NO ADMITIR DATOS NULOS),
   * si existe un atributo que no se vaya actualizar, solo rellena con los datos anteriores.
   * @param id_mantenimiento Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd, utiliza la estructura historial_mantenimiento
   * @returns Registro actualizado de la tabla historial_matenimiento
   */
  async upHistMant(id_mantenimiento: number, body: HistMantDto) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiUpHistMant + id_mantenimiento,
        body,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data //Retorna tipo de dato HistMant (se encuentra en types.ts)
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar actualizar un registro con id ${id_mantenimiento} en historial_mantenimiento`,
        error,
      )
      throw error
    }
  }
}
