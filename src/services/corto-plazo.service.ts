import axios from 'axios'
import { JwtService } from './jwt.service'
import { environment } from '../utils/environment'
import { CortoPlazoDto, CortosPlazosDto } from '../utils/types/dtos'
import { Celda_temporal_cr_plazo, Corto_plazo } from '../utils/types/types'

export class Corto_plazoService {
  constructor(private readonly jwtService: JwtService) {}

  /**
   * Obtiene todos los registros de la Tabla Corto_plazo de la base de datos.
   * Utilizar Corto_plazo para los datos recibidos, se encuentra en types.ts
   * @returns Arreglo de objetos de Corto_plazo. Utilizar type Corto_plazo para tener
   * la estructura de los datos recibidos
   */
  async getCortoPlazos(): Promise<Corto_plazo[]> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetCortosPlazos, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error('Ocurrió un error al intentar obtener los registros de corto plazo', error)
      throw error
    }
  }
  /**
   * Obtiene un registro especifico de corto plazo
   * Utilizar Corto_plazo para el dato recibido, se encuentra en types.ts
   * @returns Objeto de Corto_plazo. Utilizar type Corto_plazo para tener
   * la estructura de los datos recibidos
   */
  async getCortoPlazo(id_cr_plazo: number): Promise<Corto_plazo> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetCortoPlazo + id_cr_plazo,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar obtener el registro con id ${id_cr_plazo} de corto plazo`,
        error,
      )
      throw error
    }
  }
  /**
   * Consulta los registros en la tabla de celda_temporal_cr_plazo
   * El tipo de dato a utilizar se encuentra en types.ts y se llama
   * celda_temporal_cr_plazo
   * @returns Retorna un objeto celda_temporal_cr_plazo. Utiliza el type
   * celda_temporal_cr_plazo para tener la estructura del dato recibido
   */
  async getCeldasTemporales(): Promise<Celda_temporal_cr_plazo[]> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetCeldasTempCrPlazo, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato celda_temporal_cr_plazo (se encuentra en types.ts)
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar obtener los registros de celda_temporal_cr_plazo',
        error,
      )
      throw error
    }
  }
  /**
   * Consulta un registro especifico en la tabla de celda_temporal_cr_plazo
   * El tipo de dato a utilizar se encuentra en types.ts y se llama
   * celda_temporal_cr_plazo
   * @param id_cr_plazo Llave primaria de la planta en crecimiento minimo
   * @returns Retorna un objeto celda_temporal_cr_plazo. Utiliza el type
   * celda_temporal_cr_plazo para tener la estructura del dato recibido
   */
  async getCeldaTemporal(id_cr_plazo: number): Promise<Celda_temporal_cr_plazo> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetCeldaTempCrPlazo + id_cr_plazo,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data //Retorna tipo de dato celda_temporal_cr_plazo (se encuentra en types.ts)
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar obtener los registros de celda_temporal_cr_plazo',
        error,
      )
      throw error
    }
  }
  /**
   * Hace petición de registro en la tabla de Corto_plazo. Utilizar el tipo
   * CortoPlazoDto para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección
   * @param body Utiliza la estructura CortoPlazoDto para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registro en Corto Plazo
   */
  async crearCortoPlazo(body: CortoPlazoDto): Promise<Corto_plazo> {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiCrCortoPlazo, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato Corto_plazo (se encuentra en types.ts)
    } catch (error) {
      console.error('Ocurrió un error al intentar hacer un registro en corto plazo', error)
      throw error
    }
  }
  /**
   * Hace petición de varios registros en la tabla de Corto_plazo. Utilizar el tipo
   * CortosPlazosDto para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección.
   * Se debe convertir el .xlsx o .csv a JSON con empaquetado de CortoPlazoDto para utilizar
   * este servicio
   * @param body Utiliza la estructura CortoPlazoDto para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registros en Corto Plazo
   */
  async registroMasivoCortoPlazo(body: CortosPlazosDto[]) {
    try {
      const response = await axios.post(
        environment.ApiIP + environment.ApiRegistroMasivoCortosPlazos,
        body,
        {
          headers: {
            Authorization: `Bearer ${this.jwtService.getToken()}`,
            'Content-Type': 'application/json',
          },
          transformRequest: [(data) => JSON.stringify(data)], // Solo serializar sin modificar
        },
      )

      return response.data //Retorna tipo de dato Corto_plazo[] (se encuentra en types.ts)
    } catch (error) {
      if (error.response) {
      console.error('Error del servidor:', {
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers
      });
    }
    throw error;
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de corto_plazo.
   * Actualiza los valores de las columnas fecha_sig_inspeccion, fecha_ult_inspeccion y estado
   * a inspeccionado
   * @param id_cr_plazo Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd
   * @returns Registro actualizado de la tabla corto_plazo
   */
  async mantenimientoCortoPlazo(
    id_cr_plazo: number,
    body: { fecha_sig_inspeccion: Date; fecha_ult_inspeccion: Date },
  ) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiMantenimientoCortoPlazo + id_cr_plazo,
        body,
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar dar mantenimiento en un registro de corto plazo',
        error,
      )
      throw error
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de corto_plazo.
   * Utiliza CortoPlazoDto, procura que ningún dato haga falta (NO ADMITIR DATOS NULOS),
   * si existe un atributo que no se vaya actualizar, solo rellena con los datos anteriores.
   * @param id_cr_plazo Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd, utiliza la estructura CortoPlazoDto
   * @returns Registro actualizado de la tabla corto_plazo
   */
  async upCrPlazo(id_cr_plazo: number, body: CortoPlazoDto) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiUpCortoPlazo + id_cr_plazo,
        body,
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error('Ocurrió un error al intentar actualizar un registro en corto_plazo', error)
      throw error
    }
  }
  /**
   * Pide la reactivación (cambiar a no especificado)/desactivación (cambiar a inactivo)
   * de un registro en corto_plazo. Solo basta con mandar la llave primaria del registro
   * a manipular
   * @param id_cr_plazo Llave primaria del registro a desactivar/reactivar
   * @returns Retorna el registro desactivado / reactivado
   */
  async des_reacCrPlazo(id_cr_plazo: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiDesReacCortoPlazo + id_cr_plazo,
        {},
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar desactivar/reactivar un registro en corto_plazo con id ${id_cr_plazo}`,
        error,
      )
      throw error
    }
  }
}
