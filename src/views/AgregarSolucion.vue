<template>
  <div class="w-full h-full bg-white p-8">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Agregar Solución</h1>
    <form @submit.prevent="handleSubmit">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">

        <!-- Campo nombre_solucion -->
        <div>
          <label for="nombre" class="block text-lg font-medium text-gray-700">Nombre</label>
          <input v-model="form.nombre_solucion" type="text" id="nombre" placeholder="Nombre de la solución"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.nombre_solucion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <!-- Campo lote -->
        <div>
          <label for="lote" class="block text-lg font-medium text-gray-700">Lote</label>
          <input v-model="form.lote" type="text" id="lote" placeholder="Lote correspondiente"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.lote" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>


        <!-- Campo concentracion -->
        <div>
          <label for="concentracion" class="block text-lg font-medium text-gray-700">Concentración</label>
          <input v-model="form.concentracion" type="text" id="concentracion" placeholder="Concentración"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.concentracion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <!-- Campo cantidad_preparada -->
        <div>
          <label for="cantidad_preparada" class="block text-lg font-medium text-gray-700">Cantidad preparada</label>
          <input v-model.number="form.cantidad_preparada" type="number" id="cantidad_preparada" placeholder="Volumen"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.cantidad_preparada" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <!-- Campo unidad -->
        <div>
          <label for="unidad" class="block text-lg font-medium text-gray-700">Unidad</label>
          <input v-model="form.unidad" type="text" id="unidad" placeholder="Unidad"
            class="'mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.unidad" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <!-- Campo ph -->
        <div>
          <label for="ph" class="block text-lg font-medium text-gray-700">pH</label>
          <input v-model.number="form.ph" type="number" step="0.01" id="ph" placeholder="pH"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.ph" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <!-- Campo fecha -->
        <div>
          <label for="fecha" class="block text-lg font-medium text-gray-700">Fecha de preparación</label>
          <input v-model="form.fecha_preparacion" type="date" id="fecha"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.fecha_preparacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <!-- Campo ubicacion -->
        <div>
          <label for="ubicacion" class="block text-lg font-medium text-gray-700">Ubicación</label>
          <input v-model="form.ubicacion" type="text" id="ubicacion" placeholder="Ubicación"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.ubicacion" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <!-- Campo observaciones (opcional) -->
        <div>
          <label for="observaciones" class="block text-lg font-medium text-gray-700">Observaciones</label>
          <input v-model="form.observaciones" type="text" id="observaciones" placeholder="Observaciones"
            class="mt-2 block w-full rounded-md border shadow-sm focus:ring focus:ring-opacity-50" />
          <span v-if="errores.observaciones" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <!-- Campo responsable_id -->
        <div>
          <label for="responsable_id" class="block text-lg font-medium text-gray-700">Responsable</label>
          <select v-model.number="form.responsable_id" id="responsable_id"
            class="mt-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring focus:ring-green-500 focus:ring-opacity-50">
            <option>Selecciona un usuario responsable</option>
            <option v-for="usuario in usuarios" :key="usuario.usuario_id.id_usuario"
              :value="usuario.usuario_id.id_usuario">{{
                usuario.usuario_id.username + ' ' + usuario.usuario_id.nombres + ' ' + usuario.usuario_id.apellidos }}
            </option>
          </select>
          <span v-if="errores.responsable_id" class="text-red-500 text-sm">Este campo es obligatorio.</span>
        </div>

        <!-- Botón añadir reactivos -->
        <div>
          <button type="button"
            class="px-2 py-1 bg-green-100 text-green-700 border border-green-600 rounded hover:bg-green-200"
            @click="redirectToAddReactivo">
            Añadir reactivos
          </button>
          <span v-if="errorReactivos" class="text-red-500 text-sm block mt-1">Debes asignar al menos un reactivo con
            cantidad válida.</span>
        </div>
      </div>

      <!-- Botones -->
      <div class="flex justify-end space-x-4">
        <button type="button" @click="goBack"
          class="px-8 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Cancelar</button>
        <button type="submit"
          class="px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Guardar</button>
      </div>
    </form>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router';
