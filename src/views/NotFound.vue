<template>
  <div class="pt-16 min-h-screen flex items-center justify-center">
    <div class="max-w-4xl mx-auto text-center px-4">
      <!-- 404 Icon -->
      <div
        class="w-32 h-32 bg-gradient-to-br from-bdsm-purple/30 to-bdsm-red/30 rounded-full flex items-center justify-center mx-auto mb-8"
      >
        <span class="text-6xl font-elegant font-bold text-bdsm-gold">404</span>
      </div>

      <!-- Main Message -->
      <h1 class="text-5xl md:text-7xl font-elegant font-bold text-bdsm-gold mb-6">
        Page Not Found
      </h1>

      <p class="text-xl text-white mb-8 max-w-2xl mx-auto">
        The page you're looking for seems to have wandered off into uncharted territory. Don't
        worry, we'll help you find your way back to the main experience.
      </p>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
        <router-link to="/" class="btn-primary">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            ></path>
          </svg>
          Back to Home
        </router-link>

        <router-link to="/rooms" class="btn-secondary">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            ></path>
          </svg>
          Explore Rooms
        </router-link>
      </div>

      <!-- Help Section -->
      <div
        class="bg-gradient-to-r from-bdsm-purple/10 to-bdsm-red/10 border border-bdsm-gold/30 rounded-2xl p-8 max-w-2xl mx-auto"
      >
        <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Need Help?</h2>
        <p class="text-gray-300 mb-6">
          If you're having trouble finding what you're looking for, our team is here to help.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/447418319369"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
          >
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
              />
            </svg>
            WhatsApp Support
          </a>

          <router-link
            to="/contact"
            class="inline-flex items-center justify-center px-6 py-3 bg-bdsm-gold hover:bg-bdsm-gold/80 text-bdsm-dark rounded-lg font-medium transition-colors duration-300"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              ></path>
            </svg>
            Contact Us
          </router-link>
        </div>
      </div>

      <!-- Quick Links -->
      <div class="mt-12">
        <p class="text-gray-400 mb-4">Popular pages you might be looking for:</p>
        <div class="flex flex-wrap justify-center gap-4">
          <router-link
            to="/about"
            class="text-bdsm-gold hover:text-white transition-colors duration-300"
          >
            About Us
          </router-link>
          <router-link
            to="/rooms"
            class="text-bdsm-gold hover:text-white transition-colors duration-300"
          >
            Our Rooms
          </router-link>
          <router-link
            to="/contact"
            class="text-bdsm-gold hover:text-white transition-colors duration-300"
          >
            Contact
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFound',
}
</script>
