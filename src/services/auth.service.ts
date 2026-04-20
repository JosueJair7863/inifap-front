/* eslint-disable @typescript-eslint/no-explicit-any */
import { environment } from '../utils/environment'
import { Axios } from 'axios'

export class AuthService {
  constructor(private axios: Axios) {}

  /**
   * Esta funcion se encarga de que el usuario inicie sesión en la aplicación,
   * obteniendo su token para acceder a las funcionalidades según su rol asignado.
   * @param data Recibe username.value y password.value en forma de objeto
   * @returns Token jwt que permite al usuario a acceder a endpoint
   */
  async Login(data: any) {
    try {
      const response = await this.axios.post(environment.ApiIP + environment.ApiLogin, data)
      const token = response.data.access_token
      if (token) {
        localStorage.setItem('tok', token)
        return true
      } else {
        return false
      }
    } catch (error: any) {
      if (error.status === 401) {
        return false
      } else {
        console.error('Error during authentication:', error)
        throw error
      }
    }
  }
}

export function tokenGetter() {
  return localStorage.getItem('tok')
}