import { LogsDto, SolucionesDto } from '../utils/types/dtos';
import { JwtService } from '../services/jwt.service';
import { SolucionesService } from '../services/soluciones.service';
import { UsuariosService } from '../services/usuarios.service';
import { Salidas_reactivo, Usuario_has_roles, Usuarios } from '../utils/types/types';
import { LogsService } from '../services/logs.service';

const jwtService = new JwtService()
const usuariosService = new UsuariosService(jwtService)
const solucionesServices = new SolucionesService(jwtService)
const logsService = new LogsService(jwtService)

const usuarios = ref<Usuario_has_roles[]>([])
const usuarioIniciado = ref<Usuarios>()

const router = useRouter();
const errorReactivos = ref(false);
const errores = ref<Record<string, boolean>>({});

const form = ref<SolucionesDto>({
  nombre_solucion: '',
  concentracion: '',
  cantidad_preparada: 0,
  unidad: '',
  ph: 0,
  fecha_preparacion: undefined,
  ubicacion: '',
  observaciones: '',
  responsable_id: 0,
  lote: '',
  reactivos: [],
  cantidades_utilizadas: []
});

// Restaurar datos si el usuario regresó desde AsignarReactivos
onMounted(async () => {
  const id_usuario = Number(jwtService.getSub());
  usuarios.value = await usuariosService.getUsuariosConRoles();
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario)
  const formGuardado = localStorage.getItem('solucionEnCurso');
  if (formGuardado) {
    Object.assign(form.value, JSON.parse(formGuardado));
  }
});

function goBack() {
  // Cancelar registro: limpia el formulario guardado
  localStorage.removeItem('solucionEnCurso');
  router.push({ name: 'soluciones' });
}

function redirectToAddReactivo() {
  // Guarda temporal del formulario solo si va a asignar reactivos
  localStorage.setItem('solucionEnCurso', JSON.stringify(form.value));
  router.push({ name: 'AsignarReactivos' });
}

async function handleSubmit() {
  const reactivos = JSON.parse(localStorage.getItem('reactivosAsignados') || '[]') as {
    reactivo_id: number;
    cantidad_utilizada: number;
  }[];

  errores.value = {
    nombre_solucion: !form.value.nombre_solucion.trim(),
    concentracion: !form.value.concentracion.trim(),
    cantidad_preparada: !form.value.cantidad_preparada,
    unidad: !form.value.unidad.trim(),
    ph: !form.value.ph,
    fecha_preparacion: !form.value.fecha_preparacion,
    ubicacion: !form.value.ubicacion.trim(),
    observaciones: !form.value.observaciones?.trim(),
    responsable_id: !form.value.responsable_id,
    lote: !form.value.lote,
  };

  errorReactivos.value = !Array.isArray(reactivos) || reactivos.length === 0;

  const hayErrores = Object.values(errores.value).some(Boolean) || errorReactivos.value;
  if (hayErrores) return;

  // Guardado exitoso: limpiar temporal y seguir
  try {

    console.log('Solución registrada:', form.value);
    console.log('Reactivos asignados:', reactivos);

    const dto: SolucionesDto = {
      nombre_solucion: form.value.nombre_solucion.trim(),
      lote: form.value.lote.trim(),
      concentracion: form.value.concentracion.trim(),
      cantidad_preparada: form.value.cantidad_preparada,
      unidad: form.value.unidad.trim(),
      ph: form.value.ph,
      fecha_preparacion: new Date(form.value.fecha_preparacion),
      ubicacion: form.value.ubicacion.trim(),
      observaciones: form.value.observaciones?.trim() || null,
      responsable_id: form.value.responsable_id,
      reactivos: reactivos.map(r => r.reactivo_id),
      cantidades_utilizadas: reactivos.map(r => r.cantidad_utilizada)
    };

    const solucion: Salidas_reactivo[] = await solucionesServices.crearSolucion(dto);
    console.log(solucion);
    if (solucion) {
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'AGREGAR SOLUCIÓN',
        modulo: 'Soluciones',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        agregó la solución ${solucion[0].solucion_id.nombre_solucion}`
      }
      await logsService.crearLog(log);
    }
    localStorage.setItem('operacionExitosa', 'true');
    localStorage.removeItem('solucionEnCurso');
    localStorage.removeItem('reactivosAsignados');
    router.push('/soluciones');
  } catch (error) {
    console.error(error)
  }

}
</script>