import { createRouter, createWebHistory } from 'vue-router';
import ReactivosPrincipal from '../views/reactivos_principal.vue';

const routes = [
  { path: '/reactivos', component: ReactivosPrincipal }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
