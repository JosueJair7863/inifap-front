import { CrMinDto, CrsMinsDto } from '../utils/types/dtos'
import { JwtService } from './jwt.service'
import axios from 'axios'
import { environment } from '../utils/environment'
import { Celda_temporal_crmin, Crecimiento_minimo } from '../utils/types/types'

export class Crecimiento_minimoService {
  constructor(private readonly jwtService: JwtService) {}
  /**
   * Consulta todos los registros en la tabla de crecimientoi-minimo
   * El tipo de dato a utilizar se encuentra en types.ts y se llama
   * Crecimiento_minimo
   * @returns Retorna un arreglo con los registros en crecimiento-minimo. Utiliza el type
   * Crecimiento_minimo para tener la estructura de los datos recibidos
   */
  async getCrMins(): Promise<Crecimiento_minimo[]> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetCrMinimos, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato Crecimiento_minimo (se encuentra en types.ts)
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar obtener los registros de crecimiento minimo',
        error,
      )
      throw error
    }
  }
  /**
   * Consulta un registro especifico en la tabla de crecimientoi-minimo
   * El tipo de dato a utilizar se encuentra en types.ts y se llama
   * Crecimiento_minimo
   * @param id_cr_min
   * @returns Retorna un objeto crecimiento-minimo. Utiliza el type
   * Crecimiento_minimo para tener la estructura del dato recibido
   */
  async getCrMin(id_cr_min: number): Promise<Crecimiento_minimo> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetCrMinimo + id_cr_min, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato Crecimiento_minimo (se encuentra en types.ts)
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar obtener los registros de crecimiento minimo',
        error,
      )
      throw error
    }
  }
   /**
   * Consulta los registros en la tabla de celda_temporal_cr_min
   * El tipo de dato a utilizar se encuentra en types.ts y se llama
   * celda_temporal_cr_min
   * @returns Retorna un objeto celda_temporal_cr_min. Utiliza el type
   * celda_temporal_cr_min para tener la estructura del dato recibido
   */
  async getCeldasTemporales(): Promise<Celda_temporal_crmin[]> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetCeldasTempCrMin,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data //Retorna tipo de dato celda_temporal_cr_min (se encuentra en types.ts)
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar obtener los registros de celda_temporal_cr_min',
        error,
      )
      throw error
    }
  }
  /**
   * Consulta un registro especifico en la tabla de celda_temporal_crmin
   * El tipo de dato a utilizar se encuentra en types.ts y se llama
   * Celda_temporal_crmin
   * @param id_cr_min Llave primaria de la planta en crecimiento minimo
   * @returns Retorna un objeto Celda_temporal_crmin. Utiliza el type
   * Celda_temporal_crmin para tener la estructura del dato recibido
   */
  async getCeldaTemporal(id_cr_min: number): Promise<Celda_temporal_crmin> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetCeldaTempCrMin + id_cr_min, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato Celda_temporal_crmin (se encuentra en types.ts)
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar obtener los registros de celda_temporal_crmin',
        error,
      )
      throw error
    }
  }
  /**
   * Hace petición de registro en la tabla de crecimiento mínimo. Utilizar el tipo
   * CrMinDto para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección
   * @param body Utiliza la estructura CrMinDto para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registro en crecimiento mínimo
   */
  async crearCrMin(body: CrMinDto) {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiRegistrarCrMinimo, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato Crecimiento_minimo (se encuentra en types.ts)
    } catch (error) {
      console.error('Ocurrió un error al intentar hacer un registro en crecimiento minimo', error)
      throw error
    }
  }
  /**
   * Hace petición de varios registros en la tabla de crecimiento_minimo. Utilizar el tipo
   * CrMinDto para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección.
   * Se debe convertir el .xlsx o .csv a JSON con empaquetado de CrMinDto para utilizar
   * este servicio
   * @param body Utiliza la estructura CrMinDto para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registros en Corto Plazo
   */
  async registroMasivoCrMin(body: CrMinDto[]) {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiRegistroMasivoCrMininimos, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato crecimiento_minimo[] (se encuentra en types.ts)
    } catch (error) {
      console.error('Ocurrió un error al intentar hacer registros en crecimiento_minimo', error)
      throw error
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de crecimiento_minimo.
   * Actualiza los valores de las columnas siguiente_subcultivo, ultimo_subcultivo
   * y estado a inspeccionado
   * @param id_cr_min Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd
   * @returns Registro actualizado de la tabla crecimiento_minimo
   */
  async mantenimientoCrMin(
    id_cr_min: number,
    body: { siguiente_inspeccion: Date; ultima_inspeccion: Date },
  ) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiMantenimientoCrMinimo + id_cr_min,
        body,
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error('Ocurrió un error al intentar dar mantenimiento en crecimiento_minimo', error)
      throw error
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de crecimiento_minimo.
   * Utiliza CrMinDto, procura que ningún dato haga falta (NO ADMITIR DATOS NULOS),
   * si existe un atributo que no se vaya actualizar, solo rellena con los datos anteriores.
   * @param id_cr_min Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd, utiliza la estructura CrMinDto
   * @returns Registro actualizado de la tabla crecimiento_minimo
   */
  async upCrMin(id_cr_min: number, body: CrMinDto) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiActualizarCrMinimo + id_cr_min,
        body,
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar actualizar un registro en crecimiento minimo',
        error,
      )
      throw error
    }
  }
  /**
   * Pide la reactivación (cambiar a no especificado)/desactivación (cambiar a inactivo)
   * de un registro en crecimiento_minimo. Solo basta con mandar la llave primaria del registro
   * a manipular
   * @param id_cr_min Llave primaria del registro a desactivar/reactivar
   * @returns Retorna el registro desactivado / reactivado
   */
  async des_reacCrmin(id_cr_min: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiDesReacCrMinimo + id_cr_min,
        {},
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar desactivar/reactivar un registro en crecimiento minimo',
        error,
      )
      throw error
    }
  }

  /**
   * OJO: ESTA API NO ESTA REALMENTE ASEGURADA QUE DEBA SER UTILIZADA
   * Pide la eliminación de un registro en la tabla de crecimiento minimo
   * @param id_cr_min Llave primaria del registro a eliminar
   * @returns Registro eliminado en la tabla de crecimiento_minimo
   */
  async eliminarCrMin(id_cr_min: number) {
    try {
      const response = await axios.delete(
        environment.ApiIP + environment.ApiEliminarCrMinimo + id_cr_min,
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error(
        'Ocurrió un error al intentar eliminar un registro en crecimiento minimo',
        error,
      )
      throw error
    }
  }

  async registroMasivo(data: CrsMinsDto[]) {
  try {
    const response = await axios.post(
      environment.ApiIP + environment.ApiRegistroMasivoCrMininimos,
      data,
      {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` }
      }
    );
    return response.data;
  } catch (err) {
    console.error(' Error en registro masivo CrMin', err);
    throw err;
  }
}
}
