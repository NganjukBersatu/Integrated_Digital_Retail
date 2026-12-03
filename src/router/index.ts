import { createRouter, createWebHistory } from 'vue-router'
import { isFeatureSlug } from '@/data/featureDetails'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'beranda', component: () => import('../views/HomeView.vue') },
    { path: '/fitur', name: 'fitur', component: () => import('../views/FeaturesView.vue') },
    {
      path: '/fitur/:slug',
      name: 'fitur-detail',
      component: () => import('../views/FeatureDetailView.vue'),
      // slug tidak dikenal -> balik ke halaman Fitur
      beforeEnter: (to) => isFeatureSlug(String(to.params.slug)) || '/fitur',
    },
    { path: '/solusi', name: 'solusi', component: () => import('../views/SolusiView.vue') },
    { path: '/solusi/:slug', name: 'solusi-detail', component: () => import('../views/SolusiDetailView.vue') },
    { path: '/harga', name: 'harga', component: () => import('../views/HargaView.vue') },
    { path: '/tentang', name: 'tentang', component: () => import('../views/TentangView.vue') },
    { path: '/faq', name: 'faq', component: () => import('../views/FaqView.vue') },
    { path: '/kontak', name: 'kontak', component: () => import('../views/KontakView.vue') },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition // tombol back: kembali ke posisi semula
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, left: 0, behavior: 'instant' }
  },
})

export default router