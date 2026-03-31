import AppLayout from '@/layouts/AppLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import { useAuthStore } from '@/stores/authStore'
import DashboardAdmin from '@/views/admin/DashboardAdmin.vue'
import LoginView from '@/views/auth/LoginView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'
import HomeView from '@/views/landing/HomeView.vue'
import RiwayatAntrian from '@/views/landing/RiwayatAntrian.vue'
import PageErrorView from '@/views/PageErrorView.vue'
import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/auth',
    component: AuthLayout,
    children: [
      { path: 'login', name: 'auth.login', component: LoginView },
      { path: 'register', name: 'auth.register', component: RegisterView },
    ],
  },
  {
    path: '/',
    component: AppLayout,
    children: [
      { path: 'home', name: 'app.home', component: HomeView },
    ],
  },
  {
    path: '/dashboard',
    component: AppLayout,
    children: [
      {
        path: '',
        name: 'admin.dashboard',
        component: DashboardAdmin,
        meta: { requiresAuth: true, role: 'ADMIN' },
      },
    ],
  },
  {
    path: '/riwayat',
    component: AppLayout,
    children: [
      {
        path: '',
        name: 'app.riwaya',
        component: RiwayatAntrian,
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: '/404',
    name: 'page.error',
    component: PageErrorView
  },
  { path: '/:pathMatch(.*)*', redirect: '/404' },

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  const requiresAuth = to.meta.requiresAuth as boolean | undefined
  const requiredRole = to.meta.role as string | undefined

  // ⛔ HANYA fetch kalau butuh auth
  if (requiresAuth && !authStore.initialized) {
    try {
      await authStore.fetchUser()
    } catch {
      // gagal fetch → dianggap tidak login
    }
  }

  const isAuthenticated = !!authStore.user
  const userRole = authStore.user?.role

  // 1️⃣ Belum login
  if (requiresAuth && !isAuthenticated) {
    return next({ name: 'auth.login' })
  }

  // 2️⃣ Role tidak sesuai
  if (requiredRole && userRole !== requiredRole) {
    return next({ name: 'page.error' })
  }

  next()
})

export default router
