import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'beranda', component: () => import('../views/HomeView.vue') },
    { path: '/fitur', name: 'fitur', component: () => import('../views/FeaturesView.vue') },
    { path: '/solusi', name: 'solusi', component: () => import('../views/SolusiView.vue') },
    { path: '/solusi/:slug', name: 'solusi-detail', component: () => import('../views/SolusiDetailView.vue') },
    { path: '/harga', name: 'harga', component: () => import('../views/HargaView.vue') },
    { path: '/tentang', name: 'tentang', component: () => import('../views/TentangView.vue') },
    { path: '/faq', name: 'faq', component: () => import('../views/FaqView.vue') },
    { path: '/kontak', name: 'kontak', component: () => import('../views/KontakView.vue') },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router