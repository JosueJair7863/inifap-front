import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

import LayoutDefault from '../layouts/LayoutDefault.vue'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'

// Usuarios
import Usuarios from '../views/Usuarios.vue'
import AgregarUsuario from '../views/AgregarUsuario.vue'
import EditarUsuario from '../views/EditarUsuario.vue'

// Plantas
import Plantas from '../views/Plantas.vue'
import AgregarPlanta from '../views/AgregarPlanta.vue'
import EditarPlanta from '../views/EditarPlanta.vue'
import PlantaPDF from '../views/PlantaPDF.vue'
import PlantaEtiquetaQR from '../views/PlantaEtiquetaQR.vue'

// Logs
import Logs from '../views/Logs.vue'

// Reactivos
import Reactivos from '../views/reactivos_principal.vue'
import Agregarreactivo from '../views/agregar_reactivo.vue'
import EditarReactivo from '../views/EditarReactivo.vue'

// Protocolos
import Protocolos from '../views/protocolos_principal.vue'
import Agregarprotocolo from '../views/AgregarProtocolo.vue'

// Soluciones
import Soluciones from '../views/soluciones_principal.vue'
import AgregarSoluciones from '../views/AgregarSolucion.vue'
import EditarSoluciones from '../views/EditarSolucion.vue'
import AsignarReactivos from '../views/AsignarReactivosVista.vue'

// Mantenimientos
import Mantenimientos from '../views/MantenimientoLista.vue'
import AgregarMantenimiento from '../views/AgregarMantenimiento.vue'

//Configuracion del perfil
import ConfiguracionPerfil from '../views/ConfiguracionPerfil.vue'

// Criopreservacion
import Criopreservacion from '../views/criopreservacion.vue'
import AgregarCriopreservacion from '../views/AgregarCriopreservacion.vue'
import EditarCriopreservacion from '../views/EditarCriopreservacion.vue'

// Crecimiento Minimo
import Crecimientomin from '../views/CrecimientoMin.vue'
import AgregarCrecimientoMin from '../views/AgregarCrecimientoMin.vue'
import EditarCrecimientoMin from '../views/EditarCrecimientoMin.vue'

// Corto Plazo
import CortoPlazo from '../views/CortoPlazo.vue'
import AgregarCortoPlazo from '../views/AgregarCortoPlazo.vue'
import EditarCortoPlazo from '../views/EditarCortoPlazo.vue'

