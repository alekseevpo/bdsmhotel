<template>
  <div class="pt-16">
    <!-- Room Header -->
    <section class="py-20 px-4 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Room Image Gallery -->
          <div class="relative">
            <div class="room-gallery">
              <div class="main-image mb-4 relative overflow-hidden rounded-xl border border-bdsm-gold/20">
                <img
                  v-if="room.image && !room._imageError"
                  :src="room.image"
                  :alt="`${room.name} photo`"
                  class="w-full h-80 object-cover"
                  @error="room._imageError = true"
                />
                <RoomImages v-else :room-id="room.id" />
              </div>
              <div class="thumbnail-grid grid grid-cols-4 gap-2">
                <div 
                  v-for="(image, index) in room.gallery" 
                  :key="index"
                  @click="currentImageIndex = index"
                  :class="['thumbnail cursor-pointer transition-all duration-300', 
                    currentImageIndex === index ? 'ring-2 ring-bdsm-gold' : 'opacity-70 hover:opacity-100']"
                >
                  <RoomImages :room-id="room.id" :variant="image.variant" />
                </div>
              </div>
            </div>
          </div>

          <!-- Room Info -->
          <div>
            <div class="flex items-center justify-between mb-4">
              <span :class="`badge badge-${room.level}`">{{ room.level }}</span>
              <div class="flex items-center space-x-2 text-bdsm-gold">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
                <span class="font-semibold">{{ room.rating }}/5</span>
              </div>
            </div>
            
            <h1 class="text-5xl md:text-6xl font-elegant font-bold text-bdsm-gold mb-6">
              {{ room.name }}
            </h1>
            <p class="text-xl text-white mb-6 leading-relaxed">
              {{ room.description }}
            </p>
            
            <!-- Pricing -->
            <div class="bg-bdsm-dark/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-bdsm-gold/30">
              <h3 class="text-lg font-semibold text-white mb-4">Pricing Options</h3>
              <div class="grid grid-cols-2 gap-4">
                <div class="text-center p-4 bg-bdsm-purple/20 rounded-lg">
                  <div class="text-3xl font-bold text-bdsm-gold">{{ room.pricePerNight }}€</div>
                  <div class="text-gray-400 text-sm">per night</div>
                  <div class="text-xs text-bdsm-gold/70 mt-1">24 hours access</div>
                </div>
                <div class="text-center p-4 bg-bdsm-red/20 rounded-lg">
                  <div class="text-3xl font-bold text-bdsm-gold">{{ room.pricePerHour }}€</div>
                  <div class="text-gray-400 text-sm">per hour</div>
                  <div class="text-xs text-bdsm-gold/70 mt-1">minimum 2 hours</div>
                </div>
              </div>
            </div>
            
            <!-- Features -->
            <div class="flex flex-wrap gap-2 mb-6">
              <span 
                v-for="feature in room.features" 
                :key="feature"
                class="px-3 py-1 bg-bdsm-gold/20 text-bdsm-gold rounded-full text-sm border border-bdsm-gold/30"
              >
                {{ feature }}
              </span>
            </div>
            
            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <router-link 
                :to="`/booking?room=${room.id}`" 
                class="btn-primary text-center"
              >
                Book Now
              </router-link>
              <button 
                @click="showAvailability = !showAvailability"
                class="btn-secondary"
              >
                Check Availability
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Availability Calendar -->
    <section v-if="showAvailability" class="py-12 px-4 bg-bdsm-dark/30">
      <div class="max-w-4xl mx-auto">
        <div class="card">
          <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Room Availability</h2>
          <div class="calendar-grid">
            <!-- Calendar implementation will go here -->
            <div class="text-center text-gray-400 py-8">
              <svg class="w-16 h-16 mx-auto mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
              <p>Calendar integration coming soon...</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Room Details -->
    <section class="py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-3 gap-12">
          <!-- Main Content -->
          <div class="lg:col-span-2 space-y-12">
            <!-- Description -->
            <div class="card">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Room Description</h2>
              <div class="prose prose-invert max-w-none">
                <p class="text-gray-300 leading-relaxed mb-4">
                  {{ room.fullDescription }}
                </p>
                <p class="text-gray-300 leading-relaxed">
                  Each room is meticulously designed to provide the perfect balance of comfort, safety, and excitement. 
                  All equipment is regularly sanitized and inspected to ensure your safety and satisfaction.
                </p>
              </div>
            </div>

            <!-- Amenities -->
            <div class="card">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Amenities & Equipment</h2>
              <div class="grid md:grid-cols-2 gap-6">
                <div v-for="(amenities, category) in room.amenities" :key="category">
                  <h3 class="text-xl font-semibold text-white mb-4">{{ category }}</h3>
                  <ul class="space-y-2">
                    <li 
                      v-for="amenity in amenities" 
                      :key="amenity"
                      class="flex items-center space-x-3 text-gray-300"
                    >
                      <div class="w-2 h-2 bg-bdsm-gold rounded-full"></div>
                      <span>{{ amenity }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Safety & Rules -->
            <div class="card">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Safety & House Rules</h2>
              <div class="space-y-4">
                <div class="flex items-start space-x-4">
                  <div class="w-8 h-8 bg-bdsm-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg class="w-4 h-4 text-bdsm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-white mb-2">Safety First</h3>
                    <p class="text-gray-300">
                      All equipment is regularly inspected and sanitized. Emergency protocols are in place, 
                      and our staff is trained in safety procedures.
                    </p>
                  </div>
                </div>
                
                <div class="flex items-start space-x-4">
                  <div class="w-8 h-8 bg-bdsm-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg class="w-4 h-4 text-bdsm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-white mb-2">House Rules</h3>
                    <p class="text-gray-300">
                      Respect the equipment and facilities. No smoking in rooms. Clean up after use. 
                      Follow all safety guidelines provided by our staff.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Reviews -->
            <div class="card">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Guest Reviews</h2>
              <div class="space-y-6">
                <div v-for="review in room.reviews" :key="review.id" class="border-b border-bdsm-gold/20 pb-6 last:border-b-0">
                  <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center space-x-3">
                      <div class="w-10 h-10 bg-bdsm-gold rounded-full flex items-center justify-center">
                        <span class="text-bdsm-dark font-bold">{{ review.author.charAt(0) }}</span>
                      </div>
                      <div>
                        <div class="font-semibold text-white">{{ review.author }}</div>
                        <div class="flex items-center space-x-1">
                          <svg 
                            v-for="star in 5" 
                            :key="star"
                            :class="['w-4 h-4', star <= review.rating ? 'text-bdsm-gold fill-current' : 'text-gray-600']"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div class="text-sm text-gray-400">{{ formatDate(review.date) }}</div>
                  </div>
                  <p class="text-gray-300">{{ review.comment }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6">
            <!-- Quick Info -->
            <div class="card">
              <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">Quick Info</h3>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-gray-400">Room Size:</span>
                  <span class="text-white">{{ room.size }} m²</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Max Guests:</span>
                  <span class="text-white">{{ room.maxGuests }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Floor:</span>
                  <span class="text-white">{{ room.floor }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Room Number:</span>
                  <span class="text-white">{{ room.roomNumber }}</span>
                </div>
              </div>
            </div>

            <!-- Policies -->
            <div class="card">
              <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">Policies</h3>
              <div class="space-y-3 text-sm">
                <div class="flex items-center space-x-2">
                  <svg class="w-4 h-4 text-bdsm-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-gray-300">Check-in: 2:00 PM</span>
                </div>
                <div class="flex items-center space-x-2">
                  <svg class="w-4 h-4 text-bdsm-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-gray-300">Check-out: 11:00 AM</span>
                </div>
                <div class="flex items-center space-x-2">
                  <svg class="w-4 h-4 text-bdsm-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <span class="text-gray-300">Cancellation: 24h notice</span>
                </div>
              </div>
            </div>

            <!-- Contact -->
            <div class="card">
              <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">Need Help?</h3>
              <p class="text-gray-300 text-sm mb-4">
                Have questions about this room? Our staff is here to help you choose the perfect experience.
              </p>
              <router-link to="/contact" class="btn-secondary w-full text-center">
                Contact Us
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { getRoomById } from '../data/rooms.js'
import RoomImages from '../components/RoomImages.vue'

export default {
  name: 'RoomDetail',
  components: {
    RoomImages
  },
  data() {
    return {
      bookingType: 'nightly',
      isSubmitting: false,
      bookingData: {
        checkIn: '',
        checkOut: '',
        date: '',
        startTime: '',
        duration: '',
        guestCount: '',
        specialRequests: ''
      },
      room: null,
      showAvailability: false,
      currentImageIndex: 0
    }
  },
  computed: {
    calculatedPrice() {
      if (this.bookingType === 'nightly' && this.bookingData.checkIn && this.bookingData.checkOut) {
        const checkIn = new Date(this.bookingData.checkIn)
        const checkOut = new Date(this.bookingData.checkOut)
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24))
        return nights * this.room.pricePerNight
      } else if (this.bookingType === 'hourly' && this.bookingData.duration) {
        return this.bookingData.duration * this.room.pricePerHour
      }
      return 0
    },
    priceBreakdown() {
      if (this.bookingType === 'nightly') {
        return `${this.room.pricePerNight}€ per night`
      } else if (this.bookingType === 'hourly') {
        return `${this.room.pricePerHour}€ per hour`
      }
      return ''
    }
  },
  methods: {
    async handleBooking() {
      this.isSubmitting = true

      try {
        // Simulate booking process
        await new Promise(resolve => setTimeout(resolve, 2000))

        // Show success message
        alert(`Booking successful! Total: ${this.calculatedPrice}€\n\nWe will contact you shortly to confirm your reservation and arrange payment.`)

        // Reset form
        this.resetForm()

      } catch (error) {
        alert('There was an error processing your booking. Please try again.')
      } finally {
        this.isSubmitting = false
      }
    },
    resetForm() {
      this.bookingData = {
        checkIn: '',
        checkOut: '',
        date: '',
        startTime: '',
        duration: '',
        guestCount: '',
        specialRequests: ''
      }
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' });
    }
  },
  mounted() {
    // Get room ID from route params and load room data
    const roomId = this.$route.params.id
    this.room = getRoomById(roomId)
    
    if (!this.room) {
      // Redirect to 404 if room not found
      this.$router.push('/404')
      return
    }
  }
}
</script> 