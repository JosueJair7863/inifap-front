import { LogsDto } from 'utils/types/dtos'
import { environment } from '../utils/environment'
import { JwtService } from './jwt.service'
import axios from 'axios'

export class LogsService {
  constructor(private readonly jwtService: JwtService) {}

  async verLogs() {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetLogs, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar obtener los logs', error)
    }
  }

  async crearLog(body: LogsDto) {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiCrearLog, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar crear el log', error)
    }
  }
}
