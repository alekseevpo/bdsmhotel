<template>
  <div class="pt-16">
    <!-- Hero Section -->
    <section
      class="py-20 px-4 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm"
    >
      <div class="max-w-4xl mx-auto text-center">
        <div class="mb-6">
          <div class="text-8xl mb-4 animate-bounce">🎁</div>
          <h1 class="section-title">Exclusive Offer Just For You!</h1>
        </div>
        <p class="text-xl text-white mb-8">
          Congratulations! You've discovered our special gift. This exclusive offer is tailored
          specifically for you and won't be available again.
        </p>
        <div class="bg-bdsm-gold/20 border border-bdsm-gold/30 rounded-xl p-6 mb-8">
          <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
            🎯 Your Personal Discount
          </h2>
          <div class="text-6xl font-bold text-bdsm-gold mb-2">25% OFF</div>
          <p class="text-white text-lg">On your first booking</p>
        </div>
      </div>
    </section>

    <!-- Special Features -->
    <section class="py-16 px-4">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-elegant font-bold text-bdsm-gold mb-12 text-center">
          What Makes This Special?
        </h2>

        <div class="grid md:grid-cols-3 gap-8">
          <!-- Feature 1 -->
          <div
            class="text-center p-6 bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl hover:border-bdsm-gold/40 transition-all duration-300"
          >
            <div class="text-4xl mb-4">🌟</div>
            <h3 class="text-xl font-bold text-white mb-3">Exclusive Access</h3>
            <p class="text-gray-300">
              This offer is only available to special visitors who discover our gift button.
            </p>
          </div>

          <!-- Feature 2 -->
          <div
            class="text-center p-6 bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl hover:border-bdsm-gold/40 transition-all duration-300"
          >
            <div class="text-4xl mb-4">💎</div>
            <h3 class="text-xl font-bold text-white mb-3">Premium Experience</h3>
            <p class="text-gray-300">Upgrade to our premium rooms with this exclusive discount.</p>
          </div>

          <!-- Feature 3 -->
          <div
            class="text-center p-6 bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl hover:border-bdsm-gold/40 transition-all duration-300"
          >
            <div class="text-4xl mb-4">🎭</div>
            <h3 class="text-xl font-bold text-white mb-3">Personal Touch</h3>
            <p class="text-gray-300">
              Our staff will know you're a special guest and provide extra attention.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- How to Use -->
    <section class="py-16 px-4 bg-gradient-to-r from-bdsm-purple/20 to-bdsm-red/20">
      <div class="max-w-4xl mx-auto">
        <h2 class="text-3xl md:text-4xl font-elegant font-bold text-bdsm-gold mb-12 text-center">
          How to Claim Your Gift
        </h2>

        <div class="space-y-6">
          <div class="flex items-start space-x-4">
            <div
              class="flex-shrink-0 w-8 h-8 bg-bdsm-gold text-bdsm-dark rounded-full flex items-center justify-center font-bold"
            >
              1
            </div>
            <div>
              <h3 class="text-lg font-semibold text-white mb-2">Book Your Room</h3>
              <p class="text-gray-300">
                Choose any room from our exclusive collection and proceed to booking.
              </p>
            </div>
          </div>

          <div class="flex items-start space-x-4">
            <div
              class="flex-shrink-0 w-8 h-8 bg-bdsm-gold text-bdsm-dark rounded-full flex items-center justify-center font-bold"
            >
              2
            </div>
            <div>
              <h3 class="text-lg font-semibold text-white mb-2">Apply Code</h3>
              <p class="text-gray-300">
                Use the code
                <span class="bg-bdsm-gold/20 text-bdsm-gold px-2 py-1 rounded font-mono"
                  >GIFT25</span
                >
                during checkout.
              </p>
            </div>
          </div>

          <div class="flex items-start space-x-4">
            <div
              class="flex-shrink-0 w-8 h-8 bg-bdsm-gold text-bdsm-dark rounded-full flex items-center justify-center font-bold"
            >
              3
            </div>
            <div>
              <h3 class="text-lg font-semibold text-white mb-2">Enjoy Your Stay</h3>
              <p class="text-gray-300">
                Experience luxury and pleasure with your exclusive discount applied.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-4xl md:text-5xl font-elegant font-bold text-bdsm-gold mb-6">
          Ready to Claim Your Gift?
        </h2>
        <p class="text-xl text-white mb-8">
          Don't miss this exclusive opportunity. Book now and enjoy luxury at a special price.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/rooms" class="btn-primary text-lg px-8 py-4">
            🏨 Browse Rooms
          </router-link>
          <router-link to="/booking" class="btn-secondary text-lg px-8 py-4">
            🎯 Book Now
          </router-link>
        </div>

        <div class="mt-8 p-4 bg-bdsm-gold/10 border border-bdsm-gold/30 rounded-xl">
          <p class="text-white text-sm">
            <span class="text-bdsm-gold font-semibold">Limited Time:</span> This offer expires in 24
            hours from when you discovered it.
          </p>
        </div>
      </div>
    </section>

    <!-- Terms -->
    <section class="py-12 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <div class="bg-bdsm-dark/30 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-6">
          <h3 class="text-lg font-semibold text-bdsm-gold mb-4">Terms & Conditions</h3>
          <ul class="text-gray-300 text-sm space-y-2 text-left max-w-2xl mx-auto">
            <li>• Offer valid for first-time bookings only</li>
            <li>• Cannot be combined with other promotions</li>
            <li>• Valid for stays of 2+ hours or overnight</li>
            <li>• Subject to availability and room selection</li>
            <li>• Offer expires 24 hours after discovery</li>
            <li>• Management reserves the right to modify terms</li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'UniqueOffer',
  mounted() {
    // Track that user accessed the unique offer
    console.log('🎁 User accessed unique offer page')

    // You can add analytics tracking here
    if (window.va) {
      window.va('send', 'event', 'unique_offer', 'page_viewed')
    }
  },
}
</script>

<style scoped>
.section-title {
  @apply text-4xl md:text-6xl font-elegant font-bold text-bdsm-gold;
}

.btn-primary {
  @apply bg-gradient-to-r from-bdsm-gold to-bdsm-gold/80 hover:from-bdsm-gold/90 hover:to-bdsm-gold text-bdsm-dark font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg;
}

.btn-secondary {
  @apply bg-transparent border-2 border-bdsm-gold text-bdsm-gold hover:bg-bdsm-gold hover:text-bdsm-dark font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg;
}

/* Animations */
.animate-bounce {
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}
</style>
