import axios from 'axios'
import { JwtService } from './jwt.service'
import { environment } from '../utils/environment'
import { Protocolos_general } from '../utils/types/types'

export class ProtocolosGeneralService {
  constructor(private readonly jwtService: JwtService) {}

  /**
   * Obtiene todos los registros en la tabla de protocolos_general
   * Recuerda que para un mejor manejo de los datos obtenidos
   * Utilizar el tipo Protocolos_general que se encuentra en types.ts
   * @returns Arreglo con los registros de la tabla protocolos_general
   */
  async getProtocolosGService(): Promise<Protocolos_general[]> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetProtocolosGeneral, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(error)
      throw new error(
        `Ocurrió un error al intentar obtener los registros en la tabla protocolos_general: ${error}`,
      )
    }
  }

  async cambiarEstadoDuplicado(planta_id: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiCambiarEstadoDuplicado + planta_id,
        {},
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      console.log(response.data)
      return response.data

    } catch (error) {
      throw new error(
        `Ocurrió un error al intentar cambiar el valor de duplicado en la planta ${planta_id}: ${error}`,
      )
    }
  }
}
