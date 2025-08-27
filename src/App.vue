<template>
  <div id="app" class="min-h-screen bg-bdsm-dark">
    <!-- Age Verification -->
    <AgeVerification @age-verified="handleAgeVerified" />

    <!-- Video Background -->
    <VideoBackground ref="videoBackground" />

    <Navigation />
    <main>
      <router-view />
    </main>
    <CookieBanner />
    <SiteFooter />
    <SettingsGear ref="settingsGear" @toggle-video="handleVideoToggle" />

    <!-- Vercel Analytics Component -->
    <VercelAnalytics />
  </div>
</template>

<script>
import Navigation from './components/Navigation.vue'
import SiteFooter from './components/Footer.vue'
import CookieBanner from './components/CookieBanner.vue'
import SettingsGear from './components/SettingsGear.vue'
import VideoBackground from './components/VideoBackground.vue'
import AgeVerification from './components/AgeVerification.vue'
import VercelAnalytics from './components/VercelAnalytics.vue'

export default {
  name: 'App',
  components: {
    Navigation,
    SiteFooter,
    CookieBanner,
    SettingsGear,
    VideoBackground,
    AgeVerification,
    VercelAnalytics,
  },
  mounted() {
    console.log('🚀 App.vue mounted')
    console.log('🚀 Current route:', this.$route.path)
    console.log('🚀 Router available:', !!this.$router)
  },
  methods: {
    handleVideoToggle(enabled) {
      // Передаем событие в VideoBackground
      this.$refs.videoBackground?.toggleVideo(enabled)
    },

    handleAgeVerified() {
      // Возраст подтвержден, можно показать уведомление
      console.log('Age verified successfully')
    },
  },
}
</script>
