<template>
  <div class="min-h-screen bg-bdsm-dark pt-20">
    <div class="max-w-4xl mx-auto px-4 py-8">
      <!-- Success Message -->
      <div class="text-center mb-12">
        <div
          class="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <svg
            class="w-10 h-10 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h1 class="text-4xl font-elegant font-bold text-bdsm-gold mb-4">
          Certificate Purchased Successfully!
        </h1>
        <p class="text-xl text-gray-300">
          Your gift certificate has been sent to the recipient's email.
        </p>
      </div>

      <!-- Certificate Details -->
      <div class="mt-6 p-4 bg-bdsm-dark/50 rounded-lg border border-bdsm-gold/20">
        <h3 class="text-lg font-semibold text-bdsm-gold mb-3">Certificate Details</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <span class="text-bdsm-gold font-semibold">Type:</span>
            <span class="text-white ml-2 capitalize">{{ certificate.type }}</span>
          </div>
          <div>
            <span class="text-bdsm-gold font-semibold">Duration:</span>
            <span class="text-white ml-2">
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
          </div>
          <div v-if="certificate.type === 'adventure'">
            <span class="text-bdsm-gold font-semibold">Participants:</span>
            <span class="text-white ml-2">{{ certificate.maxParticipants }}</span>
          </div>
          <div v-if="certificate.type === 'adventure'">
            <span class="text-bdsm-gold font-semibold">Difficulty:</span>
            <span class="text-white ml-2 capitalize">{{ certificate.difficulty }}</span>
          </div>
          <div>
            <span class="text-bdsm-gold font-semibold">Price:</span>
            <span class="text-white ml-2">{{ certificate.price }}€</span>
          </div>
          <div>
            <span class="text-bdsm-gold font-semibold">Validity:</span>
            <span class="text-white ml-2">{{ certificate.validityDays }} days</span>
          </div>
        </div>
      </div>

      <!-- NFT Information -->
      <div class="mt-6 p-4 bg-bdsm-gold/10 rounded-lg border border-bdsm-gold/20">
        <h3 class="text-lg font-semibold text-bdsm-gold mb-3">Exclusive NFT Artwork</h3>
        <div class="flex items-center space-x-4">
          <img
            :src="certificate.nftImage"
            :alt="certificate.nftDescription"
            class="w-20 h-20 rounded-lg object-cover flex-shrink-0"
            loading="lazy"
          />
          <div class="flex-1 min-w-0">
            <p class="text-white font-medium truncate">{{ certificate.nftDescription }}</p>
            <p class="text-sm text-gray-400 mt-1 leading-tight">
              Your unique NFT has been generated and will be included with the certificate delivery.
            </p>
          </div>
        </div>
      </div>

      <!-- Next Steps -->
      <div class="bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-8 mb-8">
        <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">What Happens Next?</h2>

        <div class="space-y-6">
          <div class="flex items-start gap-4">
            <div
              class="w-8 h-8 bg-bdsm-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
            >
              <span class="text-bdsm-gold font-bold text-sm">1</span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-white mb-2">Certificate Delivered</h3>
              <p class="text-gray-300">
                The gift certificate has been sent to <strong>{{ recipientEmail }}</strong
                >. They will receive a beautifully designed certificate with redemption
                instructions.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div
              class="w-8 h-8 bg-bdsm-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
            >
              <span class="text-bdsm-gold font-bold text-sm">2</span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-white mb-2">Recipient Redeems</h3>
              <p class="text-gray-300">
                The recipient can use the certificate to book any available room within the next
                year. They'll need to provide the certificate number when making their reservation.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div
              class="w-8 h-8 bg-bdsm-gold/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
            >
              <span class="text-bdsm-gold font-bold text-sm">3</span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-white mb-2">Enjoy the Experience</h3>
              <p class="text-gray-300">
                Once booked, they can enjoy their BDSM experience in the room of their choice, with
                all the amenities and privacy our hotel provides.
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Important Notes -->
      <div class="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6 mb-8">
        <h3 class="text-lg font-semibold text-yellow-400 mb-3">Important Information</h3>
        <ul class="space-y-2 text-yellow-300/80 text-sm">
          <li>• Certificates are non-refundable and non-transferable</li>
          <li>• Valid for 1 year from purchase date</li>
          <li>• Subject to room availability</li>
          <li>• Cannot be combined with other promotions</li>
          <li>• Recipient must be 18+ years old</li>
        </ul>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          class="btn-primary px-6 py-3 text-lg font-semibold rounded-lg bg-bdsm-gold text-bdsm-dark hover:bg-bdsm-gold/80 transition-all duration-300 transform hover:scale-105"
          @click="downloadCertificate"
        >
          Download Certificate
        </button>
        <button
          class="btn-secondary px-6 py-3 text-lg font-semibold rounded-lg bg-transparent text-white border-2 border-white/30 hover:border-white/50 hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
          @click="goHome"
        >
          Return to Home
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { getCertificateById } from '../data/certificates.js'

export default {
  name: 'CertificateSuccess',
  data() {
    return {
      certificate: null,
      customHours: 0,
    }
  },
  computed: {
    certificateNumber() {
      return this.$route.params.certificateNumber
    },
    recipientName() {
      // In a real app, this would come from the purchase form
      return 'Recipient Name'
    },
    recipientEmail() {
      // In a real app, this would come from the purchase form
      return 'recipient@example.com'
    },
    deliveryStatus() {
      return 'Delivered'
    },
    validUntilDate() {
      const date = new Date()
      date.setFullYear(date.getFullYear() + 1)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    },
  },
  mounted() {
    const id = this.$route.params.id
    this.certificate = getCertificateById(id)

    if (id === 'custom-hours') {
      // Extract custom hours from URL or store
      this.customHours = 3 // Default fallback
    }

    if (!this.certificate) {
      this.$router.push('/certificates')
    }
  },
}
</script>
