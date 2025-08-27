<template>
  <nav class="fixed top-0 w-full z-50 bg-bdsm-dark/40 backdrop-blur-md border-b border-bdsm-gold/30">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-24 md:h-24 h-20">
        <!-- Logo - скрыт на мобильных -->
        <div class="hidden md:flex items-center space-x-2 group">
          <div class="w-24 h-24 flex items-center justify-center overflow-hidden logo-container">
            <img
              src="/images/logo-woman.png"
              alt="Logo"
              class="w-20 h-20 object-contain opacity-25 group-hover:opacity-50 transition-all duration-500 drop-shadow-2xl"
            />
          </div>
          <span class="text-bdsm-gold/50 font-elegant font-bold text-4xl group-hover:text-bdsm-gold/90 transition-all duration-500 drop-shadow-2xl">
            Luxury BDSM
          </span>
        </div>

        <!-- Mobile Logo - по центру -->
        <div class="md:hidden flex-1 flex justify-center">
          <div class="flex items-center space-x-2 group">
            <div class="w-14 h-14 flex items-center justify-center overflow-hidden logo-container">
              <img
                src="/images/logo-woman.png"
                alt="Logo"
                class="w-12 h-12 object-contain opacity-25 group-hover:opacity-50 transition-all duration-500 drop-shadow-2xl"
              />
            </div>
            <span class="text-bdsm-gold/50 font-elegant font-bold text-xl group-hover:text-bdsm-gold/90 transition-all duration-500 drop-shadow-2xl">
              Luxury BDSM
            </span>
          </div>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <div
            v-for="item in navItems"
            :key="item.path"
            class="nav-link flex items-center space-x-2 transition-all duration-300 font-medium relative cursor-pointer group"
            :class="[
              $route.path === item.path 
                ? 'text-bdsm-gold' 
                : 'text-white/80 hover:text-bdsm-gold'
            ]"
            @click="handleDesktopNavClick(item)"
          >
            <!-- Home Icon -->
            <svg
              v-if="item.icon === 'home'"
              class="w-5 h-5 flex-shrink-0 transition-all duration-300 group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              ></path>
            </svg>

            <!-- Rooms Icon -->
            <svg
              v-else-if="item.icon === 'rooms'"
              class="w-5 h-5 flex-shrink-0 transition-all duration-300 group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-4.5m0 0l4.5 4.5M4.5 9v12a1.5 1.5 0 001.5 1.5h15a1.5 1.5 0 001.5-1.5V9l-4.5-4.5"
              ></path>
            </svg>

            <!-- Certificates Icon -->
            <svg
              v-else-if="item.icon === 'certificates'"
              class="w-5 h-5 flex-shrink-0 transition-all duration-300 group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H4.5a1.5 1.5 0 01-1.5-1.5v-8.25m18 0V9a1.5 1.5 0 00-1.5-1.5H4.5A1.5 1.5 0 003 9v2.25m18 0h-18M3 9h18m-9-3h6.75M9 6V4.5A1.5 1.5 0 0110.5 3h3a1.5 1.5 0 011.5 1.5V6"
              ></path>
            </svg>

            <!-- About Icon -->
            <svg
              v-else-if="item.icon === 'about'"
              class="w-5 h-5 flex-shrink-0 transition-all duration-300 group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z"
              ></path>
            </svg>

            <!-- Contact Icon -->
            <svg
              v-else-if="item.icon === 'contact'"
              class="w-5 h-5 flex-shrink-0 transition-all duration-300 group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              ></path>
            </svg>

            <!-- Privacy & Terms Icon -->
            <svg
              v-else-if="item.icon === 'privacy'"
              class="w-5 h-5 flex-shrink-0 transition-all duration-300 group-hover:scale-110"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
              ></path>
            </svg>

            <span class="font-normal text-sm whitespace-nowrap overflow-hidden text-ellipsis">{{ item.name }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Menu Button - внизу слева -->
    <div class="md:hidden fixed bottom-6 left-6 z-[999999]">
      <button
        class="flex flex-col justify-center items-center w-12 h-12 bg-bdsm-gold/80 hover:bg-bdsm-gold backdrop-blur-sm rounded-full shadow-lg cursor-pointer group transition-all duration-300"
        @click="toggleMobileMenu"
      >
        <!-- Animated burger icon -->
        <div class="w-6 h-6 relative">
          <!-- Top line -->
          <span
            class="absolute top-0 left-0 w-6 h-0.5 bg-white transform transition-all duration-300 ease-in-out"
            :class="{ 'rotate-45 translate-y-2': mobileMenuOpen }"
          ></span>

          <!-- Middle line -->
          <span
            class="absolute top-2 left-0 w-6 h-0.5 bg-white transform transition-all duration-300 ease-in-out"
            :class="{ 'opacity-0': mobileMenuOpen }"
          ></span>

          <!-- Bottom line -->
          <span
            class="absolute top-4 left-0 w-6 h-0.5 bg-white transform transition-all duration-300 ease-in-out"
            :class="{ '-rotate-45 -translate-y-2': mobileMenuOpen }"
          ></span>
        </div>
      </button>
    </div>

    <!-- Mobile Menu Modal - плавная анимация появления/исчезновения -->
    <transition name="mobile-menu-fade">
      <div 
        v-if="mobileMenuOpen" 
        class="mobile-menu-overlay"
        style="
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          right: 0 !important;
          bottom: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          z-index: 999999 !important;
          padding: 1rem !important;
        "
      >
        <!-- Backdrop с плавным затемнением -->
        <div 
          class="mobile-menu-backdrop"
          style="
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            bottom: 0 !important;
            background-color: rgba(0, 0, 0, 0.85) !important;
            backdrop-filter: blur(12px) !important;
          "
          @click="closeMobileMenu"
        ></div>
        
        <!-- Menu Content с анимацией появления -->
        <div 
          class="mobile-menu-content"
          style="
            position: relative !important;
            z-index: 10 !important;
            background-color: rgba(0, 0, 0, 0.9) !important;
            backdrop-filter: blur(25px) !important;
            border-radius: 1.25rem !important;
            padding: 2rem !important;
            width: 100% !important;
            max-width: 22rem !important;
            border: 1px solid rgba(212, 175, 55, 0.2) !important;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5) !important;
          "
        >
          <!-- Menu Items -->
          <div style="display: flex !important; flex-direction: column !important; gap: 0.5rem !important;">
            <router-link
              v-for="(item, index) in navItems"
              :key="item.path"
              :to="item.path"
              class="mobile-menu-item"
              :class="`mobile-menu-item-${index}`"
              style="
                display: flex !important;
                align-items: center !important;
                gap: 0.75rem !important;
                padding: 1rem !important;
                border-radius: 0.75rem !important;
                transition: all 0.3s ease !important;
                border: 1px solid transparent !important;
                text-decoration: none !important;
                opacity: 0 !important;
                transform: translateY(-20px) !important;
              "
              :style="{
                backgroundColor: $route.path === item.path ? 'rgba(212, 175, 55, 0.2)' : 'transparent',
                borderColor: $route.path === item.path ? 'rgba(212, 175, 55, 0.5)' : 'transparent',
                animationDelay: `${index * 100}ms`
              }"
              @click="handleMobileMenuClick(item)"
            >
            <!-- Icon -->
            <div 
              style="
                width: 2.5rem !important;
                height: 2.5rem !important;
                border-radius: 0.5rem !important;
                display: flex !important;
                align-items: center !important;
                justify-content: center !important;
                transition: all 0.3s ease !important;
                flex-shrink: 0 !important;
              "
              :style="{
                backgroundColor: $route.path === item.path ? '#d4af37' : 'rgba(255, 255, 255, 0.1)',
                color: $route.path === item.path ? '#1f2937' : '#ffffff'
              }"
            >
              <svg v-if="item.icon === 'home'" style="width: 1.25rem !important; height: 1.25rem !important;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
              </svg>
              <svg v-else-if="item.icon === 'rooms'" style="width: 1.25rem !important; height: 1.25rem !important;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
              <svg v-else-if="item.icon === 'certificates'" style="width: 1.25rem !important; height: 1.25rem !important;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <svg v-else-if="item.icon === 'about'" style="width: 1.25rem !important; height: 1.25rem !important;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0 18 0z"></path>
              </svg>
              <svg v-else-if="item.icon === 'contact'" style="width: 1.25rem !important; height: 1.25rem !important;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
              <svg v-else-if="item.icon === 'privacy'" style="width: 1.25rem !important; height: 1.25rem !important;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2z"></path>
              </svg>
            </div>
            
            <!-- Text -->
            <div style="flex: 1 !important; min-width: 0 !important;">
              <div style="font-weight: 400 !important; color: #ffffff !important; transition: color 0.3s ease !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; font-size: 0.95rem !important; line-height: 1.2 !important;">
                {{ item.name }}
              </div>
            </div>
            
            <!-- Arrow -->
            <svg style="width: 1.25rem !important; height: 1.25rem !important; color: #9ca3af !important; transition: color 0.3s ease !important; flex-shrink: 0 !important;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </router-link>
        </div>
      </div>
    </div>
    </transition>
  </nav>
