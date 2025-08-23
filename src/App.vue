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
    <Footer />
    <SettingsGear @toggle-video="handleVideoToggle" />
    
    <!-- Vercel Analytics Component -->
    <VercelAnalytics />
  </div>
</template>

<script>
import Navigation from './components/Navigation.vue'
import Footer from './components/Footer.vue'
import CookieBanner from './components/CookieBanner.vue'
import SettingsGear from './components/SettingsGear.vue'
import VideoBackground from './components/VideoBackground.vue'
import AgeVerification from './components/AgeVerification.vue'
import VercelAnalytics from './components/VercelAnalytics.vue'

export default {
  name: 'App',
  components: {
    Navigation,
    Footer,
    CookieBanner,
    SettingsGear,
    VideoBackground,
    AgeVerification,
    VercelAnalytics
  },
  methods: {
    handleVideoToggle(enabled) {
      // Передаем событие в VideoBackground
      this.$refs.videoBackground?.toggleVideo(enabled)
    },
    
    handleAgeVerified() {
      // Возраст подтвержден, можно показать уведомление
      console.log('Age verified successfully')
    }
  }
}
</script> 