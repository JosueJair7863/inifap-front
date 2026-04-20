import axios from 'axios'
import { JwtService } from './jwt.service'
import { environment } from '../utils/environment'
import { SolucionesDto } from 'utils/types/dtos'
import { Salidas_reactivo, Soluciones_con_reactivos } from '../utils/types/types'

export class SolucionesService {
  constructor(private readonly jwtService: JwtService) {}

  /**
   * Obtiene todos los registros de la Tabla Soluciones de la base de datos.
   * Utilizar Soluciones para los datos recibidos, se encuentra en types.ts
   * @returns Arreglo de objetos de Soluciones. Utilizar type Soluciones para tener
   * la estructura de los datos recibidos
   */
  async getSoluciones() {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetSoluciones, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar obtener los registros de crecimiento minimo',
        error,
      )
      throw error
    }
  }
  /**
   * Obtiene todos los registros de la Tabla Soluciones de la base de datos.
   * Utilizar Soluciones para los datos recibidos, se encuentra en types.ts
   * @returns Salidas reactivos
   */
  async getSalidas_reactivo(id_solucion: number): Promise<Salidas_reactivo[]> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetSalidasReactivo + id_solucion,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(
        `'Ocurrió un error al intentar obtener el registro de solucion con id ${id_solucion}'`,
        error,
      )
      throw error
    }
  }
  /**
   * Obtiene todos los registros de la Tabla Soluciones de la base de datos.
   * Utilizar Soluciones para los datos recibidos, se encuentra en types.ts
   * @returns Arreglo de objetos de Soluciones. Utilizar type Soluciones para tener
   * la estructura de los datos recibidos
   */
  async getSolucionConReactivos(id_solucion: number): Promise<Soluciones_con_reactivos> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetSolucionConReactivos + id_solucion,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(
        `'Ocurrió un error al intentar obtener el registro de solucion con id ${id_solucion}'`,
        error,
      )
      throw error
    }
  }


  /**
   * Hace petición de registro en la tabla de Soluciones. Utilizar el tipo
   * ReactivoDto para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección
   * @param body Utiliza la estructura SolucionesDto para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registro en Soluciones
   */
  async crearSolucion(body: SolucionesDto): Promise<Salidas_reactivo[]> {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiCrSolucion, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato Soluciones (se encuentra en types.ts)
    } catch (error) {
      console.error('Ocurrió un error al intentar hacer un registro en Soluciones', error)
      throw error
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de Soluciones.
   * Utiliza SolucionesDto, procura que ningún dato haga falta (NO ADMITIR DATOS NULOS),
   * si existe un atributo que no se vaya actualizar, solo rellena con los datos anteriores.
   * @param id_solucion Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd, utiliza la estructura ReactivoDto
   * @returns Registro actualizado de la tabla Soluciones
   */
  async upSolucion(id_solucion: number, body: SolucionesDto) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiUpSolucion + id_solucion,
        body,
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error('Ocurrió un error al intentar actualizar un registro en Soluciones', error)
      throw error
    }
  }
  /**
   * Pide la reactivación (cambiar a no especificado)/desactivación (cambiar a inactivo)
   * de un registro en Soluciones. Solo basta con mandar la llave primaria del registro
   * a manipular
   * @param id_cr_plazo Llave primaria del registro a desactivar/reactivar
   * @returns Retorna el registro desactivado / reactivado
   */
  async des_reacCrmin(id_cr_plazo: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiDesReacReactivo + id_cr_plazo,
        {},
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar desactivar/reactivar un registro en Soluciones con id ${id_cr_plazo}`,
        error,
      )
      throw error
    }
  }

  async registroMasivoSoluciones(body: SolucionesDto[]) {
    try {
      const response = await axios.post(
        environment.ApiIP + environment.ApiRegistroMasivoSoluciones,
        body,
        {
          headers: {
            Authorization: `Bearer ${this.jwtService.getToken()}`,
          },
        },
      )
      return response.data // puede ser Solucion[] si el backend responde con los registros
    } catch (error) {
      console.error('Error al registrar masivamente las soluciones:', error)
      throw error
    }
  }
}
