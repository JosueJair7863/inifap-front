import axios from 'axios'
import { JwtService } from './jwt.service'
import { environment } from '../utils/environment'
import { CriopreservacionDTO, CriopreservacionesDTO } from '../utils/types/dtos'
import { Criopreservacion } from '../utils/types/types'

export class CriopreservacionService {
  constructor(private readonly jwtService: JwtService) {}

  /**
   * Pide todos los registros de la tabla criopreservacion. Almacenar en un
   * arreglo tipo Criopreservacion
   * @returns Retorna un arreglo tipo Criopreservacion (revisar types.ts)
   */
  async getCriopreservacion(): Promise<Criopreservacion[]> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetCriopreservacion, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })

      return response.data //Utilizar tipo Criopreservacion (está en types.ts)
    } catch (error) {
      console.error('Ocurrió un error al intentar obtener los registros de criopreservacion', error)
    }
  }
  /**
   * Pide un registro especifico en criopreservacion. Almacena en un objeto
   * @param id_criop Llave primaria del registro a buscar
   * @returns Retorna un objeto tipo Criopreservacion (revisar types.ts)
   */
  async getOneCriopreservacion(id_criop: number): Promise<Criopreservacion> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetOneCriopreservacion + id_criop, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar obtener el registro ${id_criop} de criopreservacion`,
        error,
      )
    }
  }
  /**
   * Hace petición de registro en la tabla de criopreservacion. Utilizar el tipo
   * CriopreservacionDto para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección
   * @param body Utiliza la estructura CriopreservacionDto para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registro en criopreservacion
   */
  async crearCriopreservacion(body: CriopreservacionDTO) {
    try {
      const response = await axios.post(
        environment.ApiIP + environment.ApiRegistrarCriopreservacion,
        body,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(`Ocurrió un error al intentar registrar criopreservacion`, error)
    }
  }
  /**
   * Hace petición de varios registros en la tabla de Criopreservacion. Utilizar el tipo
   * CriopreservacionesDTO para empaquetar los datos, todos los atributos de la entidad con el envío del
   * dato deben coincidir a la perfección.
   * Se debe convertir el .xlsx o .csv a JSON con empaquetado de CriopreservacionDTO para utilizar
   * este servicio
   * @param body Utiliza la estructura CriopreservacionesDTO para empaquetar los datos para el registro
   * el back se encargará del resto ;)
   * @returns Registros en Corto Plazo
   */
  async registroMasivoCriopreservacion(body: CriopreservacionesDTO[]) {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiRegistroMasivoCriopreservacion, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data //Retorna tipo de dato Criopreservacion[] (se encuentra en types.ts)
    } catch (error) {
      console.error('Ocurrió un error al intentar hacer registros en criopreservacion', error)
      throw error
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de corto_plazo.
   * Actualiza los valores de las columnas fecha_sig_recuperacion, fecha_ultima_recuperacion
   * y estado a recuperado
   * @param id_cr_plazo Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd
   * @returns Registro actualizado de la tabla corto_plazo
   */
  async mantenimientoCriop(
    id_criop: number,
    body: { fecha_sig_recuperacion: Date; fecha_ultima_recuperacion: Date },
  ) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiMantenimientoCriopreservacion + id_criop,
        body,
        { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } },
      )
      return response
    } catch (error) {
      console.error('Ocurrió un error al intentar dar mantenimiento en criopreservacion', error)
      throw error
    }
  }
  /**
   * Pide la actualización de un registro en la tabla de criopreservacion.
   * Utiliza CriopreservacionDto, procura que ningún dato haga falta (NO ADMITIR DATOS NULOS),
   * si existe un atributo que no se vaya actualizar, solo rellena con los datos anteriores.
   * @param id_cr_min Llave primaria del registro a actualizar en la bd
   * @param body Atributos a actualizar del registro en la bd, utiliza la estructura CriopreservacionDto
   * @returns Registro actualizado de la tabla criopreservacion
   */
  async upCriopreservacion(id_criop: number, body: CriopreservacionDTO) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiActualizarCriopreservacion + id_criop,
        body,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar actualizar el registro ${id_criop} criopreservacion`,
        error,
      )
    }
  }
  /**
   * Pide la reactivación (cambiar a no especificado)/desactivación (cambiar a inactivo)
   * de un registro en criopreservacion. Solo basta con mandar la llave primaria del registro
   * a manipular
   * @param id_cr_min Llave primaria del registro a desactivar/reactivar
   * @returns Retorna el registro desactivado / reactivado
   */
  async des_reacCriop(id_criop: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiDesReacCriopreservacion + id_criop,
        {},
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response
    } catch (error) {
      console.error(
        `Ocurrió un error al intentar desactivar/reactivar el registro ${id_criop} criopreservacion`,
        error,
      )
    }
  }

  async registroMasivo(data: CriopreservacionDTO[]) {
  try {
    const response = await axios.post(
      environment.ApiIP + environment.ApiRegistroMasivoCriopreservacion,
      data,
      {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` }
      }
    );
    return response.data;
  } catch (err) {
    console.error(' Error en registro masivo Criopreservacion', err);
    throw err;
  }
}

}
