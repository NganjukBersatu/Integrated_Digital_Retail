import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'beranda', component: () => import('../views/HomeView.vue') },
    { path: '/fitur', name: 'fitur', component: () => import('../views/FeaturesView.vue') },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router