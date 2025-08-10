<template>
  <div id="app" class="min-h-screen bg-bdsm-dark">
    <Navigation />
    <main>
      <router-view />
    </main>
    <CookieBanner />
    <Footer />
  </div>
</template>

<script>
import Navigation from './components/Navigation.vue'
import Footer from './components/Footer.vue'
import CookieBanner from './components/CookieBanner.vue'

export default {
  name: 'App',
  components: {
    Navigation,
    Footer,
    CookieBanner
  }
}
</script> 