//Planograma
import Planograma from '../views/Planograma.vue'
import RegistrarCelda from '../views/RegistrarCelda.vue'
import { JwtService } from '../services/jwt.service'
import { Roles_validos } from '../utils/types/enums'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
  },
  {
    path: '/',
    component: LayoutDefault,
    children: [
      { path: '', redirect: { name: 'Home' } },
      { path: 'home', name: 'Home', component: HomeView },

      // Usuarios
      {
        path: 'usuarios',
        name: 'Usuarios',
        component: Usuarios,
        meta: {
          requiresAuth: true,
          roles: [Roles_validos.admin, Roles_validos.curador],
        },
      },
      {
        path: 'agregar-usuario',
        name: 'AgregarUsuario',
        component: AgregarUsuario,
        meta: {
          requiresAuth: true,
          roles: [Roles_validos.admin, Roles_validos.curador],
        },
      },
      {
        path: 'editar-usuario/:id',
        name: 'EditarUsuario',
        component: EditarUsuario,
        meta: {
          requiresAuth: true,
          roles: [Roles_validos.admin, Roles_validos.curador],
        },
      },

      // Plantas
      { path: 'plantas', name: 'Plantas', component: Plantas },
      { path: 'agregar-planta', name: 'AgregarPlanta', component: AgregarPlanta },
      { path: 'editar-planta/:id_dato', name: 'EditarPlanta', component: EditarPlanta },
      { path: 'planta-pdf/:id', name: 'PlantaPDF', component: PlantaPDF },
      { path: 'planta-etiqueta-qr/:id', name: 'PlantaEtiquetaQR', component: PlantaEtiquetaQR },

      // Reactivos
      { path: 'reactivos', name: 'reactivos', component: Reactivos },
      { path: 'agregar-reactivo', name: 'agregarreactivo', component: Agregarreactivo },
      { path: 'editar-reactivo/:id_reactivo', name: 'EditarReactivo', component: EditarReactivo },

      // Protocolos
      { path: 'protocolos', name: 'protocolos', component: Protocolos },
      { path: 'agregar-protocolo', name: 'agregarprotocolo', component: Agregarprotocolo },

      // Soluciones
      { path: 'soluciones', name: 'soluciones', component: Soluciones },
      { path: 'agregar-soluciones', name: 'agregarsoluciones', component: AgregarSoluciones },
      { path: 'editar-soluciones/:id_solucion', name: 'EditarSoluciones', component: EditarSoluciones },
      { path: 'asignar-reactivos', name: 'AsignarReactivos', component: AsignarReactivos },
      { path: 'asignar-reactivos/:id_solucion', name: 'AsignarReactivos', component: AsignarReactivos },

      // Mantenimientos
      { path: 'mantenimientos', name: 'Mantenimientos', component: Mantenimientos },
      {
        path: 'agregar-mantenimiento',
        name: 'AgregarMantenimiento',
        component: AgregarMantenimiento,
      },

      //Criopreservacion
      { path: 'criopreservacion', name: 'criopreservacion', component: Criopreservacion },
      {
        path: 'agregar-criopreservacion',
        name: 'AgregarCriopreservacion',
        component: AgregarCriopreservacion,
      },
      {
        path: 'editar-criopreservacion/:id_criop',
        name: 'EditarCriopreservacion',
        component: EditarCriopreservacion,
      },

      // Crecimiento Minimo
      { path: 'crecimientomin', name: 'crecimientomin', component: Crecimientomin },
      {
        path: 'agregar-crecimientomin',
        name: 'AgregarCrecimientoMin',
        component: AgregarCrecimientoMin,
      },
      {
        path: 'editar-crecimientomin/:id_cr_min',
        name: 'EditarCrecimientoMin',
        component: EditarCrecimientoMin,
      },

      // Corto Plazo
      { path: 'corto-plazo', name: 'CortoPlazo', component: CortoPlazo },
      { path: 'agregar-cortoplazo', name: 'AgregarCortoPlazo', component: AgregarCortoPlazo },
      {
        path: 'editar-cortoplazo/:id_cr_plazo',
        name: 'EditarCortoPlazo',
        component: EditarCortoPlazo,
      },

      // Planograma
      { path: 'planograma', name: 'plano', component: Planograma },
      { path: 'registrar-celda', name: 'RegistrarCelda', component: RegistrarCelda },

      // Logs
      {
        path: 'logs',
        name: 'Logs',
        component: Logs,
      },

      //Configuracion del perfil
      { path: 'configuracion', name: 'ConfiguracionPerfil', component: ConfiguracionPerfil },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('tok')
  const jwtService = new JwtService()

  // 1) Login abierto si no tienes token; si lo tienes, redirige a Home
  if (to.name === 'Login') {
    if (token) return next({ name: 'Home' })
    return next()
  }

  // 2) Resto de rutas requieren token
  if (!token) {
    return next({ name: 'Login' })
  }

  // 3) Verifico expiración real
  const fechaExp = jwtService.getFechaExpiracion()
  if (fechaExp && new Date() >= fechaExp) {
    localStorage.clear()
    return next({ name: 'Login' })
  }

  // 4) Valido roles si la ruta lo pide
  const rolesPermitidos = to.meta.roles as string[] | undefined
  if (rolesPermitidos) {
    const rol = jwtService.getRol() ?? ''
    if (!rolesPermitidos.includes(rol)) {
      return next({ name: 'Home' })
    }
  }

  // 5) Todo OK
  return next()
})

export default router
