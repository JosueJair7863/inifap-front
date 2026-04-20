<template>
  <AlertaExito
  :mostrar="mostrarAlertaImportSql"
  mensaje="Respaldo importado exitosamente"
  @ocultar="mostrarAlertaImportSql = false"
/>
  <div class="w-full h-full bg-white">
    <h1 class="text-4xl font-bold text-green-600 mb-10">Configuración de Perfil</h1>
    <section class="flex flex-col sm:flex-row sm:space-x-10">
      <!-- Perfil -->
      <div class="flex flex-col items-center text-center w-full sm:w-1/6 mb-10 sm:mb-0">
        <img :src="fotoPreview" alt="Foto de perfil"
          class="rounded-full w-36 h-36 object-cover border-4 border-green-600 shadow-md" />
        <input ref="fileInput" type="file" accept="image/*" class="hidden" @change="handleFileChange" />
        <button type="button"
          class="mt-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium flex items-center justify-center w-full sm:w-auto"
          @click="seleccionarFoto">
          <i class="fas fa-camera mr-2"></i> Cambiar foto
        </button>
        <!--Descargar respaldo-->
        <button type="button"
          class="mt-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium flex items-center justify-center w-full sm:w-auto"
          @click="descargarRespaldo">
          <i class="fas fa-download mr-2"></i>Exportar sql
        </button>
        <input ref="fileSQL" type="file" @change="handleFileSQL" accept=".sql" class="hidden" name="archivo" />
        <!--Importar respaldo-->
        <button type="button"
          class="mt-4 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm font-medium flex items-center justify-center w-full sm:w-auto"
          @click="seleccionarSQL">
          <i class="fas fa-upload mr-2"></i>Importar SQL
        </button>
        <div class="mt-8 w-full" v-if="usuarioIniciado">
          <p class="text-gray-700 text-lg font-semibold">{{ usuarioIniciado.usuario_id.nombres }}</p>
          <p class="text-gray-500 text-sm">@{{ usuarioIniciado.usuario_id.username }}</p>
          <p class="text-green-600 font-medium" v-html="rolesHtml"></p>
        </div>
      </div>


      <!-- Formulario -->
      <form class="sm:w-2/3 space-y-8" @submit.prevent="mostrarModalConfirmacion = true">
        <fieldset class="space-y-6">
          <legend class="text-lg font-semibold text-gray-800">Cambiar contraseña</legend>
          <div>
            <label class="block text-gray-700 font-semibold mb-2">Contraseña actual</label>
            <input v-model="form.actual" type="password"
              class="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="********" required />
            <p v-if="errorContrasenaActual" class="text-sm text-red-600">
              La contraseña actual no es correcta.
            </p>
          </div>
          <div>
            <label class="block text-gray-700 font-semibold mb-2">Nueva contraseña</label>
            <input v-model="form.nueva" type="password"
              class="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="********" minlength="8" required />
            <p class="text-sm text-gray-500 mt-1">Debe tener al menos 8 caracteres.</p>
          </div>
          <div>
            <label class="block text-gray-700 font-semibold mb-2">Confirmar nueva contraseña</label>
            <input v-model="form.confirmar" type="password"
              class="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="********" minlength="8" required />
            <p v-if="!contrasenasCoinciden" class="text-sm text-red-600">
              Las contraseñas no coinciden.
            </p>
          </div>
        </fieldset>
        <div class="flex justify-end space-x-4 pt-4">
          <button type="reset"
            class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 font-semibold hover:bg-gray-100">
            Cancelar
          </button>
          <button type="submit" class="px-6 py-2  bg-green-600 text-white rounded-md hover:bg-green-700">
            Guardar cambios
          </button>
        </div>
      </form>
    </section>
    <!-- Modal de confirmación -->
    <div v-if="mostrarModalConfirmacion"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl p-6 w-full max-w-md text-center">
        <h2 class="text-xl font-semibold text-gray-800 mb-4">¿Confirmar cambios?</h2>
        <p class="text-gray-600 mb-6">¿Estás seguro de que deseas guardar estos cambios?</p>
        <div class="flex justify-center gap-4">
          <button @click="mostrarModalConfirmacion = false"
            class="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400">
            Cancelar
          </button>
          <button @click="confirmarCambios" class="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
            Confirmar
          </button>
        </div>
      </div>
    </div>

    <!-- Modal de Carga para Exportación SQL -->
    <div v-if="cargando" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl p-8 w-full max-w-md text-center">
        <!-- Spinner con Tailwind -->
        <div class="h-16 w-16 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-6">
        </div>
        <h2 class="text-xl font-semibold text-gray-800 mb-2">Procesando...</h2>
        <p class="text-gray-600">
          Por favor, espere mientras se procesa la información
          Este proceso puede tardar varios minutos
        </p>
      </div>
    </div>

  </div>
</template>

