import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/jogo',
      name: 'jogo',
      component: () => import('@/views/JogoView.vue'),
    },
    {
      path: '/filmes',
      name: 'filmes',
      component: () => import('@/views/FilmesView.vue'),
    },
  ],
})

export default router
