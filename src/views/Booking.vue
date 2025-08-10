<template>
  <div class="pt-16">
    <!-- Header -->
    <section class="py-20 px-4 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="section-title">Book Your Room</h1>
        <p class="text-xl text-white mb-8">
          Reserve your private sanctuary and prepare for an unforgettable experience. 
          All bookings are completely confidential and secure.
        </p>
      </div>
    </section>

    <!-- Booking Form -->
    <section class="py-20 px-4">
      <div class="max-w-4xl mx-auto">
        <form @submit.prevent="handleBooking" class="space-y-8">
          <!-- Room Selection -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Choose Your Room</h2>
            <div class="grid md:grid-cols-2 gap-4">
              <div 
                v-for="room in rooms" 
                :key="room.id"
                @click="selectRoom(room)"
                class="border-2 rounded-lg p-4 cursor-pointer transition-all duration-300"
                :class="selectedRoom?.id === room.id 
                  ? 'border-bdsm-gold bg-bdsm-gold/10' 
                  : 'border-bdsm-gold/30 hover:border-bdsm-gold/60'"
              >
                <div class="flex items-center justify-between mb-2">
                  <h3 class="text-lg font-semibold text-white">{{ room.name }}</h3>
                  <span class="text-bdsm-gold font-bold">{{ room.price }}€</span>
                </div>
                <p class="text-sm text-gray-400 mb-2">{{ room.level }}</p>
                <p class="text-sm text-gray-300">{{ room.description }}</p>
              </div>
            </div>
          </div>

          <!-- Date and Time Selection -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Select Date & Duration</h2>
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label class="block text-white font-medium mb-2">Check-in Date</label>
                <input 
                  v-model="bookingData.checkIn" 
                  type="date" 
                  :min="minDate"
                  class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                  required
                >
              </div>
              <div>
                <label class="block text-white font-medium mb-2">Duration</label>
                <select 
                  v-model="bookingData.duration" 
                  class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                  required
                >
                  <option value="">Select duration</option>
                  <option value="2">2 hours - €{{ hourlyRate * 2 }}</option>
                  <option value="4">4 hours - €{{ hourlyRate * 4 }}</option>
                  <option value="6">6 hours - €{{ hourlyRate * 6 }}</option>
                  <option value="8">8 hours - €{{ hourlyRate * 8 }}</option>
                  <option value="24">Full night (24h) - €{{ selectedRoom?.price || 0 }}</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Guest Information -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Guest Information</h2>
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label class="block text-white font-medium mb-2">First Name</label>
                <input 
                  v-model="bookingData.firstName" 
                  type="text" 
                  class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                  required
                >
              </div>
              <div>
                <label class="block text-white font-medium mb-2">Last Name</label>
                <input 
                  v-model="bookingData.lastName" 
                  type="text" 
                  class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                  required
                >
              </div>
              <div>
                <label class="block text-white font-medium mb-2">Email</label>
                <input 
                  v-model="bookingData.email" 
                  type="email" 
                  class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                  required
                >
              </div>
              <div>
                <label class="block text-white font-medium mb-2">Phone</label>
                <input 
                  v-model="bookingData.phone" 
                  type="tel" 
                  class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                  required
                >
              </div>
            </div>
          </div>

          <!-- Special Requests -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Special Requests</h2>
            <textarea 
              v-model="bookingData.specialRequests" 
              rows="4" 
              placeholder="Any special requests or preferences..."
              class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none resize-none"
            ></textarea>
          </div>

          <!-- Payment Information -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Payment Information</h2>
            <div class="space-y-4">
              <div>
                <label class="block text-white font-medium mb-2">Card Number</label>
                <input 
                  v-model="paymentData.cardNumber" 
                  type="text" 
                  placeholder="1234 5678 9012 3456"
                  class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                  required
                >
              </div>
              <div class="grid md:grid-cols-3 gap-4">
                <div>
                  <label class="block text-white font-medium mb-2">Expiry Month</label>
                  <select 
                    v-model="paymentData.expiryMonth" 
                    class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                    required
                  >
                    <option value="">MM</option>
                    <option v-for="month in 12" :key="month" :value="month.toString().padStart(2, '0')">
                      {{ month.toString().padStart(2, '0') }}
                    </option>
                  </select>
                </div>
                <div>
                  <label class="block text-white font-medium mb-2">Expiry Year</label>
                  <select 
                    v-model="paymentData.expiryYear" 
                    class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                    required
                  >
                    <option value="">YYYY</option>
                    <option v-for="year in 10" :key="year" :value="(new Date().getFullYear() + year).toString()">
                      {{ new Date().getFullYear() + year }}
                    </option>
                  </select>
                </div>
                <div>
                  <label class="block text-white font-medium mb-2">CVV</label>
                  <input 
                    v-model="paymentData.cvv" 
                    type="text" 
                    placeholder="123"
                    maxlength="4"
                    class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none"
                    required
                  >
                </div>
              </div>
            </div>
          </div>

          <!-- Booking Summary -->
          <div class="card bg-bdsm-gold/10 border-bdsm-gold">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Booking Summary</h2>
            <div class="space-y-3 text-white">
              <div class="flex justify-between">
                <span>Room:</span>
                <span class="font-semibold">{{ selectedRoom?.name || 'Not selected' }}</span>
              </div>
              <div class="flex justify-between">
                <span>Duration:</span>
                <span class="font-semibold">{{ getDurationText() }}</span>
              </div>
              <div class="flex justify-between">
                <span>Check-in:</span>
                <span class="font-semibold">{{ formatDate(bookingData.checkIn) }}</span>
              </div>
              <div class="flex justify-between text-xl font-bold text-bdsm-gold border-t border-bdsm-gold/30 pt-3">
                <span>Total:</span>
                <span>€{{ calculateTotal() }}</span>
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="text-center">
            <button 
              type="submit" 
              :disabled="!isFormValid || isProcessing"
              class="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="isProcessing">Processing...</span>
              <span v-else>Confirm Booking</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Booking',
  props: {
    roomId: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      selectedRoom: null,
      isProcessing: false,
      rooms: [
        {
          id: 'fetish',
          name: 'Fetish Room',
          price: 150,
          level: 'Beginner',
          description: 'Perfect for curious couples and beginners',
          hourlyRate: 25
        },
        {
          id: 'midnight',
          name: 'Midnight',
          price: 250,
          level: 'Intermediate',
          description: 'Enhanced dungeon furniture and soundproofing',
          hourlyRate: 35
        },
        {
          id: 'fantasy',
          name: 'Fantasy Tale',
          price: 400,
          level: 'Advanced',
          description: 'Premium dungeon gear with jacuzzi',
          hourlyRate: 50
        },
        {
          id: 'last-wish',
          name: 'Last Wish',
          price: 600,
          level: 'Premium',
          description: 'Gothic design with VIP services',
          hourlyRate: 75
        },
        {
          id: 'luxury',
          name: 'Luxury Desire',
          price: 1200,
          level: 'Ultimate',
          description: 'Private floor with bespoke dungeon',
          hourlyRate: 100
        }
      ],
      bookingData: {
        checkIn: '',
        duration: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        specialRequests: ''
      },
      paymentData: {
        cardNumber: '',
        expiryMonth: '',
        expiryYear: '',
        cvv: ''
      }
    }
  },
  computed: {
    minDate() {
      const today = new Date()
      return today.toISOString().split('T')[0]
    },
    isFormValid() {
      return this.selectedRoom && 
             this.bookingData.checkIn && 
             this.bookingData.duration &&
             this.bookingData.firstName &&
             this.bookingData.lastName &&
             this.bookingData.email &&
             this.bookingData.phone &&
             this.paymentData.cardNumber &&
             this.paymentData.expiryMonth &&
             this.paymentData.expiryYear &&
             this.paymentData.cvv
    }
  },
  mounted() {
    if (this.roomId) {
      this.selectedRoom = this.rooms.find(room => room.id === this.roomId)
    }
  },
  methods: {
    selectRoom(room) {
      this.selectedRoom = room
      this.bookingData.duration = ''
    },
    getDurationText() {
      if (!this.bookingData.duration) return 'Not selected'
      if (this.bookingData.duration === '24') return 'Full night (24h)'
      return `${this.bookingData.duration} hours`
    },
    formatDate(date) {
      if (!date) return 'Not selected'
      return new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },
    calculateTotal() {
      if (!this.selectedRoom || !this.bookingData.duration) return 0
      if (this.bookingData.duration === '24') {
        return this.selectedRoom.price
      }
      return this.selectedRoom.hourlyRate * parseInt(this.bookingData.duration)
    },
    async handleBooking() {
      if (!this.isFormValid) return
      
      this.isProcessing = true
      
      try {
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000))
        
        // Show success message
        alert('Booking confirmed! You will receive a confirmation email shortly.')
        
        // Reset form
        this.resetForm()
        
      } catch (error) {
        alert('There was an error processing your booking. Please try again.')
      } finally {
        this.isProcessing = false
      }
    },
    resetForm() {
      this.selectedRoom = null
      this.bookingData = {
        checkIn: '',
        duration: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        specialRequests: ''
      }
      this.paymentData = {
        cardNumber: '',
        expiryMonth: '',
        expiryYear: '',
        cvv: ''
      }
    }
  }
}
</script> 