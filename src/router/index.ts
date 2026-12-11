import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'inicio', component: HomeView, meta: { titulo: 'Feliz Natal' } },
    {
      path: '/jogo',
      name: 'jogo',
      component: () => import('../views/JogoView.vue'),
      meta: { titulo: 'Jogo da memória | Feliz Natal' },
    },
  ],
})

router.afterEach((to) => {
  document.title = (to.meta.titulo as string) ?? 'Feliz Natal'
})

export default router
