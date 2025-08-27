<template>
  <div class="min-h-screen bg-bdsm-dark pt-20">
    <div class="max-w-4xl mx-auto px-4 py-8">
      <!-- Back Button -->
      <div class="mb-8">
        <button
          class="btn-secondary px-6 py-3 text-lg font-semibold rounded-lg bg-transparent text-white border-2 border-white/30 hover:border-white/50 hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
          @click="goBack"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Certificates
        </button>
      </div>

      <!-- Certificate Summary -->
      <div v-if="certificate" class="bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-6 mb-8">
        <div class="flex items-start gap-6">
          <img
            :src="certificate.image"
            :alt="certificate.name"
            class="w-24 h-24 object-cover rounded-lg"
            loading="lazy"
          />
          <div class="flex-1">
            <h1 class="text-2xl font-elegant font-bold text-bdsm-gold mb-2">
              {{ certificate.name }}
            </h1>
            <p class="text-gray-300 mb-3">{{ certificate.description }}</p>
            <div class="flex items-center gap-4 mb-3">
              <span class="text-lg text-white">
                {{
                  certificate.type === 'custom'
                    ? `${customHours} hours`
                    : certificate.type === 'night'
                      ? '1 night'
                      : certificate.type === 'adventure'
                        ? certificate.questDuration
                        : `${certificate.hours}h`
                }}
              </span>
              <div>
                <div v-if="certificate.discount > 0" class="text-sm text-gray-400 line-through">
                  {{ certificate.originalPrice }}€
                </div>
                <span class="text-2xl font-bold text-bdsm-gold">
                  {{
                    certificate.type === 'custom'
                      ? `${customHours * certificate.price}€`
                      : `${certificate.price}€`
                  }}
                </span>
                <span
                  v-if="certificate.discount > 0"
                  class="ml-2 text-sm text-red-400 font-semibold"
                >
                  (-{{ certificate.discount }}%)
                </span>
              </div>
            </div>

            <!-- Adventure-specific info -->
            <div
              v-if="certificate.type === 'adventure'"
              class="mb-4 p-3 bg-gradient-to-r from-bdsm-gold/20 to-purple-500/20 rounded-lg border border-bdsm-gold/30"
            >
              <div class="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span class="text-bdsm-gold font-semibold">Duration:</span>
                  <span class="text-white ml-2">{{ certificate.questDuration }}</span>
                </div>
                <div>
                  <span class="text-bdsm-gold font-semibold">Participants:</span>
                  <span class="text-white ml-2">{{ certificate.maxParticipants }}</span>
                </div>
                <div>
                  <span class="text-bdsm-gold font-semibold">Difficulty:</span>
                  <span class="text-white ml-2 capitalize">{{ certificate.difficulty }}</span>
                </div>
                <div>
                  <span class="text-bdsm-gold font-semibold">Category:</span>
                  <span class="text-white ml-2 capitalize">{{ certificate.category }}</span>
                </div>
              </div>
            </div>

            <!-- NFT Preview -->
            <div v-if="certificate && certificate.nftImage" class="bg-bdsm-gold/10 rounded-lg border border-bdsm-gold/20 p-3">
              <div class="flex items-center space-x-3">
                <img
                  :src="certificate.nftImage"
                  :alt="certificate.nftDescription"
                  class="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                  loading="lazy"
                />
                <div class="flex-1 min-w-0">
                  <p class="text-sm text-bdsm-gold font-semibold">Exclusive NFT Included</p>
                  <p class="text-xs text-gray-400 leading-tight">
                    {{ certificate.nftDescription }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Purchase Form -->
      <div class="bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-8">
        <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Purchase Details</h2>

        <form class="space-y-6" @submit.prevent="handleSubmit">
          <!-- Buyer Information -->
          <div>
            <h3 class="text-lg font-semibold text-white mb-4">Your Information</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">First Name *</label>
                <input
                  v-model="form.buyerFirstName"
                  type="text"
                  required
                  class="input-field w-full"
                  placeholder="Your first name"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Last Name *</label>
                <input
                  v-model="form.buyerLastName"
                  type="text"
                  required
                  class="input-field w-full"
                  placeholder="Your last name"
                />
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                <input
                  v-model="form.buyerEmail"
                  type="email"
                  required
                  class="input-field w-full"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
          </div>

          <!-- Recipient Information -->
          <div>
            <h3 class="text-lg font-semibold text-white mb-4">Recipient Information</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">First Name *</label>
                <input
                  v-model="form.recipientFirstName"
                  type="text"
                  required
                  class="input-field w-full"
                  placeholder="Recipient's first name"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Last Name *</label>
                <input
                  v-model="form.recipientLastName"
                  type="text"
                  required
                  class="input-field w-full"
                  placeholder="Recipient's last name"
                />
              </div>
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                <input
                  v-model="form.recipientEmail"
                  type="email"
                  required
                  class="input-field w-full"
                  placeholder="recipient.email@example.com"
                />
              </div>
            </div>
          </div>

          <!-- Personal Message -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Personal Message</label>
            <textarea
              v-model="form.personalMessage"
              rows="4"
              class="input-field w-full resize-none"
              placeholder="Write a personal message for the recipient..."
              maxlength="500"
            ></textarea>
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ form.personalMessage.length }}/500
            </div>
          </div>

          <!-- Delivery Options -->
          <div>
            <h3 class="text-lg font-semibold text-white mb-4">Delivery Options</h3>
            <div class="space-y-3">
              <label class="flex items-center">
                <input
                  v-model="form.deliveryType"
                  type="radio"
                  value="immediate"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                />
                <span class="text-white">Send immediately</span>
              </label>
              <label class="flex items-center">
                <input
                  v-model="form.deliveryType"
                  type="radio"
                  value="scheduled"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                />
                <span class="text-white">Schedule for later</span>
              </label>
            </div>

            <div v-if="form.deliveryType === 'scheduled'" class="mt-4">
              <label class="block text-sm font-medium text-gray-300 mb-2">Delivery Date</label>
              <input
                v-model="form.deliveryDate"
                type="datetime-local"
                class="input-field w-full"
                :min="minDeliveryDate"
              />
            </div>
          </div>

          <!-- Additional Services for Adventure Certificates -->
          <div v-if="certificate.type === 'adventure'" class="space-y-4">
            <h3 class="text-lg font-semibold text-white mb-4">Additional Services</h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label
                class="flex items-center p-3 bg-bdsm-dark/30 rounded-lg border border-bdsm-gold/20 hover:border-bdsm-gold/40 transition-colors"
              >
                <input
                  v-model="form.additionalServices"
                  type="checkbox"
                  value="champagne"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                  :disabled="!certificate.includesChampagne"
                />
                <div class="flex-1">
                  <div class="flex items-center">
                    <span class="text-2xl mr-2">🍾</span>
                    <span class="text-white font-medium">Champagne Service</span>
                  </div>
                  <p class="text-sm text-gray-400 mt-1">Premium champagne included</p>
                  <div v-if="!certificate.includesChampagne" class="text-xs text-red-400 mt-1">
                    Not available for this certificate
                  </div>
                </div>
              </label>

              <label
                class="flex items-center p-3 bg-bdsm-dark/30 rounded-lg border border-bdsm-gold/20 hover:border-bdsm-gold/40 transition-colors"
              >
                <input
                  v-model="form.additionalServices"
                  type="checkbox"
                  value="photoSession"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                  :disabled="!certificate.includesPhotoSession"
                />
                <div class="flex-1">
                  <div class="flex items-center">
                    <span class="text-2xl mr-2">📸</span>
                    <span class="text-white font-medium">Photo Session</span>
                  </div>
                  <p class="text-sm text-gray-400 mt-1">Professional photos included</p>
                  <div v-if="!certificate.includesPhotoSession" class="text-xs text-red-400 mt-1">
                    Not available for this certificate
                  </div>
                </div>
              </label>

              <label
                class="flex items-center p-3 bg-bdsm-dark/30 rounded-lg border border-bdsm-gold/20 hover:border-bdsm-gold/40 transition-colors"
              >
                <input
                  v-model="form.additionalServices"
                  type="checkbox"
                  value="consultation"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                  :disabled="!certificate.includesGameMaster"
                />
                <div class="flex-1">
                  <div class="flex items-center">
                    <span class="text-2xl mr-2">👥</span>
                    <span class="text-white font-medium">Personal Consultation</span>
                  </div>
                  <p class="text-sm text-gray-400 mt-1">One-on-one planning session</p>
                  <div v-if="!certificate.includesGameMaster" class="text-xs text-red-400 mt-1">
                    Not available for this certificate
                  </div>
                </div>
              </label>

              <label
                class="flex items-center p-3 bg-bdsm-dark/30 rounded-lg border border-bdsm-gold/20 hover:border-bdsm-gold/40 transition-colors"
              >
                <input
                  v-model="form.additionalServices"
                  type="checkbox"
                  value="premiumEquipment"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                  :disabled="!certificate.includesEquipment"
                />
                <div class="flex-1">
                  <div class="flex items-center">
                    <span class="text-2xl mr-2">🎯</span>
                    <span class="text-white font-medium">Premium Equipment</span>
                  </div>
                  <p class="text-sm text-gray-400 mt-1">High-end BDSM equipment</p>
                  <div v-if="!certificate.includesEquipment" class="text-xs text-red-400 mt-1">
                    Not available for this certificate
                  </div>
                </div>
              </label>
            </div>

            <!-- WhatsApp Contact Button -->
            <div class="mt-6 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
              <div class="text-center">
                <h4 class="text-lg font-semibold text-green-400 mb-3">
                  Questions about your quest?
                </h4>
                <p class="text-sm text-gray-300 mb-4">
                  Our professional game masters are here to help you plan the perfect experience.
                </p>
                <a
                  href="https://wa.me/447418319369?text=Hi! I have questions about the Unique Adventure quest certificate. Can you help me?"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
                >
                  <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
                    />
                  </svg>
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <!-- Terms -->
          <div class="flex items-start">
            <input
              v-model="form.acceptTerms"
              type="checkbox"
              required
              class="mt-1 mr-3 text-bdsm-gold focus:ring-bdsm-gold"
            />
            <label class="text-sm text-gray-300">
              I agree to the
              <a href="/about" class="text-bdsm-gold hover:underline">Terms of Service</a> and
              <a href="/about" class="text-bdsm-gold hover:underline">Privacy Policy</a>. I
              understand that this certificate is non-refundable and valid for 1 year.
            </label>
          </div>

          <!-- Selected Services Summary -->
          <div
            v-if="certificate.type === 'adventure' && form.additionalServices.length > 0"
            class="p-4 bg-bdsm-gold/10 rounded-lg border border-bdsm-gold/20"
          >
            <h4 class="text-lg font-semibold text-bdsm-gold mb-3">Selected Additional Services:</h4>
            <ul class="space-y-2">
              <li
                v-for="service in form.additionalServices"
                :key="service"
                class="flex items-center text-white"
              >
                <svg class="w-4 h-4 text-bdsm-gold mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                {{ getServiceName(service) }}
              </li>
            </ul>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="isProcessing"
            class="w-full btn-primary py-3 text-lg font-semibold rounded-lg bg-bdsm-gold text-bdsm-dark hover:bg-bdsm-gold/80 transition-all duration-300 transform hover:scale-105"
            @click="handleSubmit"
          >
            <span v-if="isProcessing" class="flex items-center justify-center">
              <svg
                class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Processing...
            </span>
            <span v-else>
              Purchase Certificate -
              {{
                certificate.type === 'custom'
                  ? `${customHours * certificate.price}€`
                  : `${certificate.price}€`
              }}
            </span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { getCertificateById } from '../data/certificates.js'

