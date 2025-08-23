import { createRouter, createWebHistory } from 'vue-router'
import { isAdminAuthenticated } from '../utils/admin.js'

const Home = () => import('../views/Home.vue')
const Rooms = () => import('../views/Rooms.vue')
const RoomDetail = () => import('../views/RoomDetail.vue')
const Booking = () => import('../views/Booking.vue')
const About = () => import('../views/About.vue')
const Contact = () => import('../views/Contact.vue')
const NotFound = () => import('../views/NotFound.vue')
const AdminLogin = () => import('../views/AdminLogin.vue')
const AdminDashboard = () => import('../views/AdminDashboard.vue')
const Certificates = () => import('../views/Certificates.vue')
const CertificatePurchase = () => import('../views/CertificatePurchase.vue')
const CertificateSuccess = () => import('../views/CertificateSuccess.vue')
const AdminRoomPreview = () => import('../views/AdminRoomPreview.vue')
const CheckoutSuccess = () => import('../views/CheckoutSuccess.vue')
const CheckoutCancel = () => import('../views/CheckoutCancel.vue')
const TermsOfService = () => import('../views/TermsOfService.vue')
const PrivacyPolicy = () => import('../views/PrivacyPolicy.vue')
const CookiePolicy = () => import('../views/CookiePolicy.vue')
const UniqueOffer = () => import('../views/UniqueOffer.vue')

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/rooms', name: 'Rooms', component: Rooms },
  { path: '/room/:id', name: 'RoomDetail', component: RoomDetail },
  { path: '/booking', name: 'Booking', component: Booking },
  { path: '/about', name: 'About', component: About },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/certificates', name: 'Certificates', component: Certificates },
  { path: '/certificate/:id', name: 'CertificatePurchase', component: CertificatePurchase },
  { path: '/certificate-success/:id', name: 'CertificateSuccess', component: CertificateSuccess },
  { path: '/checkout/success', name: 'CheckoutSuccess', component: CheckoutSuccess },
  { path: '/checkout/cancel', name: 'CheckoutCancel', component: CheckoutCancel },
  { path: '/terms', name: 'TermsOfService', component: TermsOfService },
  { path: '/privacy', name: 'PrivacyPolicy', component: PrivacyPolicy },
  { path: '/cookies', name: 'CookiePolicy', component: CookiePolicy },
  { path: '/unique-offer', name: 'UniqueOffer', component: UniqueOffer },
  { path: '/admin/login', name: 'AdminLogin', component: AdminLogin },
  { path: '/admin/dashboard', name: 'AdminDashboard', component: AdminDashboard, meta: { requiresAuth: true } },
  { path: '/admin/room/:id', name: 'AdminRoomPreview', component: AdminRoomPreview, meta: { requiresAuth: true } },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

// Защита админ-маршрутов
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAdminAuthenticated()) {
    next('/admin/login')
    return
  }
  next()
})

export default router 