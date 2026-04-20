import { environment } from "../utils/environment";
import axios from "axios";
import { JwtService } from "./jwt.service";
export class RolesService {

    constructor(private readonly jwtService: JwtService){}
    async obtenerRoles() {
        try {
            const response = await axios.get(environment.ApiIP + environment.ApiGetRoles,
                { headers: { Authorization: `Bearer ${this.jwtService.getToken()}` } }
            )
            return response.data;
        } catch (error) {
            console.error(error);
            console.error('Ocurrió un error al intentar obtener los roles', error);
        }
    }
}
