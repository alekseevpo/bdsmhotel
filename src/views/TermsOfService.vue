<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
    <div class="container mx-auto px-4 py-16">
      <!-- Header -->
      <div class="text-center mb-16">
        <div
          class="w-24 h-24 mx-auto bg-red-600/20 rounded-full flex items-center justify-center mb-6"
        >
          <span class="text-4xl">🚫</span>
        </div>
        <h1 class="text-4xl md:text-6xl font-elegant font-bold text-red-400 mb-4">
          Terms of Service
        </h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto">
          Important information about our service and age restrictions
        </p>
      </div>

      <!-- Main Content -->
      <div class="max-w-4xl mx-auto">
        <!-- Age Restriction Warning -->
        <div class="bg-red-900/30 border border-red-500/50 rounded-2xl p-8 mb-8">
          <h2 class="text-2xl font-bold text-red-400 mb-4 flex items-center">
            <span class="mr-3">⚠️</span>
            Age Restriction Notice
          </h2>
          <p class="text-lg text-red-200 leading-relaxed">
            This website contains adult content and is intended for individuals 18 years of age or
            older. By accessing this site, you confirm that you are at least 18 years old.
          </p>
        </div>

        <!-- Terms Sections -->
        <div class="space-y-8">
          <!-- Eligibility -->
          <div class="bg-gray-800/50 border border-gray-600/30 rounded-xl p-6">
            <h3 class="text-xl font-bold text-bdsm-gold mb-3">Eligibility Requirements</h3>
            <ul class="text-gray-300 space-y-2">
              <li>• You must be at least 18 years old to use this service</li>
              <li>• You must have the legal capacity to enter into agreements</li>
              <li>• You must comply with all applicable laws and regulations</li>
            </ul>
          </div>

          <!-- Content Guidelines -->
          <div class="bg-gray-800/50 border border-gray-600/30 rounded-xl p-6">
            <h3 class="text-xl font-bold text-bdsm-gold mb-3">Content Guidelines</h3>
            <ul class="text-gray-300 space-y-2">
              <li>• All content is intended for adult audiences only</li>
              <li>• Content may contain mature themes and explicit material</li>
              <li>• Users are responsible for their own discretion</li>
            </ul>
          </div>

          <!-- Privacy & Security -->
          <div class="bg-gray-800/50 border border-gray-600/30 rounded-xl p-6">
            <h3 class="text-xl font-bold text-bdsm-gold mb-3">Privacy & Security</h3>
            <ul class="text-gray-300 space-y-2">
              <li>• We respect your privacy and protect your personal information</li>
              <li>• All transactions are secure and encrypted</li>
              <li>• We do not share your information with third parties</li>
            </ul>
          </div>

          <!-- Prohibited Activities -->
          <div class="bg-gray-800/50 border border-gray-600/30 rounded-xl p-6">
            <h3 class="text-xl font-bold text-bdsm-gold mb-3">Prohibited Activities</h3>
            <ul class="text-gray-300 space-y-2">
              <li>• Sharing content with minors</li>
              <li>• Harassment or abusive behavior</li>
              <li>• Illegal activities or content</li>
              <li>• Attempting to circumvent age verification</li>
            </ul>
          </div>

          <!-- Legal Compliance -->
          <div class="bg-gray-800/50 border border-gray-600/30 rounded-xl p-6">
            <h3 class="text-xl font-bold text-bdsm-gold mb-3">Legal Compliance</h3>
            <ul class="text-gray-300 space-y-2">
              <li>• This service complies with all applicable laws</li>
              <li>• Age verification is required by law</li>
              <li>• Users must comply with local regulations</li>
            </ul>
          </div>
        </div>

        <!-- Contact Information -->
        <div class="bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-2xl p-8 mt-12 text-center">
          <h3 class="text-2xl font-bold text-bdsm-gold mb-4">Need Help?</h3>
          <p class="text-gray-300 mb-6">
            If you have questions about our terms or believe there's an error with age verification,
            please contact our support team.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              class="bg-bdsm-gold hover:bg-bdsm-gold/80 text-black font-bold py-3 px-6 rounded-xl transition-all duration-300"
              @click="goToContact"
            >
              Contact Support
            </button>
            <button
              class="btn-primary px-6 py-3 text-lg font-semibold rounded-lg bg-bdsm-gold text-bdsm-dark hover:bg-bdsm-gold/80 transition-all duration-300 transform hover:scale-105"
              @click="goBack"
            >
              Go Back
            </button>
          </div>
        </div>

        <!-- Footer Note -->
        <div class="text-center mt-12 text-gray-400 text-sm">
          <p>
            Last updated: {{ new Date().toLocaleDateString() }} | Luxury BDSM Hotel - Terms of
            Service
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TermsOfService',
  methods: {
    goToContact() {
      this.$router.push('/contact')
    },
    goBack() {
      this.$router.go(-1)
    },
  },
}
</script>

<style scoped>
/* Анимации */
.bg-gray-800\/50,
.bg-red-900\/30,
.bg-bdsm-dark\/50 {
  transition: all 0.3s ease;
}

.bg-gray-800\/50:hover,
.bg-red-900\/30:hover,
.bg-bdsm-dark\/50:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

/* Адаптивность */
@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }

  h1 {
    font-size: 2.5rem;
  }

  .space-y-8 > div {
    padding: 1rem;
  }
}
</style>
