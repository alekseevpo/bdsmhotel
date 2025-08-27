<template>
  <div
    class="min-h-screen bg-bdsm-dark flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8"
  >
    <div class="max-w-md w-full space-y-8">
      <!-- Header -->
      <div class="text-center">
        <div
          class="mx-auto h-16 w-16 bg-bdsm-gold rounded-full flex items-center justify-center mb-4"
        >
          <svg class="h-8 w-8 text-bdsm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            ></path>
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            ></path>
          </svg>
        </div>
        <h1 class="text-4xl font-elegant font-bold text-bdsm-gold mb-2">Luxury BDSM Hotel</h1>
        <h2 class="text-2xl font-elegant font-bold text-white mb-2">Admin Panel</h2>
        <p class="text-gray-400">Sign in to the admin panel</p>
      </div>

      <!-- Login Form -->
      <div
        v-if="!showForgotPassword"
        class="bg-bdsm-dark/50 backdrop-blur-sm rounded-xl p-8 border border-bdsm-gold/30"
      >
        <form class="space-y-6" @submit.prevent="handleLogin">
          <!-- Username -->
          <div>
            <input
              id="username"
              v-model="username"
              type="text"
              class="w-full px-4 py-3 bg-bdsm-dark/30 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
              placeholder="Enter username"
              required
            />
          </div>

          <!-- Password -->
          <div>
            <div class="relative">
              <input
                id="password"
                v-model="password"
                type="password"
                name="password"
                class="w-full px-4 py-3 bg-bdsm-dark/30 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                placeholder="Enter password"
                required
              />
            </div>
          </div>

          <!-- Error Message -->
          <div v-if="error" class="text-red-400 text-sm text-center">
            {{ error }}
          </div>

          <!-- Submit Button -->
          <button
            class="w-full btn-primary py-3 text-lg font-semibold rounded-lg bg-bdsm-gold text-bdsm-dark hover:bg-bdsm-gold/80 transition-all duration-300 transform hover:scale-105"
            @click="handleLogin"
          >
            <span v-if="isLoading" class="flex items-center justify-center">
              <svg
                class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Signing in...
            </span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <!-- Forgot Password Link -->
        <div class="mt-6 text-center">
          <button
            class="text-bdsm-gold hover:text-bdsm-gold/80 text-sm transition-colors duration-300"
            @click="toggleForgotPassword"
          >
            Forgot password?
          </button>
        </div>

        <!-- Debug Tools -->
        <div class="mt-4 text-center">
          <button
            class="text-red-400 hover:text-red-300 text-xs transition-colors duration-300"
            @click="clearStorage"
            title="Clear localStorage and session data"
          >
            Clear Storage (Debug)
          </button>
        </div>
      </div>

      <!-- Forgot Password Form -->
      <div
        v-if="showForgotPassword"
        class="bg-bdsm-dark/50 backdrop-blur-sm rounded-xl p-8 border border-bdsm-gold/30"
      >
        <div class="text-center mb-6">
          <h3 class="text-xl font-elegant font-bold text-bdsm-gold">Password reset</h3>
          <p class="text-gray-400">Enter your email to reset your password</p>
        </div>

        <form class="space-y-6" @submit.prevent="handleResetPassword">
          <!-- Email -->
          <div>
            <label for="adminEmail" class="block text-white font-medium mb-2">Email Address</label>
            <input
              id="reset-email"
              v-model="resetEmail"
              type="email"
              class="w-full px-4 py-3 bg-bdsm-dark/30 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
              placeholder="Enter your email"
              required
            />
          </div>

          <!-- Error Message -->
          <div v-if="error" class="text-red-400 text-sm text-center">
            {{ error }}
          </div>

          <!-- Submit Button -->
          <button type="submit" :disabled="isLoading" class="btn-primary w-full">
            <span v-if="isLoading" class="flex items-center justify-center">
              <svg
                class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Sending...
            </span>
            <span v-else>Send</span>
          </button>
        </form>

        <!-- Back to Login -->
        <div class="mt-6 text-center">
          <button
            class="text-bdsm-gold hover:text-bdsm-gold/80 text-sm transition-colors duration-300"
            @click="toggleForgotPassword"
          >
            Back to login
          </button>
        </div>
      </div>

      <!-- Success Message -->
      <div
        v-if="resetSent"
        class="bg-green-500/20 backdrop-blur-sm rounded-xl p-6 border border-green-500/30 text-center"
      >
        <svg
          class="mx-auto h-12 w-12 text-green-400 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
        <h3 class="text-lg font-semibold text-green-400 mb-2">Email sent!</h3>
        <p class="text-green-300">Check your email for password reset instructions.</p>
      </div>

      <!-- Back to Home -->
      <div class="text-center">
        <router-link
          to="/"
          class="text-gray-400 hover:text-bdsm-gold transition-colors duration-300 text-sm"
        >
          ← Back to Home
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { createAdminToken } from '../utils/admin.js'

