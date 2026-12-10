import { createRouter, createWebHistory } from 'vue-router'
import { useAuth } from '@/composables/useAuth.js'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue'), meta: { title: 'Home' } },
  { path: '/medicines', name: 'a-z', component: () => import('@/views/AtoZView.vue'), meta: { title: 'Medicines A to Z' } },
  { path: '/categories', name: 'categories', component: () => import('@/views/CategoriesView.vue'), meta: { title: 'Browse by category' } },
  { path: '/categories/:id', name: 'category', component: () => import('@/views/CategoryView.vue'), props: true },
  { path: '/medicines/:id', name: 'monograph', component: () => import('@/views/MonographView.vue'), props: true },
  { path: '/search', name: 'search', component: () => import('@/views/SearchView.vue'), meta: { title: 'Search' } },
  { path: '/about', name: 'about', component: () => import('@/views/AboutView.vue'), meta: { title: 'About' } },
  { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue'), meta: { title: 'Sign in' } },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('@/views/admin/AdminDashboardView.vue'),
    meta: { title: 'Content management', requiresAuth: true }
  },
  {
    path: '/admin/medicines/:id',
    name: 'admin-edit',
    component: () => import('@/views/admin/AdminEditView.vue'),
    props: true,
    meta: { title: 'Edit monograph', requiresAuth: true }
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/views/NotFoundView.vue'), meta: { title: 'Page not found' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) return { el: to.hash, top: 16, behavior: 'smooth' }
    return { top: 0 }
  }
})

router.beforeEach((to) => {
  const { isAuthenticated } = useAuth()
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
})

router.afterEach((to) => {
  const base = 'Paediatric Endocrine Formulary'
  document.title = to.meta.title ? `${to.meta.title} – ${base}` : base
})

export default router