export default {
  name: 'CertificatePurchase',
  data() {
    return {
      certificate: null,
      customHours: 0,
      isProcessing: false,
      form: {
        buyerFirstName: '',
        buyerLastName: '',
        buyerEmail: '',
        recipientFirstName: '',
        recipientLastName: '',
        recipientEmail: '',
        personalMessage: '',
        deliveryType: 'immediate',
        deliveryDate: '',
        acceptTerms: false,
        additionalServices: [],
      },
    }
  },
  computed: {
    minDeliveryDate() {
      const now = new Date()
      now.setMinutes(now.getMinutes() + 30) // Minimum 30 minutes from now
      return now.toISOString().slice(0, 16)
    },
  },
  async mounted() {
    const id = this.$route.params.id
    this.certificate = getCertificateById(id)

    if (id === 'custom-hours') {
      this.customHours = parseInt(this.$route.query.hours) || 3
    }

    if (!this.certificate) {
      this.$router.push('/certificates')
    }
  },
  methods: {
    async handlePurchase() {
      this.isProcessing = true

      try {
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000))

        // Simulate sending certificate email
        await this.sendCertificateEmail()

        // Show success and redirect
        this.$router.push({
          name: 'CertificateSuccess',
          params: {
            id: this.certificate.id,
            certificateNumber: this.generateCertificateNumber(),
          },
        })
      } catch (error) {
        console.error('Purchase error:', error)
        alert('There was an error processing your purchase. Please try again.')
      } finally {
        this.isProcessing = false
      }
    },

    async sendCertificateEmail() {
      // In a real app, this would send via EmailJS or backend API
      console.log('Sending certificate email to:', this.form.recipientEmail)

      // Simulate email sending
      await new Promise(resolve => setTimeout(resolve, 1000))
    },

    generateCertificateNumber() {
      return (
        'CERT-' +
        Date.now().toString(36).toUpperCase() +
        '-' +
        Math.random().toString(36).substr(2, 5).toUpperCase()
      )
    },

    getServiceName(service) {
      switch (service) {
        case 'champagne':
          return 'Champagne Service'
        case 'photoSession':
          return 'Photo Session'
        case 'consultation':
          return 'Personal Consultation'
        case 'premiumEquipment':
          return 'Premium Equipment'
        default:
          return service
      }
    },
    goBack() {
      this.$router.go(-1)
    },
  },
}
</script>
