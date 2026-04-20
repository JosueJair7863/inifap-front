import axios from 'axios'
import { environment } from '../utils/environment'
import { JwtService } from './jwt.service'
import { Datos_pasaporteDTO } from '../utils/types/dtos'
import { Datos_pasaporte } from 'utils/types/types'

export class DatosPasaporteService {
  constructor(private readonly jwtService: JwtService) {}
  /**
   * Obtiene todos los registros de la Tabla Datos_pasaporte de la base de datos.
   * Utilizar Datos_pasaporte para los datos recibidos, se encuentra en types.ts
   * @returns Arreglo de objetos de Datos_pasaporte. Utilizar type Datos_pasaporte para tener
   * la estructura de los datos recibidos
   */
  async getDatosPasaporte(): Promise<Datos_pasaporte[]> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetDatosPasaporte, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error('Ocurrió un error al intentar obtener los registros de Datos_pasaporte', error)
      throw error
    }
  }
  /**
   * Obtiene un registro especifico según la id proporiconada
   * de la tabla dato_pasaporte de la base datos. Utilizar datos_pasaporte para manejar el dato
   * obtenido.
   * @param id_dato Llave primaria para obtener el dato pasaporte
   * @returns Objeto tipo dato_pasaporte
   */
  async getDatoPasaporte(id_dato: number):Promise<Datos_pasaporte> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetDatoPasaporte + Number(id_dato), {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(`Ocurrió un error al intentar obtener el registro con id ${id_dato} de Datos_pasaporte`, error)
      throw error
    }
  }
  /**
   * Hace petición de registro en la tabla de Datos_pasaporte. Utilizar el tipo
   * Datos_pasaporteDTO para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección
   * @param body Utiliza la estructura Datos_pasaporteDTO para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registro en Datos_pasaporte
   */
  async crearDatoPasaporte(body: Datos_pasaporteDTO) {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiCrearDatoPasaporte, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato Datos_pasaporte (se encuentra en types.ts)
    } catch (error) {
      console.error('Ocurrió un error al intentar hacer un registro en Datos_pasaporte', error)
      throw error
    }
  }
  /**
   * Hace petición de varios registros en la tabla de Datos_pasaporte. Utilizar el tipo
   * Datos_pasaporteDTO para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección.
   * Se debe convertir el .xlsx o .csv a JSON con empaquetado de Datos_pasaporteDTO para utilizar
   * este servicio
   * @param body Utiliza la estructura Datos_pasaporteDTO para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registros en Datos_pasaporte
   */
  async registroMasivoDatosPasaporte(body: Datos_pasaporteDTO[]) {
    try {
      const response = await axios.post(
        environment.ApiIP + environment.ApiRegistroMasivoDatosPasaporte,
        body,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data //Retorna tipo de dato Datos_pasaporte[] (se encuentra en types.ts)
    } catch (error) {
      console.error('Ocurrió un error al intentar hacer registros en Datos_pasaporte', error)
      throw error
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de Datos_pasaporte.
   * Utiliza Datos_pasaporteDTO, procura que ningún dato haga falta (NO ADMITIR DATOS NULOS),
   * si existe un atributo que no se vaya actualizar, solo rellena con los datos anteriores.
   * @param id_dato Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd, utiliza la estructura Datos_pasaporteDTO
   * @returns Registro actualizado de la tabla Datos_pasaporte
   */
  async upDatoPasaporte(id_dato: number, body: Datos_pasaporteDTO): Promise<Datos_pasaporte> {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiActualizarDatoPasaporte + id_dato,
        body,
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response.data
    } catch (error) {
      console.error('Ocurrió un error al intentar actualizar un registro en Datos_pasaporte', error)
      throw error
    }
  }
  /**
   * Pide la desactivacion de un en Datos_pasaporte.
   * Solo basta con mandar la llave primaria del registro a manipular
   * @param id_dato Llave primaria del registro a desactivar
   * @returns Retorna el registro desactivado
   */
  async desactivarDatoPasaporte(id_dato: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiDesactivarDatoPasaporte + id_dato,
        {},
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar desactivar un registro en Datos_pasaporte con id ${id_dato}`,
        error,
      )
      throw error
    }
  }

  /**
   * Pide la reactivacion de un en Datos_pasaporte.
   * Solo basta con mandar la llave primaria del registro a manipular
   * @param id_dato Llave primaria del registro a reactivar
   * @returns Retorna el registro reactivado
   */
  async reactivarDatoPasaporte(id_dato: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiReactivarDatoPasaporte + id_dato,
        {},
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar reactivar un registro en Datos_pasaporte con id ${id_dato}`,
        error,
      )
      throw error
    }
  }
}
