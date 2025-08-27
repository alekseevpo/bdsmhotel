<template>
  <!-- Loading state -->
  <div v-if="ageVerified === null" class="age-verification-loading">
    <div class="loading-spinner"></div>
  </div>

  <!-- Age verification modal -->
  <transition name="age-verification" appear>
    <div v-if="ageVerified === false" class="age-verification-overlay">
      <!-- Background Fade -->
      <div class="background-fade"></div>

      <!-- Main Modal -->
      <div class="age-verification-modal">
        <!-- Logo Section -->
        <div class="logo-section">
          <div class="logo-container">
            <span class="logo-icon">🔞</span>
          </div>
          <h1 class="hotel-title">Luxury BDSM Hotel</h1>
          <p class="hotel-subtitle">Exclusive Adult Content</p>
        </div>

        <!-- Age Question -->
        <div class="age-question">
          <h2 class="question-title">Age Verification Required</h2>
          <p class="question-text">
            You must be at least 18 years old to access this website.
            <br /><br />
            <span class="highlight-text"> Are you at least 18 years old? </span>
          </p>
        </div>

        <!-- Action Buttons -->
        <div class="action-buttons">
          <button
            class="btn-primary px-6 py-3 text-lg font-semibold rounded-lg bg-bdsm-gold text-bdsm-dark hover:bg-bdsm-gold/80 transition-all duration-300 transform hover:scale-105"
            @click="verifyAge(true)"
          >
            Yes, I am 18 or older
          </button>
          <button
            class="btn-secondary px-6 py-3 text-lg font-semibold rounded-lg bg-transparent text-white border-2 border-white/30 hover:border-white/50 hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
            @click="verifyAge(false)"
          >
            No, I am under 18
          </button>
        </div>

        <!-- Warning -->
        <div class="warning-section">
          <p class="warning-text">
            ⚠️ This website contains adult content and is intended for individuals 18 years of age
            or older.
          </p>
        </div>

        <!-- Developer Tools (only in dev mode) -->
        <div v-if="isDevelopment" class="dev-tools">
          <p class="dev-title">🔧 Developer Tools (только для тестирования)</p>
          <div class="dev-buttons">
            <button class="btn-dev" @click="clearCookies">🗑️ Clear Age Verification</button>
            <button class="btn-dev btn-show" @click="showAgeVerification">
              🎭 Show Age Verification
            </button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'AgeVerification',
  emits: ['age-verified'],
  data() {
    return {
      ageVerified: null, // null означает "проверяется"
      isDevelopment: process.env.NODE_ENV === 'development',
    }
  },
  mounted() {
    // Проверяем, была ли уже подтверждена проверка возраста
    this.checkAgeVerification()
  },
  methods: {
    checkAgeVerification() {
      // Проверяем localStorage
      try {
        const verified = localStorage.getItem('ageVerified')

        if (verified === 'true') {
          this.ageVerified = true
          this.$emit('age-verified')
        } else {
          // Если возраст не подтвержден, показываем модальное окно
          this.ageVerified = false
        }
      } catch (error) {
        console.error('Error checking age verification:', error)
        // В случае ошибки показываем модальное окно
        this.ageVerified = false
      }
    },

    verifyAge(isAdult) {
      if (isAdult) {
        // Подтверждаем возраст
        this.ageVerified = true
        localStorage.setItem('ageVerified', 'true')

        // Показываем уведомление
        this.$emit('age-verified')

        // Добавляем небольшую задержку для плавного перехода
        setTimeout(() => {
          this.$emit('age-verified')
        }, 500)
      } else {
        // Перенаправляем на страницу правил
        this.redirectToTerms()
      }
    },

    redirectToTerms() {
      // Перенаправляем на страницу правил
      this.$router.push('/terms')

      // Блокируем доступ к основному сайту
      this.blockAccess()
    },

    blockAccess() {
      // Создаем блокирующий экран
      const blocker = document.createElement('div')
      blocker.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: #000;
        z-index: 999999;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-family: Arial, sans-serif;
        text-align: center;
        padding: 1rem;
        box-sizing: border-box;
      `

      // Адаптивный контент для мобильных устройств
      const isMobile = window.innerWidth <= 768
      const titleSize = isMobile ? '1.5rem' : '2rem'
      const textSize = isMobile ? '1rem' : '1.2rem'
      const smallTextSize = isMobile ? '0.875rem' : '1rem'

      blocker.innerHTML = `
        <div style="max-width: 90vw;">
          <h1 style="color: #d4af37; font-size: ${titleSize}; margin-bottom: 1rem; line-height: 1.2;">🚫 Access Blocked</h1>
          <p style="font-size: ${textSize}; margin-bottom: 1.5rem; line-height: 1.4;">You must be 18 or older to access this website.</p>
          <p style="color: #ccc; font-size: ${smallTextSize}; line-height: 1.3;">Please close this tab and return when you are of legal age.</p>
        </div>
      `

      document.body.appendChild(blocker)

      // Предотвращаем любые действия
      document.addEventListener('click', e => e.preventDefault(), true)
      document.addEventListener('keydown', e => e.preventDefault(), true)
      document.addEventListener('touchstart', e => e.preventDefault(), true)
      document.addEventListener('touchmove', e => e.preventDefault(), true)
      document.addEventListener('touchend', e => e.preventDefault(), true)
    },

    clearCookies() {
      // Очищаем localStorage
      localStorage.removeItem('ageVerified')

      // Очищаем все cookies для текущего домена
      const cookies = document.cookie.split(';')
      cookies.forEach(cookie => {
        const eqPos = cookie.indexOf('=')
        const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie
        document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'
      })

      // Сбрасываем состояние
      this.ageVerified = false

      // Показываем уведомление
      if (this.$notify) {
        this.$notify({
          type: 'success',
          message: 'Age verification reset successfully!',
        })
      } else {
        alert('Age verification reset successfully!')
      }

      // Обновляем страницу через небольшую задержку
      setTimeout(() => {
        window.location.reload()
      }, 1000)
    },

    showAgeVerification() {
      // Принудительно показываем подтверждение возраста
      this.ageVerified = false
      localStorage.removeItem('ageVerified')

      // Показываем уведомление
      if (this.$notify) {
        this.$notify({
          type: 'info',
          message: 'Age verification shown! You can now test the animation.',
        })
      } else {
        alert('Age verification shown! You can now test the animation.')
      }
    },
  },
}
</script>

<style scoped>
/* Loading State */
.age-verification-loading {
  position: fixed;
  inset: 0;
  z-index: 9998;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(245, 158, 11, 0.3);
  border-top: 3px solid #f59e0b;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Main Container */
.age-verification-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

@media (max-width: 640px) {
  .age-verification-overlay {
    padding: 0.5rem;
  }
}

@media (max-width: 375px) {
  .age-verification-overlay {
    padding: 0.25rem;
  }
}

/* Background Fade Animation */
.background-fade {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(20px);
  animation: backgroundFadeIn 1.5s ease-out;
}

/* Main Modal */
.age-verification-modal {
  position: relative;
  z-index: 10;
  background: linear-gradient(135deg, rgba(31, 41, 55, 0.95), rgba(17, 24, 39, 0.95));
  backdrop-filter: blur(30px);
  border: 2px solid rgba(245, 158, 11, 0.3);
  border-radius: 1.5rem;
  padding: 1.5rem;
  max-width: 24rem;
  width: 100%;
  text-align: center;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
  animation: modalPopIn 1s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both;
}

/* Logo Section */
.logo-section {
  margin-bottom: 1.5rem;
}

.logo-container {
  width: 4rem;
  height: 4rem;
  margin: 0 auto 0.75rem;
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(245, 158, 11, 0.1));
  border: 2px solid rgba(245, 158, 11, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: logoFloat 3s ease-in-out infinite;
}

.logo-icon {
  font-size: 2rem;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
}

.hotel-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: #f59e0b;
  margin-bottom: 0.375rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.hotel-subtitle {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.8rem;
  font-weight: 500;
}

/* Age Question */
.age-question {
  margin-bottom: 1.5rem;
}

.question-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  margin-bottom: 0.75rem;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.question-text {
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.highlight-text {
  color: #f59e0b;
  font-weight: 600;
  font-size: 1.1rem;
  display: block;
  margin-top: 0.5rem;
}

/* Action Buttons */
.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.btn-verify {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.875rem 1.25rem;
  border: none;
  border-radius: 0.875rem;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.btn-verify::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.btn-verify:hover::before {
  left: 100%;
}

.btn-yes {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: #1f2937;
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.3);
}

.btn-yes:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 12px 35px rgba(245, 158, 11, 0.4);
}

.btn-no {
  background: linear-gradient(135deg, #dc2626, #b91c1c);
  color: white;
  box-shadow: 0 8px 25px rgba(220, 38, 38, 0.3);
}

.btn-no:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 12px 35px rgba(220, 38, 38, 0.4);
}

.btn-icon {
  font-size: 1.1rem;
}

.btn-text {
  font-weight: 600;
}

/* Warning Section */
.warning-section {
  padding: 0.75rem;
  background: rgba(220, 38, 38, 0.1);
  border: 1px solid rgba(220, 38, 38, 0.3);
  border-radius: 0.625rem;
  margin-bottom: 1.25rem;
}

.warning-text {
  color: #fca5a5;
  font-size: 0.8rem;
  line-height: 1.4;
}

/* Developer Tools */
.dev-tools {
  padding: 0.75rem;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.3);
  border-radius: 0.625rem;
}

.dev-title {
  color: #93c5fd;
  font-size: 0.8rem;
  margin-bottom: 0.625rem;
}

.dev-buttons {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.btn-dev {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-dev:hover {
  background: #2563eb;
  transform: translateY(-1px);
}

.btn-show {
  background: #10b981;
}

.btn-show:hover {
  background: #059669;
}

/* Vue Transition Animations */
.age-verification-enter-active {
  transition: all 1.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.age-verification-leave-active {
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

.age-verification-enter-from {
  opacity: 0;
}

.age-verification-enter-to {
  opacity: 1;
}

.age-verification-leave-from {
  opacity: 1;
}

.age-verification-leave-to {
  opacity: 0;
}

/* Keyframe Animations */
@keyframes backgroundFadeIn {
  0% {
    opacity: 0;
    backdrop-filter: blur(0px);
  }
  100% {
    opacity: 1;
    backdrop-filter: blur(20px);
  }
}

@keyframes modalPopIn {
  0% {
    opacity: 0;
    transform: scale(0.3) rotate(-10deg);
  }
  50% {
    transform: scale(1.1) rotate(2deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

@keyframes logoFloat {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* Responsive Design */
@media (max-width: 640px) {
  .age-verification-modal {
    padding: 1.25rem;
    margin: 0 0.5rem;
    max-width: 22rem;
  }

  .hotel-title {
    font-size: 1.375rem;
  }

  .question-title {
    font-size: 1.125rem;
  }

  .btn-verify {
    padding: 0.75rem 1rem;
    font-size: 0.85rem;
  }

  .logo-container {
    width: 3.5rem;
    height: 3.5rem;
  }

  .logo-icon {
    font-size: 1.75rem;
  }

  .logo-section {
    margin-bottom: 1.25rem;
  }

  .age-question {
    margin-bottom: 1.25rem;
  }

  .action-buttons {
    margin-bottom: 1.25rem;
    gap: 0.625rem;
  }
}

@media (max-width: 375px) {
  .age-verification-modal {
    padding: 1rem;
    margin: 0 0.25rem;
    max-width: 20rem;
  }

  .hotel-title {
    font-size: 1.25rem;
  }

  .question-title {
    font-size: 1rem;
  }

  .btn-verify {
    padding: 0.625rem 0.875rem;
    font-size: 0.8rem;
  }

  .logo-container {
    width: 3rem;
    height: 3rem;
  }

  .logo-icon {
    font-size: 1.5rem;
  }

  .logo-section {
    margin-bottom: 1rem;
  }

  .age-question {
    margin-bottom: 1rem;
  }

  .action-buttons {
    margin-bottom: 1rem;
    gap: 0.5rem;
  }

  .warning-section,
  .dev-tools {
    padding: 0.625rem;
    margin-bottom: 1rem;
  }
}

/* Touch Device Optimizations */
@media (hover: none) and (pointer: coarse) {
  .btn-verify:hover {
    transform: none;
  }

  .btn-verify:active {
    transform: scale(0.98);
  }
}
</style>