</template>

<style scoped>
/* Mobile Menu Fade Transitions */
.mobile-menu-fade-enter-active {
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.mobile-menu-fade-leave-active {
  transition: all 0.3s cubic-bezier(0.55, 0, 0.45, 1);
}

.mobile-menu-fade-enter-from {
  opacity: 0;
  transform: scale(0.9);
}

.mobile-menu-fade-leave-to {
  opacity: 0;
  transform: scale(0.95);
}

/* Mobile Menu Content Animation */
.mobile-menu-content {
  animation: menuContentSlideIn 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
}

@keyframes menuContentSlideIn {
  0% {
    opacity: 0;
    transform: translateY(-30px) scale(0.9);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Staggered Menu Items Animation */
.mobile-menu-item {
  animation: menuItemSlideIn 0.5s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
}

@keyframes menuItemSlideIn {
  0% {
    opacity: 0;
    transform: translateY(-20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Individual delays for each menu item */
.mobile-menu-item-0 { animation-delay: 0.1s; }
.mobile-menu-item-1 { animation-delay: 0.2s; }
.mobile-menu-item-2 { animation-delay: 0.3s; }
.mobile-menu-item-3 { animation-delay: 0.4s; }
.mobile-menu-item-4 { animation-delay: 0.5s; }
.mobile-menu-item-5 { animation-delay: 0.6s; }

/* Backdrop Animation */
.mobile-menu-backdrop {
  animation: backdropFadeIn 0.3s ease-out forwards;
}

@keyframes backdropFadeIn {
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
  100% {
    opacity: 1;
    backdrop-filter: blur(12px);
  }
}

/* Enhanced hover effects for menu items */
.mobile-menu-item:hover {
  background-color: rgba(212, 175, 55, 0.15) !important;
  border-color: rgba(212, 175, 55, 0.4) !important;
  transform: translateX(8px) !important;
}
</style>

<script>
import { lockScroll, unlockScroll } from '../utils/scrollManager.js'

export default {
  name: 'Navigation',
  data() {
    return {
      mobileMenuOpen: false,
      navItems: [
        { name: 'Home', path: '/', icon: 'home' },
        { name: 'Rooms', path: '/rooms', icon: 'rooms' },
        { name: 'Gifts', path: '/certificates', icon: 'certificates' },
        { name: 'Contact', path: '/contact', icon: 'contact' },
        { name: 'About Us', path: '/about', icon: 'about' },
        { name: 'Privacy & Terms', path: '/privacy-terms', icon: 'privacy' },
      ],
    }
  },
  watch: {
    $route(to, from) {
      console.log('🧭 Route changed:', { from: from?.path, to: to?.path })
    }
  },
  mounted() {
    console.log('🏗️ Navigation component mounted')
    console.log('🏗️ Mobile menu initial state:', this.mobileMenuOpen)
    console.log('🏗️ Nav items:', this.navItems)
    
    // Добавляем обработчик клика вне мобильного меню
    document.addEventListener('click', this.handleClickOutside)
  },
  beforeUnmount() {
    // Убираем обработчик при уничтожении компонента
    document.removeEventListener('keydown', this.handleKeydown)
    document.removeEventListener('click', this.handleClickOutside)
  },
  methods: {
    toggleMobileMenu() {
      console.log('🍔 Toggle mobile menu called, current state:', this.mobileMenuOpen)
      this.mobileMenuOpen = !this.mobileMenuOpen
      console.log('🍔 Mobile menu state changed to:', this.mobileMenuOpen)
      
      if (this.mobileMenuOpen) {
        console.log('🍔 Opening mobile menu, locking scroll')
        lockScroll('mobile-menu')
      } else {
        console.log('🍔 Closing mobile menu, unlocking scroll')
        unlockScroll('mobile-menu')
      }
    },

    closeMobileMenu() {
      console.log('🍔 Closing mobile menu...')
      this.mobileMenuOpen = false
      unlockScroll('mobile-menu')
      console.log('🍔 Mobile menu closed, scroll restored')
    },

    handleKeydown(event) {
      if (event.key === 'Escape' && this.mobileMenuOpen) {
        this.closeMobileMenu()
        console.log('Mobile menu closed with Escape')
      }
    },

    // Обработчик клика вне мобильного меню
    handleClickOutside(event) {
      // Проверяем, что меню открыто и клик не по кнопке бургера
      if (
        this.mobileMenuOpen &&
        !event.target.closest('.mobile-menu-overlay') &&
        !event.target.closest('.md\\:hidden.fixed.bottom-6.left-6')
      ) {
        this.closeMobileMenu()
        console.log('Mobile menu closed by outside click')
      }
    },

    handleMobileMenuClick(item) {
      console.log('🧭 Mobile menu item clicked:', item.name);
      console.log('🧭 Target path:', item.path);
      
      // Закрываем мобильное меню
      this.closeMobileMenu()
      
      // Если переходим на главную страницу, принудительно восстанавливаем скролл
      if (item.path === '/') {
        import('../utils/scrollManager.js').then(({ forceRestoreScroll }) => {
          forceRestoreScroll()
          console.log('🧭 Scroll force restored after navigation to home page')
        })
      }
    },

    handleDesktopNavClick(item) {
      console.log('🧭 Desktop navigation item clicked:', item.name);
      console.log('🧭 Target path:', item.path);
      console.log('🧭 Current route before click:', this.$route.path);
      console.log('🧭 Router available:', !!this.$router);
      
      // Проверяем, что роутер работает
      if (this.$router) {
        console.log('🧭 Router is available, attempting navigation...');
        // Выполняем программную навигацию
        this.$router.push(item.path).then(() => {
          console.log('🧭 Navigation successful to:', item.path);
          
          // Если переходим на главную страницу, восстанавливаем скролл
          if (item.path === '/') {
            import('../utils/scrollManager.js').then(({ forceRestoreScroll }) => {
              forceRestoreScroll()
              console.log('🧭 Scroll restored after navigation to home page')
            })
          }
        }).catch(error => {
          console.error('🧭 Navigation failed:', error);
        });
      } else {
        console.error('🧭 Router is not available!');
      }
    }
  },
}
</script>

<style scoped>
/* Основные стили для мобильного меню */
.mobile-menu-button {
  @apply transition-all duration-300;
}

.mobile-menu-button:hover {
  @apply transform scale-105;
}

/* Анимации для мобильного меню */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes backdropFadeIn {
  from {
    background-color: rgba(0, 0, 0, 0);
    backdrop-filter: blur(0px);
  }
  to {
    background-color: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(8px);
  }
}

@keyframes menuSlideIn {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes itemSlideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .mobile-menu-button {
    @apply w-12 h-12;
  }
}
</style>




