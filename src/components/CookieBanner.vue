<template>
  <transition name="slide-up">
    <div v-if="visible" class="fixed inset-x-0 bottom-0 z-[60]">
      <div class="max-w-7xl mx-auto px-4 pb-4">
        <div
          class="bg-bdsm-dark/95 backdrop-blur-md border border-bdsm-gold/30 rounded-lg shadow-xl p-3 md:p-4"
        >
          <div class="flex items-start space-x-3">
            <div class="hidden md:block mt-0.5">
              <svg
                class="w-5 h-5 text-bdsm-gold"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13 16h-1v-4h-1m1-4h.01M12 8v8m9-4a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div class="flex-1">
              <p class="text-xs text-gray-300 leading-relaxed">
                For your safety and privacy, this website does not collect personal data via
                cookies. We only use strictly necessary technical mechanisms for the site to
                function correctly.
              </p>
              <p class="text-[10px] text-gray-400 mt-1.5 leading-relaxed">
                By clicking "Accept", you confirm you have read the site terms. Full details are
                provided in the
                <router-link
                  to="/about"
                  class="underline underline-offset-2 text-bdsm-gold/80 hover:text-bdsm-gold"
                  >User Agreement</router-link
                >.
              </p>
            </div>
          </div>
          <div class="mt-3 flex items-center justify-end space-x-2">
            <button class="btn-secondary px-3 py-1.5 text-xs" @click="decline">Decline</button>
            <button class="btn-primary px-3 py-1.5 text-xs" @click="accept">Accept</button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'CookieBanner',
  data() {
    return {
      visible: false,
    }
  },
  mounted() {
    try {
      const decision = localStorage.getItem('cookieConsentDecision')
      // показываем только если решения ещё нет
      this.visible = !decision
    } catch (e) {
      this.visible = true
    }
  },
  methods: {
    accept() {
      try {
        localStorage.setItem('cookieConsentDecision', 'accepted')
      } catch (e) {
        // Игнорируем ошибки localStorage
      }
      this.visible = false
    },
    decline() {
      try {
        localStorage.setItem('cookieConsentDecision', 'declined')
      } catch (e) {
        // Игнорируем ошибки localStorage
      }
      this.visible = false
    },
  },
}
</script>

<style scoped>
.slide-up-enter-active,
.slide-up-leave-active {
  transition:
    transform 0.3s ease,
    opacity 0.3s ease;
}
.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(8px);
  opacity: 0;
}
</style>
