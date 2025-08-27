<template>
  <div class="pt-16 min-h-screen">
    <!-- Header -->
    <section
      class="py-20 px-4 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm"
    >
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="section-title">Contact Us</h1>
        <p class="text-xl text-white mb-8">
          Get in touch with our team. We're here to answer your questions and help you plan your
          perfect experience. All communications are completely confidential.
        </p>
      </div>
    </section>

    <!-- Contact Information -->
    <section class="py-20 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-16">
          <!-- Contact Form -->
          <div class="card">
            <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Send us a Message</h2>
            <form class="space-y-6" @submit.prevent="handleSubmit">
              <div class="grid md:grid-cols-2 gap-4">
                <div>
                  <input
                    id="name"
                    v-model="formData.name"
                    type="text"
                    class="w-full px-4 py-3 bg-bdsm-dark/30 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                    placeholder="First Name"
                    required
                  />
                </div>
                <div>
                  <input
                    id="contactLastName"
                    v-model="formData.lastName"
                    type="text"
                    name="lastName"
                    class="w-full px-4 py-3 bg-bdsm-dark/30 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                    placeholder="Last Name"
                    required
                  />
                </div>
              </div>

              <div>
                <input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  class="w-full px-4 py-3 bg-bdsm-dark/30 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                  placeholder="Email"
                  required
                />
              </div>

              <div>
                <input
                  id="phone"
                  v-model="formData.phone"
                  type="tel"
                  class="w-full px-4 py-3 bg-bdsm-dark/30 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                  placeholder="Phone (Optional)"
                />
              </div>

              <div>
                <select
                  id="contactSubject"
                  v-model="formData.subject"
                  name="subject"
                  class="w-full px-4 py-3 bg-bdsm-dark/30 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="booking">Booking Question</option>
                  <option value="room-info">Room Information</option>
                  <option value="special-request">Special Request</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <textarea
                  id="message"
                  v-model="formData.message"
                  rows="6"
                  class="w-full px-4 py-3 bg-bdsm-dark/30 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300 resize-none"
                  placeholder="Your message"
                  required
                ></textarea>
              </div>

              <div class="flex items-center">
                <input
                  id="newsletter"
                  v-model="formData.newsletter"
                  type="checkbox"
                  class="w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 rounded focus:ring-bdsm-gold focus:ring-2"
                />
                <label for="newsletter" class="ml-2 text-sm text-gray-300">
                  Subscribe to our newsletter for special offers and updates
                </label>
              </div>

              <button
                class="w-full btn-primary py-3 text-lg font-semibold rounded-lg bg-bdsm-gold text-bdsm-dark hover:bg-bdsm-gold/80 transition-all duration-300 transform hover:scale-105"
                @click="handleSubmit"
              >
                <span v-if="isSubmitting">Sending...</span>
                <span v-else>Send Message</span>
              </button>
            </form>
          </div>

          <!-- Contact Information -->
          <div class="space-y-8">
            <div class="card">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Get in Touch</h2>
              <div class="space-y-6">
                <div class="flex items-start space-x-4">
                  <div
                    class="w-10 h-10 bg-bdsm-gold rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    <svg
                      class="w-5 h-5 text-bdsm-dark"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-white mb-1">Phone</h3>
                    <p class="text-gray-300">+44 741 831 9369</p>
                    <p class="text-sm text-gray-400">Available 24/7 for urgent matters</p>
                  </div>
                </div>

                <div class="flex items-start space-x-4">
                  <div
                    class="w-10 h-10 bg-bdsm-gold rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    <svg
                      class="w-5 h-5 text-bdsm-dark"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-white mb-1">Email</h3>
                    <p class="text-gray-300">info@luxurybdsm.com</p>
                    <p class="text-sm text-gray-400">Response within 24 hours</p>
                  </div>
                </div>

                <div class="flex items-start space-x-4">
                  <div
                    class="w-10 h-10 bg-bdsm-gold rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    <svg
                      class="w-5 h-5 text-bdsm-dark"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      ></path>
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-white mb-1">Location</h3>
                    <p class="text-gray-300">18 Rue Visconti, 75006</p>
                    <p class="text-gray-300">Paris, France</p>
                    <p class="text-sm text-gray-400">Private entrance, discreet location</p>
                  </div>
                </div>

                <div class="flex items-start space-x-4">
                  <div
                    class="w-10 h-10 bg-bdsm-gold rounded-full flex items-center justify-center flex-shrink-0"
                  >
                    <svg
                      class="w-5 h-5 text-bdsm-dark"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-white mb-1">Business Hours</h3>
                    <p class="text-gray-300">24/7 Availability</p>
                    <p class="text-sm text-gray-400">Check-in/out available anytime</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- WhatsApp CTA -->
            <div
              class="card bg-gradient-to-r from-green-600/20 to-green-500/20 border-green-500/30"
            >
              <h3 class="text-2xl font-elegant font-bold text-green-400 mb-4">
                Quick Response via WhatsApp
              </h3>
              <p class="text-gray-300 mb-4">
                For immediate assistance or quick questions, message us on WhatsApp. We typically
                respond within minutes.
              </p>
              <a
                href="https://wa.me/447418319369"
                target="_blank"
                class="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
                  />
                </svg>
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-20 px-4 bg-gradient-to-r from-bdsm-purple/10 to-bdsm-red/10">
      <div class="max-w-4xl mx-auto">
        <h2 class="section-title text-center">Frequently Asked Questions</h2>

        <div class="space-y-4">
          <div class="card">
            <h3 class="text-xl font-semibold text-white mb-3">Is my privacy guaranteed?</h3>
            <p class="text-gray-300">
              Absolutely. We take privacy very seriously. All guest information is kept strictly
              confidential, and we never share details with third parties. Our staff signs strict
              confidentiality agreements.
            </p>
          </div>

          <div class="card">
            <h3 class="text-xl font-semibold text-white mb-3">What safety measures do you have?</h3>
            <p class="text-gray-300">
              All equipment is regularly inspected and sanitized. We have emergency protocols in
              place, and our staff is trained in safety procedures. Each room has emergency contact
              systems.
            </p>
          </div>

          <div class="card">
            <h3 class="text-xl font-semibold text-white mb-3">Can I bring my own equipment?</h3>
            <p class="text-gray-300">
              Yes, you're welcome to bring your own equipment. We also provide a wide selection of
              high-quality toys and gear for your use. All equipment is thoroughly cleaned between
              guests.
            </p>
          </div>

          <div class="card">
            <h3 class="text-xl font-semibold text-white mb-3">
              Do you offer professional services?
            </h3>
            <p class="text-gray-300">
              We can arrange for professional Dom/mes and other specialized services upon request.
              All professionals are vetted and experienced. Contact us for more information.
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { forceRestoreScroll } from '../utils/scrollManager.js'

export default {
  name: 'Contact',
  data() {
    return {
      isSubmitting: false,
      formData: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        newsletter: false,
      },
    }
  },
  mounted() {
    // Принудительно восстанавливаем скролл при загрузке страницы
    forceRestoreScroll()
    console.log('Contact page mounted, scroll restored')
  },
  methods: {
    async handleSubmit() {
      this.isSubmitting = true

      try {
        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 2000))

        // Show success message
        alert('Thank you for your message! We will get back to you within 24 hours.')

        // Reset form
        this.resetForm()
      } catch (error) {
        alert('There was an error sending your message. Please try again.')
      } finally {
        this.isSubmitting = false
      }
    },
    resetForm() {
      this.formData = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        newsletter: false,
      }
    },
  },
}
</script>

<style scoped>
/* Ensure proper scrolling */
.pt-16 {
  overflow-y: auto;
  height: auto;
}

/* Force scroll restoration */
:deep(body) {
  overflow: auto !important;
  height: auto !important;
}
</style>
