<template>
  <div class="min-h-screen bg-bdsm-dark text-white">
    <!-- Hero Section -->
    <section class="py-20 px-4 bg-gradient-to-b from-bdsm-purple/20 to-bdsm-dark">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-4xl md:text-6xl font-elegant font-bold text-bdsm-gold mb-6">
          Cookie Policy
        </h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto">
          Learn how we use cookies and similar technologies to enhance your browsing experience.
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
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">What Are Cookies?</h2>
              <p class="text-gray-300 leading-relaxed">
                Cookies are small text files that are stored on your device (computer, tablet, or
                mobile phone) when you visit a website. They help websites remember information
                about your visit, such as your preferred language and other settings, which can make
                your next visit easier and the site more useful to you.
              </p>
            </div>

            <!-- How We Use Cookies -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                How We Use Cookies
              </h2>
              <p class="text-gray-300 leading-relaxed mb-4">
                Luxury BDSM Hotel uses cookies for several purposes:
              </p>
              <ul class="text-gray-300 space-y-2">
                <li>• To provide you with a better user experience</li>
                <li>• To remember your preferences and settings</li>
                <li>• To analyze how our website is used</li>
                <li>• To improve our services and website functionality</li>
                <li>• To provide personalized content and recommendations</li>
                <li>• To ensure security and prevent fraud</li>
              </ul>
            </div>

            <!-- Types of Cookies We Use -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Types of Cookies We Use
              </h2>

              <h3 class="text-xl font-semibold text-white mb-3">Essential Cookies</h3>
              <p class="text-gray-300 leading-relaxed mb-4">
                These cookies are necessary for the website to function properly. They enable basic
                functions like page navigation, access to secure areas, and form submissions. The
                website cannot function properly without these cookies.
              </p>
              <ul class="text-gray-300 space-y-2 mb-6">
                <li>• Session cookies for user authentication</li>
                <li>• Security cookies for fraud prevention</li>
                <li>• Load balancing cookies for performance</li>
              </ul>

              <h3 class="text-xl font-semibold text-white mb-3">Functional Cookies</h3>
              <p class="text-gray-300 leading-relaxed mb-4">
                These cookies enable enhanced functionality and personalization, such as remembering
                your language preferences, room preferences, and other settings.
              </p>
              <ul class="text-gray-300 space-y-2 mb-6">
                <li>• Language preference cookies</li>
                <li>• Room and booking preference cookies</li>
                <li>• User interface customization cookies</li>
              </ul>

              <h3 class="text-xl font-semibold text-white mb-3">Analytics Cookies</h3>
              <p class="text-gray-300 leading-relaxed mb-4">
                These cookies help us understand how visitors interact with our website by
                collecting and reporting information anonymously.
              </p>
              <ul class="text-gray-300 space-y-2 mb-6">
                <li>• Google Analytics cookies</li>
                <li>• Page view and session duration tracking</li>
                <li>• User behavior analysis cookies</li>
              </ul>

              <h3 class="text-xl font-semibold text-white mb-3">Marketing Cookies</h3>
              <p class="text-gray-300 leading-relaxed mb-4">
                These cookies are used to track visitors across websites to display relevant and
                engaging advertisements.
              </p>
              <ul class="text-gray-300 space-y-2">
                <li>• Social media integration cookies</li>
                <li>• Advertising platform cookies</li>
                <li>• Remarketing and retargeting cookies</li>
              </ul>
            </div>

            <!-- Third-Party Cookies -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Third-Party Cookies
              </h2>
              <p class="text-gray-300 leading-relaxed mb-4">
                Some cookies on our website are set by third-party services that we use to enhance
                functionality:
              </p>
              <ul class="text-gray-300 space-y-2">
                <li>
                  • <strong>Google Analytics:</strong> For website analytics and performance
                  monitoring
                </li>
                <li>• <strong>Stripe:</strong> For secure payment processing</li>
                <li>
                  • <strong>Social Media Platforms:</strong> For social media integration and
                  sharing
                </li>
                <li>
                  • <strong>Chat Services:</strong> For customer support and live chat functionality
                </li>
              </ul>
            </div>

            <!-- Cookie Duration -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Cookie Duration</h2>

              <h3 class="text-xl font-semibold text-white mb-3">Session Cookies</h3>
              <p class="text-gray-300 leading-relaxed mb-4">
                These cookies are temporary and are deleted when you close your browser. They are
                used to maintain your session while browsing our website.
              </p>

              <h3 class="text-xl font-semibold text-white mb-3">Persistent Cookies</h3>
              <p class="text-gray-300 leading-relaxed mb-4">
                These cookies remain on your device for a set period or until you delete them. They
                help us remember your preferences and provide a personalized experience.
              </p>

              <h3 class="text-xl font-semibold text-white mb-3">Third-Party Cookies</h3>
              <p class="text-gray-300 leading-relaxed">
                The duration of third-party cookies is determined by the respective third-party
                services and may vary.
              </p>
            </div>

            <!-- Managing Cookies -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Managing Your Cookie Preferences
              </h2>

              <h3 class="text-xl font-semibold text-white mb-3">Browser Settings</h3>
              <p class="text-gray-300 leading-relaxed mb-4">
                You can control and manage cookies through your browser settings. Most browsers
                allow you to:
              </p>
              <ul class="text-gray-300 space-y-2 mb-6">
                <li>• View and delete existing cookies</li>
                <li>• Block cookies from specific websites</li>
                <li>• Block all cookies</li>
                <li>• Set preferences for different types of cookies</li>
              </ul>

              <h3 class="text-xl font-semibold text-white mb-3">Cookie Consent</h3>
              <p class="text-gray-300 leading-relaxed mb-4">
                When you first visit our website, you'll see a cookie consent banner. You can:
              </p>
              <ul class="text-gray-300 space-y-2 mb-6">
                <li>• Accept all cookies</li>
                <li>• Accept only essential cookies</li>
                <li>• Customize your cookie preferences</li>
                <li>• Reject non-essential cookies</li>
              </ul>

              <h3 class="text-xl font-semibold text-white mb-3">Opt-Out Options</h3>
              <p class="text-gray-300 leading-relaxed">
                For third-party cookies, you can often opt out directly through the third-party
                service provider's website or settings.
              </p>
            </div>

            <!-- Impact of Disabling Cookies -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Impact of Disabling Cookies
              </h2>
              <p class="text-gray-300 leading-relaxed mb-4">
                While you can disable cookies, please note that:
              </p>
              <ul class="text-gray-300 space-y-2">
                <li>• Some website features may not work properly</li>
                <li>• Your preferences and settings may not be remembered</li>
                <li>• You may need to re-enter information on each visit</li>
                <li>• Some personalized content may not be available</li>
                <li>• Payment processing may be affected</li>
              </ul>
            </div>

            <!-- Updates to Policy -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">
                Updates to This Cookie Policy
              </h2>
              <p class="text-gray-300 leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in our
                practices or for other operational, legal, or regulatory reasons. We will notify you
                of any material changes by posting the updated policy on our website.
              </p>
            </div>

            <!-- Contact Information -->
            <div>
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">Contact Us</h2>
              <p class="text-gray-300 leading-relaxed mb-4">
                If you have any questions about our use of cookies or this Cookie Policy, please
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
              Need Help with Cookie Settings?
            </h2>
            <p class="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Our team is here to help you understand and manage your cookie preferences.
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
              <router-link to="/privacy" class="btn-secondary text-lg px-8 py-4">
                Privacy Policy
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
  name: 'CookiePolicy',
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