<script setup lang="ts">
import AlertaExito from '../components/AlertaExito.vue'
import { onMounted, ref } from 'vue'
import { computed } from 'vue'
import userImg from '@/assets/user.jpg'
import { Usuario_has_roles } from '../utils/types/types'
import { JwtService } from '../services/jwt.service';
import { UsuariosService } from '../services/usuarios.service';
import { ImgUsService } from '../services/img-us.service';
import { environment } from '../utils/environment';

const jwtService = new JwtService();
const usuariosService = new UsuariosService(jwtService);
const imgUsService = new ImgUsService(jwtService);
const contrasenasCoinciden = computed(() => {
  return form.value.nueva === form.value.confirmar || form.value.confirmar === ''
})

const fileInput = ref(null)
const mostrarAlertaImportSql = ref(false)
const fileSQL = ref<HTMLInputElement | null>(null);
const fotoPreview = ref(userImg)
const errorContrasenaActual = ref(false)
const mostrarModalConfirmacion = ref(false)
const usuarioIniciado = ref<Usuario_has_roles>()
const cargando = ref(false);
const rolesHtml = computed(() => {
  if (!usuarioIniciado.value) return ''
  return usuarioIniciado.value.rol_id
    .map((rol) => `${rol.nombre_rol ?? ''}<br>`)
    .join('')
})


onMounted(async () => {
  const id_usuario: number = await jwtService.getSub();
  usuarioIniciado.value = await usuariosService.getUsuarioConRoles(id_usuario);

  const img_us = await imgUsService.getRutaImgPorUs(id_usuario);

  if (img_us) {
    fotoPreview.value = `${environment.ApiUP}/img-us/${img_us.ruta_img}`
  } else {
    fotoPreview.value = userImg;
  }

  console.log(usuarioIniciado.value);
});
//modal de confirmacion
async function confirmarCambios() {
  mostrarModalConfirmacion.value = false

  if (form.value.nueva !== form.value.confirmar) {
    alert('Las contraseñas no coinciden.')
    return
  } else {
    if (await usuariosService.compararContrasena(form.value.actual, usuarioIniciado.value.usuario_id.id_usuario)) {
      await usuariosService.cambiarContrasena(usuarioIniciado.value.usuario_id.id_usuario, String(form.value.nueva));
    } else {
      alert('La contraseña anterior ingresada no coincide, intente de nuevo')
    }
  }


  console.log('Guardar cambios', form.value)
}

const form = ref({
  actual: '',
  nueva: '',
  confirmar: ''
})

function seleccionarFoto() {
  fileInput.value.click()
}

async function handleFileChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0];
  if (file && file.type.startsWith('image/')) {
    const reader = new FileReader();

    reader.onload = async (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') {
        fotoPreview.value = result;
        const ruta = await imgUsService.subirImg(file);
        // Subir imagen al backend
        if (fotoPreview.value === userImg) {

          if (ruta) {
            console.log('Ruta devuelta por el backend:', ruta);
            await imgUsService.registrarImg({ ruta_img: ruta, usuario_id: usuarioIniciado.value.usuario_id.id_usuario })
          }
        } else {

          if (ruta) {
            console.log('Ruta devuelta por el backend:', ruta);
            const imgUs = await imgUsService.getRutaImgPorUs(Number(jwtService.getSub()));
            await imgUsService.upImgUs(imgUs.id_img_us, ruta)
          }
        }

      } else {
        console.warn('La imagen no pudo ser cargada como string.');
        fotoPreview.value = userImg; // fallback en caso de error
      }
    };

    reader.readAsDataURL(file);
  }

}

/**
 * SECCIÓN DE RESPALDO
 *
 * Importación y exportación de SQL
 */
const descargarRespaldo = async () => {
  cargando.value = true; // Activar modal de carga

  try {
    const response = await fetch(`${environment.ApiIP}backup/exportar-sql`, {
      credentials: 'include'
    });

    if (!response.ok) throw new Error('Error al exportar respaldo');

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `respaldo-${new Date().toISOString().slice(0, 10)}.sql`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } catch (error) {
    alert('Ocurrió un error al descargar el respaldo.');
    console.error(error);
  } finally {
    cargando.value = false; // Desactivar modal de carga
  }
};

function seleccionarSQL() {
  fileSQL.value?.click();
}


const handleFileSQL = async (event: Event) => {
  cargando.value = true

  const files = (event.target as HTMLInputElement).files
  if (!files?.length) {
    cargando.value = false
    return
  }

  const file = files[0]
  const formData = new FormData()
  formData.append('archivo', file)

  try {
    const resp = await fetch(`${environment.ApiIP}backup/importar-sql`, {
      method: 'POST',
      credentials: 'include',
      body: formData,
    })
    if (!resp.ok) {
      const text = await resp.text()
      throw new Error(text || 'Error desconocido')
    }
    // acá todo salió bien:
    mostrarAlertaImportSql.value = true
  } catch (err) {
    console.error('Error importando SQL:', err)
    alert('Falló la importación del respaldo')
  } finally {
    cargando.value = false
  }
}

</script>

<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css');
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');

body {
  font-family: 'Inter', sans-serif;
}

/* Animación para el spinner */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>
