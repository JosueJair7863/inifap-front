import axios from 'axios'
import { JwtService } from './jwt.service'
import { ReactivoDto } from '../utils/types/dtos'
import { environment } from '../utils/environment'
import { Reactivos } from '../utils/types/types'

export class ReactivosService {
  constructor(private readonly jwtService: JwtService) {}
  /**
   * Obtiene todos los registros de la Tabla Reactivos de la base de datos.
   * Utilizar Reactivos para los datos recibidos, se encuentra en types.ts
   * @returns Arreglo de objetos de Reactivos. Utilizar type Reactivos para tener
   * la estructura de los datos recibidos
   */
  async getReactivos(): Promise<Reactivos[]> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetReactivos, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar obtener los registros de reactivos',
        error,
      )
      throw error
    }
  }
  /**
   * Obtiene un registro especifico de la Tabla Reactivos de la base de datos.
   * Utilizar Reactivos para los datos recibidos, se encuentra en types.ts
   * @param id_reactivo la llave primaria del reactivo a consultar
   * @returns Arreglo de objetos de Reactivos. Utilizar type Reactivos para tener
   * la estructura de los datos recibidos
   */
  async getReactivo(id_reactivo: number): Promise<Reactivos> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetReactivo + id_reactivo, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar obtener el registro de reactivo con id ${id_reactivo}`,
        error,
      )
      throw error
    }
  }
  /**
   * Hace petición de registro en la tabla de Reactivos. Utilizar el tipo
   * ReactivoDto para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección
   * @param body Utiliza la estructura ReactivoDto para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registro en Reactivos
   */
  async crearReactivo(body: ReactivoDto) {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiCrReactivo, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato Reactivos (se encuentra en types.ts)
    } catch (error) {
      console.error('Ocurrió un error al intentar hacer un registro en Reactivos', error)
      throw error
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de Reactivos.
   * Utiliza ReactivoDto, procura que ningún dato haga falta (NO ADMITIR DATOS NULOS),
   * si existe un atributo que no se vaya actualizar, solo rellena con los datos anteriores.
   * @param id_reactivo Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd, utiliza la estructura ReactivoDto
   * @returns Registro actualizado de la tabla Reactivos
   */
  async upReactivo(id_reactivo: number, body: ReactivoDto) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiUpReactivo + id_reactivo,
        body,
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error('Ocurrió un error al intentar actualizar un registro en Reactivos', error)
      throw error
    }
  }
  /**
   * Pide la reactivación (cambiar a no especificado)/desactivación (cambiar a inactivo)
   * de un registro en Reactivos. Solo basta con mandar la llave primaria del registro
   * a manipular
   * @param id_reactivo Llave primaria del registro a desactivar/reactivar
   * @returns Retorna el registro desactivado / reactivado
   */
  async des_reacReactivo(id_reactivo: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiDesReacReactivo + id_reactivo,
        {},
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar desactivar/reactivar un registro en Reactivos con id ${id_reactivo}`,
        error,
      )
      throw error
    }
  }

  async registroMasivoReactivos(body: ReactivoDto[]) {
    try {
      const response = await axios.post(
        environment.ApiIP + environment.ApiRegistroMasivoReactivos,
        body,
        {
          headers: {
            Authorization: `Bearer ${this.jwtService.getToken()}`
          }
        }
      )
      return response.data // puede ser Reactivo[] si el backend devuelve los registros
    } catch (error) {
      console.error('Error al registrar masivamente los reactivos:', error)
      throw error
    }
  }
}
