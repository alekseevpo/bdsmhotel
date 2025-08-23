<template>
  <div class="min-h-screen bg-bdsm-dark flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <!-- Header -->
      <div class="text-center">
        <div class="mx-auto h-16 w-16 bg-bdsm-gold rounded-full flex items-center justify-center mb-4">
          <svg class="h-8 w-8 text-bdsm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
          </svg>
        </div>
        <h2 class="text-3xl font-elegant font-bold text-bdsm-gold">Admin Panel</h2>
        <p class="mt-2 text-gray-400">Sign in to the admin panel</p>
      </div>

      <!-- Login Form -->
      <div v-if="!showForgotPassword" class="bg-bdsm-dark/50 backdrop-blur-sm rounded-xl p-8 border border-bdsm-gold/30">
        <form @submit.prevent="handleLogin" class="space-y-6">
          <!-- Username -->
          <div>
            <label for="adminUsername" class="block text-white font-medium mb-2">Username</label>
            <input
              v-model="username"
              type="text"
              id="adminUsername"
              name="username"
              class="input-field w-full"
              placeholder="Enter your username"
              required
            />
          </div>

          <!-- Password -->
          <div>
            <label for="adminPassword" class="block text-white font-medium mb-2">Password</label>
            <div class="relative">
              <input
                v-model="password"
                type="password"
                id="adminPassword"
                name="password"
                class="input-field w-full pr-12"
                placeholder="Enter your password"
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
            type="submit"
            :disabled="isLoading"
            class="btn-primary w-full"
          >
            <span v-if="isLoading" class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Signing in...
            </span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <!-- Forgot Password Link -->
        <div class="mt-6 text-center">
          <button
            @click="toggleForgotPassword"
            class="text-bdsm-gold hover:text-bdsm-gold/80 text-sm transition-colors duration-300"
          >
            Forgot password?
          </button>
        </div>
      </div>

      <!-- Forgot Password Form -->
      <div v-if="showForgotPassword" class="bg-bdsm-dark/50 backdrop-blur-sm rounded-xl p-8 border border-bdsm-gold/30">
        <div class="text-center mb-6">
          <h3 class="text-xl font-elegant font-bold text-bdsm-gold">Password reset</h3>
          <p class="text-gray-400 mt-2">Enter your email to reset your password</p>
        </div>

        <form @submit.prevent="handleForgotPassword" class="space-y-6">
          <!-- Email -->
          <div>
            <label for="adminEmail" class="block text-white font-medium mb-2">Email Address</label>
            <input
              v-model="email"
              type="email"
              id="adminEmail"
              name="email"
              class="input-field w-full"
              placeholder="Enter your email"
              required
            />
          </div>

          <!-- Error Message -->
          <div v-if="error" class="text-red-400 text-sm text-center">
            {{ error }}
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isLoading"
            class="btn-primary w-full"
          >
            <span v-if="isLoading" class="flex items-center justify-center">
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending...
            </span>
            <span v-else>Send</span>
          </button>
        </form>

        <!-- Back to Login -->
        <div class="mt-6 text-center">
          <button
            @click="toggleForgotPassword"
            class="text-bdsm-gold hover:text-bdsm-gold/80 text-sm transition-colors duration-300"
          >
            Back to login
          </button>
        </div>
      </div>

      <!-- Success Message -->
      <div v-if="resetSent" class="bg-green-500/20 backdrop-blur-sm rounded-xl p-6 border border-green-500/30 text-center">
        <svg class="mx-auto h-12 w-12 text-green-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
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
      email: '',
      resetSent: false
    }
  },
  methods: {
    async handleLogin() {
      if (!this.username || !this.password) {
                       this.error = 'Please fill in all fields'
        return
      }

      this.isLoading = true
      this.error = ''

      try {
        if (this.username === 'admin' && this.password === 'bdsm2024') {
          createAdminToken(this.username)
          this.$router.push('/admin/dashboard')
        } else {
                           this.error = 'Invalid credentials'
        }
      } catch (error) {
                       this.error = 'Login error. Please try again.'
      } finally {
        this.isLoading = false
      }
    },

    async handleForgotPassword() {
      if (!this.email) {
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
            to_email: this.email,
            message: 'Ссылка для восстановления пароля: https://example.com/reset',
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
      this.email = ''
    }
  }
}
</script> 