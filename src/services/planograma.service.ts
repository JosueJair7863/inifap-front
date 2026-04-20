import axios from 'axios'
import { JwtService } from './jwt.service'
import { environment } from '../utils/environment'
import { Planograma } from '../utils/types/types'
import { PlanogramaDTO } from '../utils/types/dtos'

export class PlanogramaService {
  constructor(private readonly jwtService: JwtService) {}

  async getCeldasPlanograma(): Promise<Planograma[]> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetCeldasPlanograma, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error('Ocurrió un error al intentar obtener los registros del planograma', error)
      throw error
    }
  }

  async crCeldasPlanograma(body: PlanogramaDTO): Promise<Planograma> {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiCrCeldaPlanograma, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error('Ocurrió un error al intentar obtener registrar una celda del planograma', error)
      throw error
    }
  }
}
