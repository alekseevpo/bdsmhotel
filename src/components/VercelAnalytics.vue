<template>
  <div class="vercel-analytics">
  <!-- Компонент не имеет визуального представления -->
  </div>
</template>

<script>
export default {
  name: 'VercelAnalytics',
  mounted() {
    // Простая инициализация Vercel Analytics
    this.initAnalytics()
  },
  methods: {
    initAnalytics() {
      // Проверяем, что мы в браузере и в продакшене
      if (typeof window === 'undefined' || !import.meta.env.PROD) {
        console.log('🔧 Vercel Analytics: Development mode - analytics disabled')
        return
      }

      // Ждем загрузки Vercel Analytics
      this.waitForVercelAnalytics()
    },

    waitForVercelAnalytics() {
      const checkInterval = setInterval(() => {
        if (window.va) {
          clearInterval(checkInterval)
          console.log('✅ Vercel Analytics loaded successfully')

          // Отправляем initial pageview
          window.va('send', 'pageview')

          // Отслеживаем изменения маршрутов
          this.$router.afterEach(to => {
            window.va('send', 'pageview', { url: to.fullPath })
          })
        }
      }, 100)

      // Таймаут через 10 секунд
      setTimeout(() => {
        clearInterval(checkInterval)
        if (!window.va) {
          console.warn('⚠️ Vercel Analytics not loaded within 10 seconds')
        }
      }, 10000)
    },
  },
}
</script>