export default {
  name: 'AdminLogin',
  data() {
    return {
      username: '',
      password: '',
      isLoading: false,
      error: '',
      showForgotPassword: false,
      resetEmail: '',
      resetSent: false,
    }
  },
  methods: {
    async handleLogin() {
      console.log('Login attempt:', { username: this.username, password: this.password })
      
      if (!this.username || !this.password) {
        this.error = 'Please fill in all fields'
        return
      }

      this.isLoading = true
      this.error = ''

      try {
        console.log('Checking credentials...')
        if (this.username === 'admin' && this.password === 'bdsm2024') {
          console.log('Credentials valid, creating token...')
          const token = createAdminToken(this.username)
          console.log('Token created:', token)
          
          // Дополнительная проверка токена
          console.log('Verifying token immediately...')
          const { isAdminAuthenticated } = await import('../utils/admin.js')
          const isValid = isAdminAuthenticated()
          console.log('Token verification result:', isValid)
          
          console.log('Redirecting to admin dashboard...')
          await this.$router.push('/admin')
          console.log('Navigation completed')
        } else {
          console.log('Invalid credentials')
          this.error = 'Invalid credentials'
        }
      } catch (error) {
        console.error('Login error:', error)
        this.error = 'Login error. Please try again.'
      } finally {
        this.isLoading = false
      }
    },

    async handleForgotPassword() {
      if (!this.resetEmail) {
        this.error = 'Please enter your email'
        return
      }

      this.isLoading = true
      this.error = ''

      try {
        // Попытка отправить через EmailJS, если ключи заданы
        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

        if (serviceId && templateId && publicKey && window.emailjs) {
          await window.emailjs.init(publicKey)
          await window.emailjs.send(serviceId, templateId, {
            to_email: this.resetEmail,
            message: 'Password reset link: https://example.com/reset',
          })
        } else {
          // Фолбэк: симулируем отправку
          await new Promise(resolve => setTimeout(resolve, 1000))
        }

        this.resetSent = true
        this.showForgotPassword = false
      } catch (error) {
        this.error = 'Send error. Please try again.'
      } finally {
        this.isLoading = false
      }
    },

    toggleForgotPassword() {
      this.showForgotPassword = !this.showForgotPassword
      this.error = ''
      this.resetEmail = ''
    },

    clearStorage() {
      console.log('Clearing all storage...')
      
      // Очищаем localStorage
      localStorage.clear()
      
      // Очищаем sessionStorage
      sessionStorage.clear()
      
      // Сбрасываем форму
      this.username = ''
      this.password = ''
      this.error = ''
      this.isLoading = false
      
      console.log('Storage cleared successfully')
      alert('Storage cleared! Try logging in again.')
    },
  },
}
</script>

<style scoped>
/* Стили для заголовков */
h1, h2, p {
  opacity: 1 !important;
  visibility: visible !important;
  display: block !important;
}

/* Стили для формы */
.form-container {
  opacity: 1;
  transform: none;
}

/* Анимации для плавного появления */
.text-center {
  animation: fadeIn 0.5s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
