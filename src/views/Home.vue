<template>
  <div class="pt-16">
    <!-- Hero Section -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm"></div>
      <div class="absolute inset-0 bg-black/20"></div>
      
      <div class="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 class="text-5xl md:text-7xl font-elegant font-bold text-bdsm-gold mb-6">
          Luxury BDSM Hotel
        </h1>
        <p class="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in animate-slide-up">
          Your ultimate destination for luxury, privacy, and unforgettable experiences. 
          Where fantasies become reality in the most elegant and discreet setting.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/rooms" class="btn-primary">
            Explore Rooms
          </router-link>
          <router-link to="/booking" class="btn-secondary">
            Book Now
          </router-link>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <h2 class="section-title text-center">Why Choose Us</h2>
        
        <div class="grid md:grid-cols-3 gap-8">
          <div class="card text-center">
            <div class="w-16 h-16 bg-bdsm-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-bdsm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Absolute Privacy</h3>
            <p class="text-gray-300">Your identity and preferences remain completely confidential. We prioritize discretion above all else.</p>
          </div>

          <div class="card text-center">
            <div class="w-16 h-16 bg-bdsm-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-bdsm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Luxury Experience</h3>
            <p class="text-gray-300">Premium amenities, custom-designed rooms, and professional service for the most discerning guests.</p>
          </div>

          <div class="card text-center">
            <div class="w-16 h-16 bg-bdsm-gold rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-bdsm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Safe & Sanitized</h3>
            <p class="text-gray-300">All equipment and rooms are thoroughly cleaned and sanitized between guests for your safety.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <Stats />

    <!-- Reviews Section -->
    <Reviews />
    
    <!-- CTA Section -->
    <section class="py-20 px-4 bg-gradient-to-r from-bdsm-purple/30 to-bdsm-red/30 backdrop-blur-sm">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-4xl md:text-5xl font-elegant font-bold text-bdsm-gold mb-6">
          Ready for Your Fantasy?
        </h2>
        <p class="text-xl text-white mb-8">
          Book your room now and experience luxury like never before. 
          Your desires await in our exclusive, private sanctuary.
        </p>
        <router-link to="/booking" class="btn-primary text-lg px-8 py-4">
          Reserve Your Room
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
import Reviews from '../components/Reviews.vue'
import Stats from '../components/Stats.vue'

export default {
  name: 'Home',
  components: {
    Reviews,
    Stats
  }
}
</script> 