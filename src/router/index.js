import { createRouter, createWebHistory } from 'vue-router'
import { isAdminAuthenticated } from '../utils/admin.js'

// Упрощенная загрузка компонентов с обработкой ошибок
const Home = () => import('../views/Home.vue').catch(err => {
  console.error('Failed to load Home component:', err)
  return import('../views/NotFound.vue')
})

const Rooms = () => import('../views/Rooms.vue').catch(err => {
  console.error('Failed to load Rooms component:', err)
  return import('../views/NotFound.vue')
})

const RoomDetail = () => import('../views/RoomDetail.vue').catch(err => {
  console.error('Failed to load RoomDetail component:', err)
  return import('../views/NotFound.vue')
})

const Booking = () => import('../views/Booking.vue').catch(err => {
  console.error('Failed to load Booking component:', err)
  return import('../views/NotFound.vue')
})

const About = () => import('../views/About.vue').catch(err => {
  console.error('Failed to load About component:', err)
  return import('../views/NotFound.vue')
})

const Contact = () => import('../views/Contact.vue').catch(err => {
  console.error('Failed to load Contact component:', err)
  return import('../views/NotFound.vue')
})

const NotFound = () => import('../views/NotFound.vue').catch(err => {
  console.error('Failed to load NotFound component:', err)
  return { template: '<div>Page not found</div>' }
})

const AdminLogin = () => import('../views/AdminLogin.vue').catch(err => {
  console.error('Failed to load AdminLogin component:', err)
  return { template: '<div>Admin login error</div>' }
})

const AdminDashboard = () => import('../views/AdminDashboard.vue').catch(err => {
  console.error('Failed to load AdminDashboard component:', err)
  return import('../views/NotFound.vue')
})

const Certificates = () => import('../views/Certificates.vue').catch(err => {
  console.error('Failed to load Certificates component:', err)
  return import('../views/NotFound.vue')
})

const CertificatePurchase = () => import('../views/CertificatePurchase.vue').catch(err => {
  console.error('Failed to load CertificatePurchase component:', err)
  return import('../views/NotFound.vue')
})

const CertificateSuccess = () => import('../views/CertificateSuccess.vue').catch(err => {
  console.error('Failed to load CertificateSuccess component:', err)
  return import('../views/NotFound.vue')
})

const AdminRoomPreview = () => import('../views/AdminRoomPreview.vue').catch(err => {
  console.error('Failed to load AdminRoomPreview component:', err)
  return import('../views/NotFound.vue')
})

const CheckoutSuccess = () => import('../views/CheckoutSuccess.vue').catch(err => {
  console.error('Failed to load CheckoutSuccess component:', err)
  return import('../views/NotFound.vue')
})

const CheckoutCancel = () => import('../views/CheckoutCancel.vue').catch(err => {
  console.error('Failed to load CheckoutCancel component:', err)
  return import('../views/NotFound.vue')
})

const TermsOfService = () => import('../views/TermsOfService.vue').catch(err => {
  console.error('Failed to load TermsOfService component:', err)
  return import('../views/NotFound.vue')
})

const PrivacyPolicy = () => import('../views/PrivacyPolicy.vue').catch(err => {
  console.error('Failed to load PrivacyPolicy component:', err)
  return import('../views/NotFound.vue')
})

const CookiePolicy = () => import('../views/CookiePolicy.vue').catch(err => {
  console.error('Failed to load CookiePolicy component:', err)
  return import('../views/NotFound.vue')
})

const UniqueOffer = () => import('../views/UniqueOffer.vue').catch(err => {
  console.error('Failed to load UniqueOffer component:', err)
  return import('../views/NotFound.vue')
})

const PrivacyTerms = () => import('../views/PrivacyTerms.vue').catch(err => {
  console.error('Failed to load PrivacyTerms component:', err)
  return import('../views/NotFound.vue')
})

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/rooms', name: 'Rooms', component: Rooms },
  { path: '/room/:id', name: 'RoomDetail', component: RoomDetail },
  { path: '/booking', name: 'Booking', component: Booking },
  { path: '/certificates', name: 'Certificates', component: Certificates },
  { path: '/certificate/:id', name: 'CertificatePurchase', component: CertificatePurchase },
  { path: '/certificate-success', name: 'CertificateSuccess', component: CertificateSuccess },
  { path: '/about', name: 'About', component: About },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/privacy-terms', name: 'PrivacyTerms', component: PrivacyTerms },
  { path: '/admin/login', name: 'AdminLogin', component: AdminLogin },
  { path: '/admin', name: 'AdminDashboard', component: AdminDashboard, meta: { requiresAuth: true } },
  { path: '/admin/dashboard', redirect: '/admin' }, // Редирект для совместимости
  { path: '/admin/room/:id', name: 'AdminRoomPreview', component: AdminRoomPreview, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
})

// Защита админ-маршрутов
router.beforeEach((to, from, next) => {
  console.log('Route navigation:', { from: from.path, to: to.path, requiresAuth: to.meta.requiresAuth })
  
  try {
    if (to.meta.requiresAuth) {
      const isAuthenticated = isAdminAuthenticated()
      console.log('Checking admin auth:', { isAuthenticated })
      
      if (!isAuthenticated) {
        console.log('Admin auth required, redirecting to login')
        next('/admin/login')
        return
      }
    }
    console.log('Navigation allowed, proceeding...')
    next()
  } catch (error) {
    console.error('Router navigation error:', error)
    next('/')
  }
})

// Глобальная обработка ошибок роутера
router.onError((error) => {
  console.error('Router error:', error)
  // Перенаправляем на главную страницу при ошибке
  router.push('/')
})

export default router
