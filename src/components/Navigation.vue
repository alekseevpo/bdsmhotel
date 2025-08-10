<template>
  <nav class="fixed top-0 w-full z-50 bg-bdsm-dark/90 backdrop-blur-md border-b border-bdsm-gold/30">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-bdsm-gold rounded-full flex items-center justify-center">
            <span class="text-bdsm-dark font-elegant font-bold text-xl">B</span>
          </div>
          <span class="text-bdsm-gold font-elegant font-bold text-2xl">Luxury BDSM</span>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link 
            v-for="item in navItems" 
            :key="item.path"
            :to="item.path"
            class="text-white hover:text-bdsm-gold transition-colors duration-300 font-medium"
            :class="{ 'text-bdsm-gold': $route.path === item.path }"
          >
            {{ item.name }}
          </router-link>
          <!-- Admin Panel Link -->
          <router-link 
            v-if="isAdmin"
            to="/admin/dashboard"
            class="text-bdsm-gold hover:text-bdsm-gold/80 transition-colors duration-300 font-medium flex items-center space-x-1"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            <span>Admin</span>
          </router-link>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button 
            @click="toggleMobileMenu"
            class="text-white hover:text-bdsm-gold p-2"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <div v-if="mobileMenuOpen" class="md:hidden">
        <div class="px-2 pt-2 pb-3 space-y-1 bg-bdsm-dark/95 backdrop-blur-md border-t border-bdsm-gold/30">
          <router-link 
            v-for="item in navItems" 
            :key="item.path"
            :to="item.path"
            @click="mobileMenuOpen = false"
            class="block px-3 py-2 text-white hover:text-bdsm-gold transition-colors duration-300"
            :class="{ 'text-bdsm-gold': $route.path === item.path }"
          >
            {{ item.name }}
          </router-link>
          <!-- Admin Panel Link Mobile -->
          <router-link 
            v-if="isAdmin"
            to="/admin/dashboard"
            @click="mobileMenuOpen = false"
            class="block px-3 py-2 text-bdsm-gold hover:text-bdsm-gold/80 transition-colors duration-300 font-medium"
          >
            <div class="flex items-center space-x-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <span>Admin Panel</span>
            </div>
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { isAdminAuthenticated } from '../utils/admin.js'

export default {
  name: 'Navigation',
  data() {
    return {
      mobileMenuOpen: false,
      navItems: [
        { name: 'Home', path: '/' },
        { name: 'Rooms', path: '/rooms' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' }
      ]
    }
  },
  computed: {
    isAdmin() {
      return isAdminAuthenticated()
    }
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    }
  }
}
</script> 