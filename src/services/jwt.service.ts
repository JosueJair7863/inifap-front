import { jwtDecode } from 'jwt-decode'

interface JwtPayload {
  sub: number
  rol: string
  exp?: number
  iat?: number
  /**
   * Si el usuario tiene un solo rol y es temporal, los campos de fecha_expiracion
   * y responsable_id, estarán relacionados a rol.
   * De lo contrario, si tiene dos roles, los campos de fecha_expiracion
   * y responsable_id, estarán sobre el rol temporal (mientras no haya expirado).
   * De lo contrario, si solo tiene un rol y es definitvo, los campos de fecha_expiracion
   * y responsable_id serán nulos.
   */
  fecha_expiracion: Date | null
  responsable_id: string | null
  // **************************
  codigo: string
  nombres: string
  apellidos: string
  // Agrega otras propiedades si las necesitas
}

export class JwtService {
  getToken(): string | null {
    return localStorage.getItem('tok')
  }

  decodeToken(): JwtPayload | null {
    const token = this.getToken()
    if (!token) return null
    try {
      const decoded = jwtDecode<JwtPayload>(token)
      return decoded
    } catch (error) {
      console.error('Error decoding token', error)
      return null
    }
  }

  getRol(): string | null {
    const decoded = this.decodeToken()
    if (!decoded) return null
    localStorage.setItem('rol', decoded.rol)
    return decoded.rol
  }

   /**
   * Devuelve la fecha de expiración real del JWT,
   * usando primero el `exp` estándar, convirtiéndolo a Date.
   * Si no existe, cae en tu claim `fecha_expiracion`.
   */
  getFechaExpiracion(): Date | null {
    const decoded = this.decodeToken()
    if (!decoded) return null

    if (typeof decoded.exp === 'number') {
      // exp viene en segundos; JS Date usa milisegundos
      return new Date(decoded.exp * 1000)
    }

    if (decoded.fecha_expiracion) {
      return new Date(decoded.fecha_expiracion)
    }

    return null
  }

  getResponsableUsername(): string | null {
    const decoded = this.decodeToken()
    if (!decoded) return null
    return String(decoded.responsable_id)
  }

  getId(): string | null {
    const decoded = this.decodeToken()
    if (!decoded) return null
    return decoded.codigo
  }

  getSub(): number | null {
    const decoded = this.decodeToken()
    if (!decoded) return null
    return decoded.sub
  }

  getInfo(): JwtPayload | null {
    const decoded = this.decodeToken()
    if (decoded) {
      localStorage.setItem('sub', String(decoded.sub))
      localStorage.setItem('nombres', decoded.nombres)
      localStorage.setItem('apellidos', decoded.apellidos)
      localStorage.setItem('codigo', decoded.codigo)
      localStorage.setItem('rol', decoded.rol)
      localStorage.setItem('responsable_id', decoded.responsable_id)
      localStorage.setItem('fecha_expiracion', String(decoded.fecha_expiracion))
    }
    return decoded
  }

  cerrarSesion(): void {
    localStorage.clear()
    window.location.replace('/')
  }
}