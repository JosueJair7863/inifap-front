import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

// Importa el archivo CSS con Tailwind
import './index.css';

const app = createApp(App);

app.use(router);
app.mount('#app');
