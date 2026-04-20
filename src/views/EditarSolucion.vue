<template>
  <div class="w-full h-full bg-white p-8">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Editar Solución</h1>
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
            <option v-for="usuario in usuarios" :key="usuario.usuario_id.id_usuario" :value="form.responsable_id">{{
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
        <!-- Botones -->
        <div class="flex justify-end space-x-4">
          <button type="button" @click="goBack"
            class="px-8 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Cancelar</button>
          <button type="submit"
            class="px-8 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500">Guardar</button>
        </div>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { Soluciones_con_reactivos, Usuario_has_roles, Usuarios } from '../utils/types/types';
import { LogsDto, SolucionesDto } from '../utils/types/dtos';
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router';
import { JwtService } from '../services/jwt.service';
import { UsuariosService } from '../services/usuarios.service';
import { SolucionesService } from '../services/soluciones.service';
import { LogsService } from '../services/logs.service';

const jwtService = new JwtService()
const logsService = new LogsService(jwtService);
const usuariosService = new UsuariosService(jwtService);
const solucionesService = new SolucionesService(jwtService);

const router = useRouter();
const route = useRoute()
const errores = ref<Record<string, boolean>>({});
const id_solucion = ref();
const solucion = ref<Soluciones_con_reactivos>();
const usuarios = ref<Usuario_has_roles[]>([]);
const usuarioIniciado = ref<Usuarios>()

const errorReactivos = ref(false);

function goBack() {
  router.back();
}
const form = reactive<SolucionesDto>({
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
})

/**
 * Esta función sirve para convertir los registros de fechas
 * en un formato compatible con los inputs de los formularios a editar.
 * @param d fecha la cual se debe cambiar el formato
 */
function formatForDateInput(d: string | Date): string {
  const date = new Date(d);
  return date.toISOString().split('T')[0];
}

onMounted(async () => {
  const id_usuario = Number(jwtService.getSub());
  usuarioIniciado.value = await usuariosService.getUsuarioPorID(id_usuario)
  usuarios.value = await usuariosService.getUsuariosConRoles();
  const rawId = route.params.id_solucion;
  const idStr = Array.isArray(rawId) ? rawId.join('') : rawId;
  id_solucion.value = Number(idStr);
  solucion.value = await solucionesService.getSolucionConReactivos(id_solucion.value);

  console.log(solucion.value)
  Object.assign(form, {
    nombre_solucion: solucion.value.solucion_id.nombre_solucion,
    concentracion: solucion.value.solucion_id.concentracion,
    cantidad_preparada: solucion.value.solucion_id.cantidad_preparada,
    unidad: solucion.value.solucion_id.unidad,
    ph: solucion.value.solucion_id.ph,
    fecha_preparacion: formatForDateInput(solucion.value.solucion_id.fecha_preparacion),
    ubicacion: solucion.value.solucion_id.ubicacion,
    observaciones: solucion.value.solucion_id.observaciones,
    responsable_id: solucion.value.solucion_id.responsable_id.id_usuario,
    lote: solucion.value.solucion_id.lote,
    reactivos: solucion.value.reactivo_id,
    cantidades_utilizadas: solucion.value.cantidades_utilizadas
  })
})
function redirectToAddReactivo() {
  // Guarda temporal del formulario solo si va a asignar reactivos
  localStorage.setItem('solucionEnCurso', JSON.stringify(form));
  router.push({ name: 'AsignarReactivos', params: id_solucion.value });
}

async function handleSubmit() {
  const reactivos = JSON.parse(localStorage.getItem('reactivosAsignados') || '[]') as {
    reactivo_id: number;
    cantidad_utilizada: number;
  }[];

  errores.value = {
    nombre_solucion: !form.nombre_solucion.trim(),
    concentracion: !form.concentracion.trim(),
    cantidad_preparada: !form.cantidad_preparada,
    unidad: !form.unidad.trim(),
    ph: !form.ph,
    fecha_preparacion: !form.fecha_preparacion,
    ubicacion: !form.ubicacion.trim(),
    observaciones: !form.observaciones?.trim(),
    responsable_id: !form.responsable_id,
    lote: !form.lote,
  };

  errorReactivos.value = !Array.isArray(reactivos) || reactivos.length === 0;

  const hayErrores = Object.values(errores.value).some(Boolean) || errorReactivos.value;
  if (hayErrores) return;
  try {
    const dto: SolucionesDto = {
      nombre_solucion: form.nombre_solucion,
      concentracion: form.concentracion,
      cantidad_preparada: Number(form.cantidad_preparada),
      unidad: form.unidad,
      ph: Number(form.ph),
      fecha_preparacion: new Date(form.fecha_preparacion),
      ubicacion: form.ubicacion,
      observaciones: form.observaciones,
      lote: form.lote,
      responsable_id: form.responsable_id,
      reactivos: reactivos.map((r) => r.reactivo_id),
      cantidades_utilizadas: reactivos.map((r) => r.cantidad_utilizada),
    };
    const response = await solucionesService.upSolucion(id_solucion.value, dto)
    if (response) {
      const log: LogsDto = {
        usuario: usuarioIniciado.value.username + ' ' +
          usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos,
        accion: 'ACTUALIZAR SOLUCIÓN',
        modulo: 'Soluciones',
        descripcion: `El usuario ${usuarioIniciado.value.nombres + ' ' +
          usuarioIniciado.value.apellidos} con código ${usuarioIniciado.value.username},
        actualizó la solución ${form.nombre_solucion}.`
      }
      await logsService.crearLog(log);
      console.log('Solucion actualizada:', form);
      localStorage.setItem('operacionExitosa', 'true');
      router.push({ name: 'soluciones' });
    }
  } catch (error) {
    console.error(error);
    localStorage.setItem('operacionFallida', 'true');
    router.push({ name: 'soluciones' });
  }
}
</script>
