<template>
  <div class="min-h-screen bg-bdsm-dark text-white">
    <!-- Hero Section -->
    <section class="py-20 px-4 bg-gradient-to-b from-bdsm-purple/20 to-bdsm-dark">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-4xl md:text-6xl font-elegant font-bold text-bdsm-gold mb-6">
          Privacy Policy
        </h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto">
          Your privacy and confidentiality are our top priorities. Learn how we protect your
          personal information.
        </p>
      </div>
    </section>

    <!-- Content Section -->
    <section class="py-16 px-4">
      <div class="max-w-4xl mx-auto">
        <div
          class="bg-black/40 backdrop-blur-md border border-bdsm-gold/30 rounded-2xl p-8 relative overflow-hidden"
        >
          <!-- Decorative corner elements -->
          <div
            class="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-bdsm-gold/40 rounded-tl-2xl"
          ></div>
          <div
            class="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-bdsm-gold/40 rounded-tr-2xl"
          ></div>
          <div
            class="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-bdsm-gold/40 rounded-bl-2xl"
          ></div>
          <div
            class="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-bdsm-gold/40 rounded-br-2xl"
          ></div>

          <div class="relative z-10 space-y-8">
            <!-- Last Updated -->
            <div class="text-center pb-6 border-b border-bdsm-gold/30">
              <p class="text-gray-400 text-sm">
                Last updated:
                {{
                  new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })
                }}
              </p>
            </div>

            <!-- Introduction -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Introduction</h2>
              <p class="text-gray-300 leading-relaxed">
                Luxury BDSM Hotel ("we," "our," or "us") is committed to protecting your privacy and
                ensuring the confidentiality of your personal information. This Privacy Policy
                explains how we collect, use, disclose, and safeguard your information when you
                visit our website, make reservations, or use our services.
              </p>
            </div>

            <!-- Information We Collect -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Information We Collect
              </h2>

              <h3 class="text-xl font-semibold text-white mb-3">Personal Information</h3>
              <ul class="text-gray-300 space-y-2 mb-4">
                <li>• Name and contact information (email, phone number)</li>
                <li>• Payment and billing information</li>
                <li>• Reservation details and preferences</li>
                <li>• Communication history with our team</li>
                <li>• Age verification information</li>
              </ul>

              <h3 class="text-xl font-semibold text-white mb-3">Technical Information</h3>
              <ul class="text-gray-300 space-y-2">
                <li>• IP address and device information</li>
                <li>• Browser type and version</li>
                <li>• Pages visited and time spent</li>
                <li>• Cookies and similar technologies</li>
              </ul>
            </div>

            <!-- How We Use Your Information -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                How We Use Your Information
              </h2>
              <p class="text-gray-300 leading-relaxed mb-4">
                We use your information for the following purposes:
              </p>
              <ul class="text-gray-300 space-y-2">
                <li>• Processing reservations and payments</li>
                <li>• Providing customer service and support</li>
                <li>• Sending important updates and confirmations</li>
                <li>• Improving our services and website</li>
                <li>• Ensuring compliance with legal obligations</li>
                <li>• Age verification and legal compliance</li>
              </ul>
            </div>

            <!-- Information Sharing -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Information Sharing
              </h2>
              <p class="text-gray-300 leading-relaxed mb-4">
                We do not sell, trade, or rent your personal information to third parties. We may
                share your information only in the following circumstances:
              </p>
              <ul class="text-gray-300 space-y-2">
                <li>• With your explicit consent</li>
                <li>• To process payments through secure payment processors</li>
                <li>• To comply with legal requirements or court orders</li>
                <li>• To protect our rights, property, or safety</li>
                <li>• With trusted service providers who assist in our operations</li>
              </ul>
            </div>

            <!-- Data Security -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Data Security</h2>
              <p class="text-gray-300 leading-relaxed">
                We implement industry-standard security measures to protect your personal
                information, including encryption, secure servers, and strict access controls.
                However, no method of transmission over the internet is 100% secure, and we cannot
                guarantee absolute security.
              </p>
            </div>

            <!-- Data Retention -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Data Retention</h2>
              <p class="text-gray-300 leading-relaxed">
                We retain your personal information only for as long as necessary to fulfill the
                purposes outlined in this Privacy Policy, comply with legal obligations, resolve
                disputes, and enforce our agreements.
              </p>
            </div>

            <!-- Your Rights -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Your Rights</h2>
              <p class="text-gray-300 leading-relaxed mb-4">You have the right to:</p>
              <ul class="text-gray-300 space-y-2">
                <li>• Access your personal information</li>
                <li>• Correct inaccurate information</li>
                <li>• Request deletion of your information</li>
                <li>• Object to processing of your information</li>
                <li>• Request data portability</li>
                <li>• Withdraw consent at any time</li>
              </ul>
            </div>

            <!-- Cookies -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Cookies and Tracking
              </h2>
              <p class="text-gray-300 leading-relaxed">
                We use cookies and similar technologies to enhance your browsing experience, analyze
                website traffic, and personalize content. You can control cookie settings through
                your browser preferences. For more information, please see our Cookie Policy.
              </p>
            </div>

            <!-- Third-Party Services -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Third-Party Services
              </h2>
              <p class="text-gray-300 leading-relaxed">
                Our website may contain links to third-party services, such as payment processors
                and social media platforms. We are not responsible for the privacy practices of
                these third parties. We encourage you to review their privacy policies.
              </p>
            </div>

            <!-- Age Verification -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Age Verification</h2>
              <p class="text-gray-300 leading-relaxed">
                Our services are intended for adults aged 18 and older. We collect and verify age
                information to ensure compliance with legal requirements and to protect minors from
                inappropriate content.
              </p>
            </div>

            <!-- International Transfers -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                International Data Transfers
              </h2>
              <p class="text-gray-300 leading-relaxed">
                Your information may be transferred to and processed in countries other than your
                own. We ensure that such transfers comply with applicable data protection laws and
                implement appropriate safeguards.
              </p>
            </div>

            <!-- Changes to Policy -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Changes to This Policy
              </h2>
              <p class="text-gray-300 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any
                changes by posting the new policy on this page and updating the "Last updated" date.
                Your continued use of our services after any changes constitutes acceptance of the
                updated policy.
              </p>
            </div>

            <!-- Contact Information -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Contact Us</h2>
              <p class="text-gray-300 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy or our privacy practices, please
                contact us:
              </p>
              <div class="bg-black/20 rounded-lg p-4 space-y-2">
                <p class="text-gray-300"><strong>Email:</strong> privacy@luxurybdsm.com</p>
                <p class="text-gray-300"><strong>Phone:</strong> +34 611 234 567</p>
                <p class="text-gray-300">
                  <strong>Address:</strong> Calle de Arturo Soria 123, 28043 Madrid, España
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 px-4">
      <div class="max-w-4xl mx-auto text-center">
        <div
          class="bg-gradient-to-r from-bdsm-purple/30 to-bdsm-red/30 backdrop-blur-sm rounded-2xl p-8 relative overflow-hidden"
        >
          <!-- Decorative background elements -->
          <div class="absolute inset-0 opacity-10">
            <div
              class="absolute top-10 left-10 w-32 h-32 bg-bdsm-gold/20 rounded-full blur-xl"
            ></div>
            <div
              class="absolute bottom-10 right-10 w-24 h-24 bg-bdsm-purple/30 rounded-full blur-xl"
            ></div>
            <div
              class="absolute top-1/2 left-1/4 w-16 h-16 bg-bdsm-red/20 rounded-full blur-lg"
            ></div>
          </div>

          <div class="relative z-10">
            <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-4">
              Questions About Privacy?
            </h2>
            <p class="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              We're committed to transparency and protecting your privacy. Contact us if you need
              any clarification.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <router-link
                to="/contact"
                class="btn-primary text-lg px-8 py-4 relative group overflow-hidden"
              >
                <!-- Hover effect background -->
                <div
                  class="absolute inset-0 bg-gradient-to-r from-bdsm-gold via-yellow-400 to-bdsm-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                ></div>
                <span class="relative z-10">Contact Support</span>
              </router-link>
              <button
                class="btn-primary px-6 py-3 text-lg font-semibold rounded-lg bg-bdsm-gold text-bdsm-dark hover:bg-bdsm-gold/80 transition-all duration-300 transform hover:scale-105"
                @click="goBack"
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'PrivacyPolicy',
  mounted() {
    // Scroll to top when component mounts
    window.scrollTo(0, 0)
  },
  methods: {
    goBack() {
      this.$router.push('/')
    },
  },
}
</script>

<style scoped>
.btn-primary {
  @apply bg-bdsm-gold text-bdsm-dark font-semibold px-6 py-3 rounded-lg hover:bg-yellow-400 transition-all duration-300 transform hover:scale-105;
}

.btn-secondary {
  @apply bg-transparent border-2 border-bdsm-gold text-bdsm-gold font-semibold px-6 py-3 rounded-lg hover:bg-bdsm-gold hover:text-bdsm-dark transition-all duration-300 transform hover:scale-105;
}
</style>
