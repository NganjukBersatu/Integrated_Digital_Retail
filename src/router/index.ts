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
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition // tombol back: kembali ke posisi semula
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0, left: 0, behavior: 'instant' }
  },
})

export default router