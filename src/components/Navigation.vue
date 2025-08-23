<template>
  <nav class="fixed top-0 w-full z-50 bg-bdsm-dark/40 backdrop-blur-md border-b border-bdsm-gold/30">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-24">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2 group">
          <div class="w-24 h-24 flex items-center justify-center overflow-hidden logo-container">
            <img 
              src="/images/logo-woman.png" 
              alt="Logo" 
              class="w-20 h-20 object-contain opacity-25 group-hover:opacity-50 transition-all duration-500 drop-shadow-2xl" 
            />
          </div>
          <span class="text-bdsm-gold/50 font-elegant font-bold text-4xl group-hover:text-bdsm-gold/90 transition-all duration-500 drop-shadow-2xl">Luxury BDSM</span>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link 
            v-for="item in navItems" 
            :key="item.path"
            :to="item.path"
            class="nav-link flex items-center space-x-2"
            :class="{ 'text-bdsm-gold': $route.path === item.path }"
          >
            <!-- Home Icon -->
            <svg v-if="item.icon === 'home'" class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
            </svg>
            
            <!-- Rooms Icon -->
            <svg v-else-if="item.icon === 'rooms'" class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
            
            <!-- Certificates Icon -->
            <svg v-else-if="item.icon === 'certificates'" class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
            
            <!-- About Icon -->
            <svg v-else-if="item.icon === 'about'" class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            
            <!-- Contact Icon -->
            <svg v-else-if="item.icon === 'contact'" class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
            
            <!-- Fallback for unknown icons -->
            <svg v-else class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            
            <!-- Название пункта меню (всегда отображается) -->
            <span>{{ item.name }}</span>
          </router-link>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button 
            @click="toggleMobileMenu"
            class="relative w-10 h-10 flex items-center justify-center text-white hover:text-bdsm-gold transition-all duration-300 group"
            :class="{ 'text-bdsm-gold': mobileMenuOpen }"
          >
            <!-- Animated burger icon -->
            <div class="w-6 h-6 relative">
              <!-- Top line -->
              <span 
                class="absolute top-0 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ease-in-out"
                :class="{ 'rotate-45 translate-y-2': mobileMenuOpen }"
              ></span>
              
              <!-- Middle line -->
              <span 
                class="absolute top-2 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ease-in-out"
                :class="{ 'opacity-0': mobileMenuOpen }"
              ></span>
              
              <!-- Bottom line -->
              <span 
                class="absolute top-4 left-0 w-6 h-0.5 bg-current transform transition-all duration-300 ease-in-out"
                :class="{ '-rotate-45 -translate-y-2': mobileMenuOpen }"
              ></span>
            </div>
            
            <!-- Ripple effect -->
            <div class="absolute inset-0 rounded-full bg-bdsm-gold/20 scale-0 group-hover:scale-100 transition-transform duration-300"></div>
          </button>
        </div>
      </div>

            <!-- Mobile Navigation -->
      <transition
        enter-active-class="transition-all duration-500 ease-out"
        enter-from-class="opacity-0 transform -translate-y-4 scale-95"
        enter-to-class="opacity-100 transform translate-y-0 scale-100"
        leave-active-class="transition-all duration-300 ease-in"
        leave-from-class="opacity-100 transform translate-y-0 scale-100"
        leave-to-class="opacity-0 transform -translate-y-4 scale-95"
      >
        <div v-if="mobileMenuOpen" class="md:hidden">
          <div class="px-2 pt-2 pb-3 space-y-1 bg-bdsm-dark/80 backdrop-blur-xl border-t border-bdsm-gold/30 rounded-b-lg mt-2 shadow-2xl">
            <router-link 
              v-for="(item, index) in navItems" 
              :key="item.path"
              :to="item.path"
              @click="mobileMenuOpen = false"
              class="block px-3 py-2 text-white/90 hover:text-bdsm-gold transition-all duration-300 flex items-center space-x-3 hover:bg-bdsm-gold/10 rounded-lg group"
              :class="{ 'text-bdsm-gold bg-bdsm-gold/20': $route.path === item.path }"
              :style="{ 
                animationDelay: `${index * 100}ms`,
                transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(-20px)',
                opacity: mobileMenuOpen ? 1 : 0
              }"
            >
              <!-- Home Icon -->
              <svg v-if="item.icon === 'home'" class="w-5 h-5 transition-transform duration-300 group-hover:scale-110 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
              
              <!-- Rooms Icon -->
              <svg v-else-if="item.icon === 'rooms'" class="w-5 h-5 transition-transform duration-300 group-hover:scale-110 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
              
              <!-- Certificates Icon -->
              <svg v-else-if="item.icon === 'certificates'" class="w-5 h-5 transition-transform duration-300 group-hover:scale-110 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              
              <!-- About Icon -->
              <svg v-else-if="item.icon === 'about'" class="w-5 h-5 transition-transform duration-300 group-hover:scale-110 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              
              <!-- Contact Icon -->
              <svg v-else-if="item.icon === 'contact'" class="w-5 h-5 transition-transform duration-300 group-hover:scale-110 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              
              <!-- Fallback for unknown icons -->
              <svg v-else class="w-5 h-5 transition-transform duration-300 group-hover:scale-110 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              
              <!-- Название пункта меню (всегда отображается) -->
              <span class="font-medium text-sm">{{ item.name }}</span>
                
              <!-- Hover effect -->
              <div class="absolute inset-0 rounded-lg bg-gradient-to-r from-bdsm-gold/0 via-bdsm-gold/5 to-bdsm-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </router-link>
          </div>
        </div>
      </transition>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navigation',
  data() {
    return {
      mobileMenuOpen: false,
      navItems: [
        { name: 'Home', path: '/', icon: 'home' },
        { name: 'Rooms', path: '/rooms', icon: 'rooms' },
        { name: 'Certificates', path: '/certificates', icon: 'certificates' },
        { name: 'About', path: '/about', icon: 'about' },
        { name: 'Contact', path: '/contact', icon: 'contact' }
      ]
    }
  },
  mounted() {
    // Добавляем обработчик Escape для закрытия мобильного меню
    document.addEventListener('keydown', this.handleKeydown)
  },
  beforeUnmount() {
    // Убираем обработчик при уничтожении компонента
    document.removeEventListener('keydown', this.handleKeydown)
  },
  methods: {
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
      
      // Блокируем/разблокируем скролл body
      if (this.mobileMenuOpen) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    },
    
    handleKeydown(event) {
      if (event.key === 'Escape' && this.mobileMenuOpen) {
        this.mobileMenuOpen = false
        document.body.style.overflow = ''
      }
    }
  }
}
</script> 

