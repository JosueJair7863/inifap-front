import { environment } from '../utils/environment'
import { JwtService } from './jwt.service'
import axios from 'axios'
import { imgUsDto } from '../utils/types/dtos'
import { ImgUs } from '../utils/types/types'
export class ImgUsService {
  constructor(private readonly jwtService: JwtService) {}
  /**
   * Esta función se encarga de subir una imagen para un usuario al servidor, y este
   * retorna la ruta para que sea almacenada en la base de datos, y con ella, consultar
   * la imagen
   * @param file Archivo de la imagen a subir
   * @returns ruta de la imagen en el servidor (la que se debe almacenar en la tabla img-us)
   */
  async subirImg(file: File) {
    try {
      const formData = new FormData()
      formData.append('file', file) // 'file' debe coincidir con el nombre usado en FileInterceptor
      const response = await axios.post(environment.ApiIP + environment.ApiSubirImgUs, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${this.jwtService.getToken()}`, // si usas token
        },
      })
      console.log(response.data)
      return response.data.ruta_img
    } catch (error) {
      console.error('Error al subir la imagen. ERROR -> img-us.service.ts -> subirImg()', error)
      throw error
    }
  }
  /**
   * Una vez subida la imagen, ejecuta esta función para registrar la ruta y el usuario
   * que va a estar relacionado a la foto de perfil en la base de datos
   * @param imgUsDto Ruta_img y id del usuario para relacionar la imagen
   * @returns registro tipo ImgUs
   */
  async registrarImg(imgUsDto: imgUsDto): Promise<ImgUs> {
    try {
      const response = await axios.post(environment.ApiIP + environment.ApiRegistrarImgUs, imgUsDto, {
        headers: {
          Authorization: `Bearer ${this.jwtService.getToken()}`, // si usas token
        },
      })
      return response.data
    } catch (error) {
      console.error(
        'Error al registrar la imagen. ERROR -> img-us.service.ts -> registrarImg()',
        error,
      )
      throw error
    }
  }

  /**
   * trae la información de la foto de perfil según el usuario proporcionado
   * @param id_usuario id del usuario que tiene la foto de perfil
   * @returns registro de la bd tipo ImgUs
   */
  async getRutaImgPorUs(id_usuario: number): Promise<ImgUs> {
    try {
      const response = await axios.get(
        environment.ApiIP + environment.ApiGetImgUsPorUs + id_usuario,
        {
          headers: {
            Authorization: `Bearer ${this.jwtService.getToken()}`, // si usas token
          },
        },
      )
      return response.data
    } catch (error) {
      console.error(
        'Error al obtener el registro en img_us. ERROR -> img-us.service.ts -> getEutaImgPorUs()',
        error,
      )
      throw error
    }
  }

  async upImgUs(id_img_us: number, ruta_img: string) {
    try {
      const response = await axios.patch(
        environment.ApiIP + environment.ApiUpImgUs + id_img_us,
        { ruta_img: ruta_img },
        {
          headers: {
            Authorization: `Bearer ${this.jwtService.getToken()}`, // si usas token
          },
        },
      )
      return response.data
    } catch (error) {
      console.error(
        `Error al obtener intentar actualizar un registro en img_us con id ${id_img_us}. ERROR -> img-us.service.ts -> upImg()`,
        error,
      )
      throw error
    }
  }
}
