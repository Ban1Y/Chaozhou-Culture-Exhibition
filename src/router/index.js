import { createRouter, createWebHistory } from 'vue-router'
import { site } from '@/data/site'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/home/index.vue'),
    meta: { title: '首页', hero: true }
  },
  {
    path: '/folk-activities',
    name: 'folk-activities',
    component: () => import('@/views/folk-activities/index.vue'),
    meta: { title: '民俗活动', hero: true }
  },
  {
    path: '/heritage',
    name: 'heritage',
    alias: ['/Intangible-cultural-heritage-techniques', '/intangible-heritage'],
    component: () => import('@/views/heritage/index.vue'),
    meta: { title: '非遗技艺', hero: true }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/about/index.vue'),
    meta: { title: '关于我们', hero: true }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/not-found/index.vue'),
    meta: { title: '页面未找到', hero: false }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      return { el: to.hash, top: 88, behavior: 'smooth' }
    }
    return { top: 0 }
  }
})

router.afterEach((to) => {
  const page = to.meta?.title
  document.title = page ? `${page} · ${site.name}` : `${site.name} · 潮汕文化展示`
})

export default router
