import { CrUsuarioDto, CrUsuarioTemporalDTO, UpUsuarioDto } from 'utils/types/dtos'
import { JwtService } from './jwt.service'
import axios from 'axios'
import { environment } from '../utils/environment'
import { Usuario_has_roles, Usuarios, Usuarios_has_roles } from 'utils/types/types'

export class UsuariosService {
  constructor(private readonly jwtService: JwtService) {}

  async crearUsuario(body: CrUsuarioDto) {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiCrearUsuarios, body, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar crear un usuario', error)
    }
  }

  async crearUsuarioTemporal(body: CrUsuarioTemporalDTO) {
    try {
      const response = await axios.post(
        environment.ApiIP + environment.ApiCrearUsuarioTemporal,
        body,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar crear un usuario', error)
    }
  }

  async getUsuarios() {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetUsuarios, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar obtener los usuarios', error)
    }
  }
  async getUsuarioPorID(id: number): Promise<Usuarios> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetUsuarioPorId + '/' + id,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar obtener el usuario', error)
    }
  }
  async getUsuarioConRoles(id_usuario: number): Promise<Usuario_has_roles> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetUsuarioWRoles + id_usuario,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar obtener los usuarios con roles', error)
    }
  }

  async getUsuariosConRoles(): Promise<Usuario_has_roles[]> {
    try {
      const response = await axios.get(environment.ApiIP + environment.ApiGetUsuariosByRoles, {
        headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
      })
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar obtener los usuarios con roles', error)
    }
  }

  async getUsuariosConRolesSeparados(): Promise<Usuarios_has_roles[]> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetUsuariosByRolesSeparados,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar obtener los usuarios con roles', error)
    }
  }

  async getUsuarioConRolesSeparados(id_usuario: number): Promise<Usuarios_has_roles[]> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetUsuarioByRolesSeparados + id_usuario,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar obtener los usuarios con roles', error)
    }
  }

  async actualizarUsuario(id_usuario: number, body: UpUsuarioDto) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiActualizarUsuario + id_usuario,
        body,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response
    } catch (error) {
      console.error(error)
      console.error(
        'Ocurrió un error al intentar actualizar un usuario en usuarios.service.ts -> actualizarUsuario()',
        error,
      )
    }
  }
  async reactivarUsuario(id_usuario: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiReactivarUsuario + id_usuario,
        {},
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar reactivar un usuario', error)
    }
  }

  async desactivarUsuario(id_usuario: number) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiDesactivarUsuario + id_usuario,
        {},
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al intentar desactivar un usuario', error)
    }
  }

  async compararContrasena(password: string, id_usuario: number): Promise<boolean> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiCompararContrasena + password + '/' + id_usuario,
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(error)
      console.error('Ocurrió un error al comparar contrasenas', error)
    }
  }

  async cambiarContrasena(id_usuario: number, password: string) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiCambiarContrasena + id_usuario,
        { password },
        {
          headers: { Authorization: `Bearer ${this.jwtService.getToken()}` },
        },
      )
      return response.data
    } catch (error) {
      console.error(error)
      console.error(
        `Ocurrió un error al intentar cambiar la contrasena al usuario con id: ${id_usuario}`,
        error,
      )
    }
  }
}
