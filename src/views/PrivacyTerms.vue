<template>
  <div class="pt-16 min-h-screen">
    <!-- Header -->
    <section
      class="py-20 px-4 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm"
    >
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="section-title">Privacy & Terms</h1>
        <p class="text-xl text-white mb-8">
          Your privacy is our absolute priority. We take data protection and confidentiality extremely seriously.
        </p>
      </div>
    </section>

    <!-- Privacy Commitment -->
    <section class="py-20 px-4">
      <div class="max-w-4xl mx-auto">
        <div class="card mb-12">
          <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Our Privacy Commitment</h2>
          <div class="space-y-6 text-gray-300">
            <p class="text-lg leading-relaxed">
              At Luxury BDSM Hotel, we understand that privacy and discretion are not just preferences—they are fundamental requirements for our guests. We have implemented the most stringent privacy measures to ensure your complete anonymity and data security.
            </p>
            
            <div class="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
              <h3 class="text-xl font-semibold text-red-400 mb-3">🚫 What We DO NOT Collect or Store:</h3>
              <ul class="space-y-2 text-red-200">
                <li>• Personal identification documents or copies</li>
                <li>• Credit card information (processed securely by third-party providers)</li>
                <li>• Guest names or personal details</li>
                <li>• Phone numbers or contact information</li>
                <li>• Email addresses (unless explicitly provided for communication)</li>
                <li>• Booking history or preferences</li>
                <li>• Payment transaction details</li>
                <li>• Any personal or intimate information</li>
                <li>• Photos or recordings of guests</li>
                <li>• GPS location data or tracking information</li>
              </ul>
            </div>

            <div class="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
              <h3 class="text-xl font-semibold text-green-400 mb-3">✅ What We DO Provide:</h3>
              <ul class="space-y-2 text-green-200">
                <li>• Complete anonymity during your stay</li>
                <li>• Secure, private access to all facilities</li>
                <li>• Professional, discreet staff trained in confidentiality</li>
                <li>• Cash payment options for maximum privacy</li>
                <li>• No registration or check-in requirements</li>
                <li>• Private parking with no surveillance</li>
                <li>• Soundproofed rooms for complete discretion</li>
              </ul>
            </div>

            <h3 class="text-2xl font-semibold text-white mt-8 mb-4">Data Protection Measures</h3>
            <p class="leading-relaxed">
              Our facility operates on a strict "no-data" principle. We do not maintain guest databases, customer profiles, or any form of personal information storage. Our booking system operates through secure, anonymous channels that do not require personal identification.
            </p>

            <h3 class="text-2xl font-semibold text-white mt-8 mb-4">Staff Confidentiality</h3>
            <p class="leading-relaxed">
              All our staff members sign comprehensive confidentiality agreements and undergo regular privacy training. They are strictly prohibited from discussing guests, taking photos, or sharing any information about our clients. Violation of these policies results in immediate termination.
            </p>

            <h3 class="text-2xl font-semibold text-white mt-8 mb-4">Physical Security</h3>
            <p class="leading-relaxed">
              Our facility features advanced security systems that protect your privacy without compromising your anonymity. We use state-of-the-art access control that doesn't require personal identification, and all security footage is automatically deleted within 24 hours.
            </p>

            <h3 class="text-2xl font-semibold text-white mt-8 mb-4">Legal Compliance</h3>
            <p class="leading-relaxed">
              We operate in full compliance with international privacy laws and regulations. Our privacy practices exceed the requirements of GDPR, CCPA, and other privacy frameworks. We maintain no records that could be subpoenaed or accessed by third parties.
            </p>
          </div>
        </div>

        <!-- Terms of Service -->
        <div class="card">
          <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Terms of Service</h2>
          <div class="space-y-6 text-gray-300">
            <h3 class="text-xl font-semibold text-white">General Terms</h3>
            <p class="leading-relaxed">
              By using our services, you agree to respect the privacy and discretion of other guests. Any violation of our privacy policies may result in immediate expulsion and permanent ban from our facility.
            </p>

            <h3 class="text-xl font-semibold text-white">Age Verification</h3>
            <p class="leading-relaxed">
              All guests must be 18 years or older. We reserve the right to verify age through appropriate means while maintaining your privacy and anonymity.
            </p>

            <h3 class="text-xl font-semibold text-white">Safety and Conduct</h3>
            <p class="leading-relaxed">
              While we maintain complete privacy, we do not tolerate illegal activities, harassment, or unsafe behavior. Our staff is trained to handle emergency situations while maintaining guest confidentiality.
            </p>

            <h3 class="text-xl font-semibold text-white">Liability</h3>
            <p class="leading-relaxed">
              Luxury BDSM Hotel is not liable for any personal items, equipment, or activities that occur during your stay. Guests use our facilities at their own risk and discretion.
            </p>

            <h3 class="text-xl font-semibold text-white">Changes to Terms</h3>
            <p class="leading-relaxed">
              We reserve the right to modify these terms at any time. Changes will be posted on our website, and continued use of our services constitutes acceptance of updated terms.
            </p>
          </div>
        </div>

        <!-- Contact for Questions -->
        <div class="card bg-gradient-to-r from-bdsm-purple/20 to-bdsm-red/20 border-bdsm-gold/30 mt-8 text-center">
          <h3 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Questions About Privacy?</h3>
          <p class="text-gray-300 mb-4">
            If you have any questions about our privacy practices or terms of service, please contact us through our secure channels.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <router-link
              to="/contact"
              class="inline-flex items-center justify-center px-6 py-3 bg-bdsm-gold text-bdsm-dark font-semibold rounded-lg hover:bg-bdsm-gold/80 transition-all duration-300"
            >
              Contact Us
            </router-link>
            <a
              href="https://wa.me/447418319369?text=Hi! I have questions about your privacy policies and data protection measures."
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-300"
            >
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.87 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'PrivacyTerms',
  mounted() {
    // Force restore scroll for mobile navigation
    import('../utils/scrollManager.js').then(({ forceRestoreScroll }) => {
      forceRestoreScroll();
    });
  }
}
</script>

<style scoped>
.card {
  @apply bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-8;
}

.section-title {
  @apply text-4xl md:text-5xl font-elegant font-bold text-white mb-4 shadow-thin;
}

.shadow-thin {
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
}
</style> 