<style scoped>
.nav-link {
  @apply text-white/80 hover:text-bdsm-gold transition-all duration-300 font-medium relative;
}

.nav-link.router-link-active {
  @apply text-bdsm-gold;
}

.nav-link:hover {
  @apply text-bdsm-gold;
  transform: translateY(-1px);
}

/* Добавляем подсветку для активных ссылок */
.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 2px;
  background: linear-gradient(90deg, transparent, #D4AF37, transparent);
  border-radius: 1px;
}

/* Home icon specific styles */
.nav-link svg {
  @apply transition-all duration-300;
}

.nav-link:hover svg {
  @apply transform scale-110;
}

.nav-link.router-link-active svg {
  @apply text-bdsm-gold;
}

/* Mobile menu animations */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Mobile menu item animations */
.mobile-menu-item {
  animation: slideInLeft 0.3s ease forwards;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Burger menu animations */
.burger-line {
  transition: all 0.3s ease-in-out;
}

/* Mobile menu backdrop */
.mobile-menu-backdrop {
  backdrop-filter: blur(20px);
  background: rgba(0, 0, 0, 0.8);
}

/* Enhanced mobile menu items */
.mobile-menu-item {
  position: relative;
  overflow: hidden;
}

.mobile-menu-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent);
  transition: left 0.5s ease;
}

.mobile-menu-item:hover::before {
  left: 100%;
}

</style> 