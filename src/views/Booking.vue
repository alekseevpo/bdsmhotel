<template>
  <div class="pt-16">
    <!-- Notification Component -->
    <Notification ref="notification" />
    
    <!-- Header -->
    <section class="py-20 px-4 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm">
      <div class="max-w-4xl mx-auto">
        <!-- Breadcrumb -->
        <Breadcrumb :items="[
          { name: 'Rooms', path: '/rooms' },
          { name: 'Booking' }
        ]" />
        
        <div class="text-center mt-8">
          <h1 class="section-title">Book Your Room</h1>
          <p class="text-xl text-white mb-8">
            Reserve your private sanctuary and prepare for an unforgettable experience. 
            All bookings are completely confidential and secure.
          </p>
        </div>
      </div>
    </section>

    <!-- Booking Form -->
    <section class="py-20 px-4">
      <div class="max-w-4xl mx-auto">
        <!-- Progress Bar -->
        <div class="mb-8">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-white">Booking Progress</h3>
            <span class="text-sm text-bdsm-gold">{{ currentStep }}/4</span>
          </div>
          <div class="w-full bg-bdsm-dark/50 rounded-full h-2">
            <div 
              class="bg-gradient-to-r from-bdsm-gold to-bdsm-red h-2 rounded-full transition-all duration-500"
              :style="{ width: `${(currentStep / 4) * 100}%` }"
            ></div>
          </div>
          <div class="flex justify-between mt-2 text-xs text-gray-400">
            <span :class="{ 'text-bdsm-gold font-medium': currentStep >= 1 }">Room Selection</span>
            <span :class="{ 'text-bdsm-gold font-medium': currentStep >= 2 }">Dates & Time</span>
            <span :class="{ 'text-bdsm-gold font-medium': currentStep >= 3 }">Guest Info</span>
            <span :class="{ 'text-bdsm-gold font-medium': currentStep >= 4 }">Payment</span>
          </div>
        </div>

        <form @submit.prevent="handleBooking" class="space-y-8">
          <!-- Room Selection -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-2">
              {{ selectedRoom ? 'Selected Room' : 'Choose Your Room' }}
            </h2>
            <p class="text-sm text-gray-300 mb-6">
              {{ selectedRoom 
                ? `You've selected: ${selectedRoom.name}. Fill out the booking form, complete the payment, and confirm your booking via the link sent to your email.`
                : 'Choose a room below, fill out the booking form, complete the payment, and confirm your booking via the link sent to your email.'
              }}
            </p>
            
            <!-- Show selected room info if room is already selected -->
            <div v-if="selectedRoom" class="mb-6 p-4 bg-bdsm-gold/10 border border-bdsm-gold/30 rounded-lg">
              <div class="flex items-center justify-between">
                <div>
                  <h3 class="text-xl font-elegant font-bold text-bdsm-gold">{{ selectedRoom.name }}</h3>
                  <p class="text-gray-300 text-sm">{{ selectedRoom.description }}</p>
                  <div class="flex flex-wrap gap-2 mt-2">
                    <span 
                      v-for="feature in selectedRoom.features.slice(0, 3)" 
                      :key="feature"
                      class="px-2 py-1 bg-bdsm-gold/20 text-bdsm-gold rounded-full text-xs"
                    >
                      {{ feature }}
                    </span>
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-2xl font-bold text-bdsm-gold">{{ selectedRoom.price }}€</div>
                  <div class="text-sm text-gray-400">per night</div>
                  <div class="text-sm text-gray-400">{{ selectedRoom.hourlyRate }}€/hour</div>
                </div>
              </div>
              <button 
                @click="selectedRoom = null; currentStep = 1"
                class="mt-3 text-bdsm-gold hover:text-white text-sm underline"
              >
                Change Room
              </button>
            </div>
            
            <!-- Room selection grid (only show if no room selected) -->
            <div v-else class="grid md:grid-cols-2 gap-6">
              <div 
                v-for="room in rooms" 
                :key="room.id"
                @click="selectRoom(room)"
                class="room-card cursor-pointer transition-all duration-300 overflow-hidden"
                :class="selectedRoom?.id === room.id 
                  ? 'ring-2 ring-bdsm-gold ring-offset-2 ring-offset-bdsm-dark' 
                  : 'hover:ring-2 hover:ring-bdsm-gold/50 hover:ring-offset-2 hover:ring-offset-bdsm-dark'"
              >
                <!-- Room Image -->
                <div class="relative h-48 overflow-hidden">
                  <img 
                    :src="room.image" 
                    :alt="room.name"
                    class="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-bdsm-dark/60 via-transparent to-bdsm-dark/80"></div>
                  
                  <!-- Level Badge -->
                  <div class="absolute top-3 left-3">
                    <span class="px-3 py-1 text-xs font-semibold rounded-full"
                          :class="{
                            'bg-green-500 text-white': room.level === 'Beginner',
                            'bg-blue-500 text-white': room.level === 'Intermediate',
                            'bg-purple-500 text-white': room.level === 'Advanced',
                            'bg-orange-500 text-white': room.level === 'Premium',
                            'bg-red-500 text-white': room.level === 'Ultimate'
                          }">
                      {{ room.level }}
                    </span>
                  </div>
                  
                  <!-- Price Badge -->
                  <div class="absolute top-3 right-3">
                    <span class="px-3 py-1 bg-bdsm-gold/90 text-bdsm-dark text-sm font-bold rounded-lg">
                      {{ room.price }}€
                    </span>
                  </div>
                </div>
                
                <!-- Room Info -->
                <div class="p-4">
                  <div class="flex items-center justify-between mb-3">
                    <h3 class="text-xl font-elegant font-bold text-white">{{ room.name }}</h3>
                    <span class="text-bdsm-gold font-semibold">{{ room.hourlyRate }}€/h</span>
                  </div>
                  
                  <p class="text-gray-300 mb-4 leading-relaxed">{{ room.description }}</p>
                  
                  <!-- Features -->
                  <div class="flex flex-wrap gap-2 mb-3">
                    <span 
                      v-for="feature in room.features.slice(0, 2)" 
                      :key="feature"
                      class="px-2 py-1 bg-bdsm-gold/20 text-bdsm-gold text-xs rounded-md border border-bdsm-gold/30"
                    >
                      {{ feature }}
                    </span>
                  </div>
                  
                  <!-- Selection Indicator -->
                  <div class="flex items-center justify-between">
                    <span class="text-sm text-gray-400">
                      {{ room.features.length }} features included
                    </span>
                    <div v-if="selectedRoom?.id === room.id" class="flex items-center text-bdsm-gold">
                      <svg class="w-5 h-5 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                      </svg>
                      <span class="text-sm font-semibold">Selected</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Selected Room Summary -->
          <div v-if="selectedRoom" class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Selected Room</h2>
            <div class="flex flex-col md:flex-row gap-6">
              <!-- Room Image -->
              <div class="md:w-1/3">
                <div class="relative h-48 md:h-full overflow-hidden rounded-lg">
                  <img 
                    :src="selectedRoom.image" 
                    :alt="selectedRoom.name"
                    class="w-full h-full object-cover"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-bdsm-dark/60 via-transparent to-transparent"></div>
                  
                  <!-- Level Badge -->
                  <div class="absolute top-3 left-3">
                    <span class="px-3 py-1 text-xs font-semibold rounded-full"
                          :class="{
                            'bg-green-500 text-white': selectedRoom.level === 'Beginner',
                            'bg-blue-500 text-white': selectedRoom.level === 'Intermediate',
                            'bg-purple-500 text-white': selectedRoom.level === 'Advanced',
                            'bg-orange-500 text-white': selectedRoom.level === 'Premium',
                            'bg-red-500 text-white': selectedRoom.level === 'Ultimate'
                          }">
                      {{ selectedRoom.level }}
                    </span>
                  </div>
                </div>
              </div>
              
              <!-- Room Details -->
              <div class="md:w-2/3">
                <div class="space-y-4">
                  <div>
                    <h3 class="text-2xl font-elegant font-bold text-white mb-2">{{ selectedRoom.name }}</h3>
                    <p class="text-gray-300 leading-relaxed">{{ selectedRoom.description }}</p>
                  </div>
                  
                  <div class="grid grid-cols-2 gap-4">
                    <div class="bg-bdsm-dark/30 p-3 rounded-lg border border-bdsm-gold/20">
                      <span class="text-sm text-gray-400 block">Night Rate</span>
                      <span class="text-xl font-bold text-bdsm-gold">{{ selectedRoom.price }}€</span>
                    </div>
                    <div class="bg-bdsm-dark/30 p-3 rounded-lg border border-bdsm-gold/20">
                      <span class="text-sm text-gray-400 block">Hourly Rate</span>
                      <span class="text-xl font-bold text-bdsm-gold">{{ selectedRoom.hourlyRate }}€</span>
                    </div>
                  </div>
                  
                  <!-- Features -->
                  <div>
                    <h4 class="text-lg font-semibold text-white mb-3">Room Features</h4>
                    <div class="flex flex-wrap gap-2">
                      <span 
                        v-for="feature in selectedRoom.features" 
                        :key="feature"
                        class="px-3 py-1 bg-bdsm-gold/20 text-bdsm-gold text-sm rounded-md border border-bdsm-gold/30"
                      >
                        {{ feature }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Date and Time Selection -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Select Date & Duration</h2>
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label for="checkin" class="block text-white font-medium mb-2">Check-in Date</label>
                <input 
                  v-model="bookingData.checkIn" 
                  type="date" 
                  id="checkin"
                  name="checkIn"
                  :min="minDate"
                  :class="['input-field', { 'border-red-500': validationErrors.checkIn }]"
                  :aria-invalid="validationErrors.checkIn ? 'true' : 'false'"
                  @change="validateField('checkIn')"
                  required
                >
                <p v-if="validationErrors.checkIn" class="text-red-400 text-sm mt-2">{{ validationErrors.checkIn }}</p>
                <p v-if="bookingData.checkIn && isDateUnavailable(bookingData.checkIn)" class="text-yellow-400 text-sm mt-2">⚠️ Selected date is reserved. Please choose another date.</p>
              </div>
              <div>
                <label for="duration" class="block text-white font-medium mb-2">Duration</label>
                <select 
                  v-model="bookingData.duration" 
                  id="duration"
                  name="duration"
                  :class="['input-field', { 'border-red-500': validationErrors.duration }]"
                  @change="validateField('duration')"
                  required
                >
                  <option value="">Select duration</option>
                  <option value="2">2 hours - €{{ hourlyRate * 2 }}</option>
                  <option value="4">4 hours - €{{ hourlyRate * 4 }}</option>
                  <option value="6">6 hours - €{{ hourlyRate * 6 }}</option>
                  <option value="8">8 hours - €{{ hourlyRate * 8 }}</option>
                  <option value="24">Full night (24h) - €{{ selectedRoom?.price || 0 }}</option>
                </select>
                <p v-if="validationErrors.duration" class="text-red-500 text-sm mt-2">{{ validationErrors.duration }}</p>
              </div>
            </div>
          </div>

          <!-- Guest Information -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Guest Information</h2>
            <div class="grid md:grid-cols-2 gap-6">
              <div>
                <label for="firstName" class="block text-white font-medium mb-2">First Name</label>
                <input 
                  v-model="bookingData.firstName" 
                  type="text" 
                  id="firstName"
                  name="firstName"
                  :class="['input-field', { 'border-red-500': validationErrors.firstName }]"
                  @blur="validateField('firstName')"
                  required
                >
                <p v-if="validationErrors.firstName" class="text-red-400 text-sm mt-1">{{ validationErrors.firstName }}</p>
              </div>
              <div>
                <label for="lastName" class="block text-white font-medium mb-2">Last Name</label>
                <input 
                  v-model="bookingData.lastName" 
                  type="text" 
                  id="lastName"
                  name="lastName"
                  :class="['input-field', { 'border-red-500': validationErrors.lastName }]"
                  @blur="validateField('lastName')"
                  required
                >
                <p v-if="validationErrors.lastName" class="text-red-400 text-sm mt-1">{{ validationErrors.lastName }}</p>
              </div>
              <div>
                <label for="email" class="block text-white font-medium mb-2">Email</label>
                <input 
                  v-model="bookingData.email" 
                  type="email" 
                  id="email"
                  name="email"
                  :class="['input-field', { 'border-red-500': validationErrors.email }]"
                  @blur="validateField('email')"
                  required
                >
                <p v-if="validationErrors.email" class="text-red-400 text-sm mt-1">{{ validationErrors.email }}</p>
              </div>
              <div>
                <label for="phone" class="block text-white font-medium mb-2">Phone</label>
                <input 
                  v-model="bookingData.phone" 
                  type="tel"
                  id="phone"
                  name="phone"
                  :class="['input-field', { 'border-red-500': validationErrors.phone }]"
                  @blur="validateField('phone')"
                  required
                >
                <p v-if="validationErrors.phone" class="text-red-400 text-sm mt-1">{{ validationErrors.phone }}</p>
              </div>
              
              <!-- Guest Count -->
              <div>
                <label for="guestCount" class="block text-white font-medium mb-2">Number of Guests</label>
                <select 
                  v-model="bookingData.guestCount" 
                  id="guestCount"
                  name="guestCount"
                  class="input-field"
                  required
                >
                  <option v-for="count in 7" :key="count" :value="count">
                    {{ count }} {{ count === 1 ? 'guest' : 'guests' }}
                  </option>
                </select>
                <p class="text-sm text-gray-400 mt-1">Maximum 7 guests allowed per room</p>
              </div>
            </div>
          </div>

          <!-- Special Requests -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Special Requests</h2>
            
            <!-- Additional Equipment Option -->
            <div class="mb-6 p-4 bg-bdsm-dark/30 rounded-lg border border-bdsm-gold/20 special-request-item">
              <label class="flex items-center justify-between cursor-pointer group">
                <div class="flex items-center space-x-4">
                  <div class="custom-checkbox-wrapper">
                    <input 
                      v-model="bookingData.additionalEquipment" 
                      type="checkbox"
                      class="custom-checkbox"
                    />
                    <div class="custom-checkbox-display">
                      <svg v-if="bookingData.additionalEquipment" class="checkmark" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                  </div>
                  <div>
                    <span class="text-white font-medium">Additional Equipment Required</span>
                    <p class="text-sm text-gray-400 mt-1">Extra BDSM equipment and accessories</p>
                  </div>
                </div>
                <div class="text-right">
                  <span class="text-bdsm-gold font-bold text-lg">+50€</span>
                  <p class="text-xs text-gray-400">One-time fee</p>
                </div>
              </label>
            </div>
            
            <!-- Assistant Option -->
            <div class="mb-6 p-4 bg-bdsm-dark/30 rounded-lg border border-bdsm-gold/20 special-request-item">
              <label class="flex items-center justify-between cursor-pointer group">
                <div class="flex items-center space-x-4">
                  <div class="custom-checkbox-wrapper">
                    <input 
                      v-model="bookingData.needAssistant" 
                      type="checkbox"
                      class="custom-checkbox"
                    />
                    <div class="custom-checkbox-display">
                      <svg v-if="bookingData.needAssistant" class="checkmark" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </div>
                  </div>
                  <div>
                    <span class="text-white font-medium">Professional Assistant Required</span>
                    <p class="text-sm text-gray-400 mt-1">Experienced BDSM professional to guide your session</p>
                  </div>
                </div>
                <div class="text-right">
                  <span class="text-bdsm-gold font-bold text-lg">+100€</span>
                  <p class="text-xs text-gray-400">Per session</p>
                </div>
              </label>
            </div>
            
            <!-- Special Requests Textarea -->
            <div>
                              <label for="specialRequests" class="block text-white font-medium mb-2">Additional Special Requests</label>
                <textarea 
                  v-model="bookingData.specialRequests" 
                  rows="4" 
                  id="specialRequests"
                  name="specialRequests"
                  placeholder="Any other special requests, preferences, or specific equipment needs..."
                  class="w-full px-4 py-3 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none resize-none"
                ></textarea>
            </div>
          </div>

          <!-- Payment Information -->
          <div class="card">
            <h2 class="text-2xl font-elegant font-bold text-bdsm-gold mb-3">Payment</h2>
            <p class="text-gray-300">
              You will be redirected to the secure Stripe Checkout page to complete your payment. 
              We do not process or store your card details on this website.
            </p>
            <div class="mt-4 flex items-center gap-3 text-sm text-gray-400">
              <span>Powered by</span>
              <span class="px-2 py-1 bg-white text-bdsm-dark rounded">Stripe</span>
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
              <div class="flex justify-between">
                <span>Guests:</span>
                <span class="font-semibold">{{ bookingData.guestCount }} {{ bookingData.guestCount === 1 ? 'guest' : 'guests' }}</span>
              </div>
              
              <!-- Cost Breakdown -->
              <div class="border-t border-bdsm-gold/30 pt-3 space-y-2">
                <div class="flex justify-between text-sm">
                  <span>Room Rate:</span>
                  <span>€{{ getRoomRate() }}</span>
                </div>
                <div v-if="bookingData.additionalEquipment" class="flex justify-between text-sm">
                  <span>Additional Equipment:</span>
                  <span>€50</span>
                </div>
                <div v-if="bookingData.needAssistant" class="flex justify-between text-sm">
                  <span>Professional Assistant:</span>
                  <span>€100</span>
                </div>
              </div>
              
              <div class="flex justify-between text-xl font-bold text-bdsm-gold border-t border-bdsm-gold/30 pt-3">
                <span>Total:</span>
                <span>€{{ calculateTotal() }}</span>
              </div>
            </div>
          </div>

          <!-- Submit Button -->
          <div class="text-center space-y-4">
            <button 
              type="submit" 
              :disabled="!isFormValid || isProcessing"
              class="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span v-if="isProcessing">Processing...</span>
              <span v-else>Confirm Booking</span>
            </button>
            
            <!-- WhatsApp Support -->
            <div class="pt-6 border-t border-bdsm-gold/20">
              <p class="text-gray-400 mb-4">Need help with your booking?</p>
              <a
                href="https://wa.me/1234567890?text=Hi! I need help with my room booking. Can you assist me?"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-all duration-200 hover:scale-105"
              >
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                Get Help on WhatsApp
              </a>
            </div>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<script>
import { emailService } from '../services/emailService.js'
import { rooms as baseRooms } from '../data/rooms.js'
import { loadRoomOverrides, loadAddedRooms, loadDeletedRooms } from '../utils/storage.js'
import Notification from '../components/Notification.vue'
import Breadcrumb from '../components/Breadcrumb.vue'

export default {
  name: 'Booking',
  components: {
    Notification,
    Breadcrumb
  },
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
      currentStep: 1,
      validationErrors: {},
      rooms: [],
      bookingData: {
        checkIn: '',
        duration: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        guestCount: 1,
        needAssistant: false,
        specialRequests: '',
        additionalEquipment: false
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
             this.bookingData.guestCount >= 1 &&
             this.bookingData.guestCount <= 7 &&
             Object.keys(this.validationErrors).length === 0
    },
    currentStepNumber() {
      if (!this.selectedRoom) return 1
      if (!this.bookingData.checkIn || !this.bookingData.duration) return 2
      if (!this.bookingData.firstName || !this.bookingData.lastName || !this.bookingData.email || !this.bookingData.phone || !this.bookingData.guestCount) return 3
      return 4
    }
  },
  watch: {
    currentStepNumber: {
      handler(newStep) {
        this.currentStep = newStep
      },
      immediate: true
    }
  },
  mounted() {
    this.loadRooms()
    this.checkRoomFromUrl()
  },
  methods: {
    loadRooms() {
      console.log('🔍 Loading rooms for booking...')
      
      // Load rooms from data and storage
      const overrides = loadRoomOverrides() || {}
      const deleted = new Set(loadDeletedRooms() || [])
      
      const appliedBase = baseRooms
        .map(r => ({
          ...r,
          price: overrides[r.id]?.pricePerNight ?? r.pricePerNight,
          hourlyRate: overrides[r.id]?.pricePerHour ?? r.pricePerHour,
          image: overrides[r.id]?.image ?? r.image,
          description: overrides[r.id]?.shortDescription ?? r.shortDescription,
          features: overrides[r.id]?.features ?? r.features,
          level: overrides[r.id]?.level ?? r.level
        }))
        .filter(r => !deleted.has(r.id))
      
      const added = loadAddedRooms() || []
      this.rooms = [...appliedBase, ...added]
      
      console.log('✅ Loaded rooms:', this.rooms.length)
    },
    
    checkRoomFromUrl() {
      // Check if room is passed via props
      if (this.roomId) {
        this.selectedRoom = this.rooms.find(room => room.id === this.roomId)
        if (this.selectedRoom) {
          console.log('✅ Room selected from props:', this.selectedRoom.name)
          this.currentStep = 2 // Skip room selection
        }
        return
      }
      
      // Check if room is passed via URL query parameter
      const params = new URLSearchParams(window.location.search)
      const qRoom = params.get('room')
      if (qRoom) {
        this.selectedRoom = this.rooms.find(r => r.id === qRoom)
        if (this.selectedRoom) {
          console.log('✅ Room selected from URL:', this.selectedRoom.name)
          this.currentStep = 2 // Skip room selection
          this.showNotification(`Room pre-selected: ${this.selectedRoom.name}`, 'success')
        }
      }
    },
    
    selectRoom(room) {
      this.selectedRoom = room
      this.bookingData.duration = ''
      this.showNotification(`Selected: ${room.name}`, 'success')
      this.updateCurrentStep()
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
      
      let total = 0
      
      // Base room cost
      if (this.bookingData.duration === '24') {
        total = this.selectedRoom.price
      } else {
        total = this.selectedRoom.hourlyRate * parseInt(this.bookingData.duration)
      }
      
      // Additional equipment cost
      if (this.bookingData.additionalEquipment) {
        total += 50
      }
      
      // Professional assistant cost
      if (this.bookingData.needAssistant) {
        total += 100
      }
      
      return total
    },
    getRoomRate() {
      if (!this.selectedRoom || !this.bookingData.duration) return 0
      if (this.bookingData.duration === '24') {
        return this.selectedRoom.price
      } else {
        return this.selectedRoom.hourlyRate * parseInt(this.bookingData.duration)
      }
    },
    async handleBooking() {
      if (!this.validateAllFields()) {
        this.showNotification('Please fix the validation errors before proceeding.', 'error')
        return
      }
      
      if (!this.isFormValid) return
      this.isProcessing = true
      
      try {
        const total = this.calculateTotal()
        const origin = window.location.origin
        const res = await fetch('/api/create-checkout-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            origin,
            itemName: `Room booking: ${this.selectedRoom?.name || ''}`,
            description: `Duration: ${this.getDurationText()} | Check-in: ${this.formatDate(this.bookingData.checkIn)}`,
            amountEuro: total,
            quantity: 1,
            customerEmail: this.bookingData.email
          })
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to init payment')
        
        this.showNotification('Redirecting to secure payment...', 'success')
        
        setTimeout(() => {
          window.location.href = data.url
        }, 1000)
      } catch (error) {
        console.error('Booking error:', error)
        this.showNotification('There was an error starting the payment. Please try again.', 'error')
      } finally {
        this.isProcessing = false
      }
    },
    resetForm() {
      this.selectedRoom = null
      this.currentStep = 1
      this.validationErrors = {}
      this.bookingData = {
        checkIn: '',
        duration: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        specialRequests: '',
        additionalEquipment: false
      }
    },
    validateField(fieldName) {
      const errors = {}
      
      switch (fieldName) {
        case 'firstName':
          if (!this.bookingData.firstName?.trim()) {
            errors.firstName = 'First name is required'
          } else if (this.bookingData.firstName.length < 2) {
            errors.firstName = 'First name must be at least 2 characters'
          }
          break
          
        case 'lastName':
          if (!this.bookingData.lastName?.trim()) {
            errors.lastName = 'Last name is required'
          } else if (this.bookingData.lastName.length < 2) {
            errors.lastName = 'Last name must be at least 2 characters'
          }
          break
          
        case 'email':
          if (!this.bookingData.email?.trim()) {
            errors.email = 'Email is required'
          } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.bookingData.email)) {
            errors.email = 'Please enter a valid email address'
          }
          break
          
        case 'phone':
          if (!this.bookingData.phone?.trim()) {
            errors.phone = 'Phone number is required'
          } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(this.bookingData.phone.replace(/\s/g, ''))) {
            errors.phone = 'Please enter a valid phone number'
          }
          break
          
        case 'checkIn':
          if (!this.bookingData.checkIn) {
            errors.checkIn = 'Check-in date is required'
          } else if (this.isDateUnavailable(this.bookingData.checkIn)) {
            errors.checkIn = 'Selected date is reserved. Please choose another date.'
          }
          break
          
        case 'duration':
          if (!this.bookingData.duration) {
            errors.duration = 'Duration is required'
          }
          break
      }
      
      this.validationErrors = { ...this.validationErrors, ...errors }
      this.updateCurrentStep()
      
      // Show validation feedback
      if (errors[fieldName]) {
        this.showNotification(errors[fieldName], 'error')
      } else if (this.bookingData[fieldName]?.trim()) {
        this.showNotification(`${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} looks good!`, 'success')
      }
    },
    updateCurrentStep() {
      this.currentStep = this.currentStepNumber
    },
    validateAllFields() {
      ['firstName', 'lastName', 'email', 'phone'].forEach(field => {
        this.validateField(field)
      })
      return Object.keys(this.validationErrors).length === 0
    },
    showNotification(message, type = 'success') {
      this.$refs.notification?.show(message, type)
    },
    isDateUnavailable(dateStr) {
      // Randomly mark some dates as reserved (unavailable)
      // Deterministic based on date string for consistent UI
      const seed = Array.from(dateStr).reduce((a, c) => a + c.charCodeAt(0), 0)
      return (seed % 7) === 0 // roughly 1 of 7 days unavailable
    }
  }
}
</script>

<style scoped>
/* Room card styles */
.room-card {
  @apply bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl;
}

.room-card:hover {
  @apply border-bdsm-gold/40;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.15);
}

.room-card img {
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.room-card:hover img {
  transform: scale(1.05);
}

/* Badge animations */
.room-card:hover .bg-green-500,
.room-card:hover .bg-blue-500,
.room-card:hover .bg-purple-500,
.room-card:hover .bg-orange-500,
.room-card:hover .bg-red-500 {
  transform: scale(1.05);
  transition: transform 0.2s ease;
}

/* Selection indicator animation */
.room-card .text-bdsm-gold svg {
  animation: bounce 0.6s ease-in-out;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-3px);
  }
  60% {
    transform: translateY(-1px);
  }
}

/* Enhanced button styles */
.btn-primary {
  @apply bg-bdsm-gold text-bdsm-dark px-8 py-4 rounded-lg font-semibold hover:bg-bdsm-gold/90 transition-all duration-200;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.3);
}

.btn-primary:disabled {
  @apply opacity-50 cursor-not-allowed;
}

/* Card styles */
.card {
  @apply bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-6;
}

/* Input field styles */
input, select, textarea {
  @apply transition-all duration-200;
}

input:focus, select:focus, textarea:focus {
  @apply border-bdsm-gold ring-2 ring-bdsm-gold/20;
  transform: translateY(-1px);
}

/* Custom Checkbox styles */
.custom-checkbox-wrapper {
  position: relative;
  display: inline-block;
}

.custom-checkbox {
  @apply appearance-none w-6 h-6 border-2 border-bdsm-gold/40 rounded-lg transition-all duration-300 cursor-pointer;
  background: rgba(0, 0, 0, 0.3);
}

.custom-checkbox:checked {
  @apply border-bdsm-gold bg-bdsm-gold;
  transform: scale(1.05);
  box-shadow: 0 0 20px rgba(245, 158, 11, 0.4);
}

.custom-checkbox:hover {
  @apply border-bdsm-gold/60;
  transform: scale(1.05);
  box-shadow: 0 0 15px rgba(245, 158, 11, 0.3);
}

.custom-checkbox:focus {
  @apply outline-none ring-2 ring-bdsm-gold/30;
}

.custom-checkbox-display {
  position: absolute;
  top: 0;
  left: 0;
  width: 24px;
  height: 24px;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkmark {
  width: 16px;
  height: 16px;
  color: #1f2937;
  stroke-width: 2.5;
  animation: checkmark-appear 0.3s ease-out;
}

@keyframes checkmark-appear {
  0% {
    opacity: 0;
    transform: scale(0.5) rotate(-45deg);
  }
  50% {
    transform: scale(1.2) rotate(0deg);
  }
  100% {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

/* Special requests section styles */
.special-request-item {
  @apply transition-all duration-300;
}

.special-request-item:hover {
  @apply bg-bdsm-dark/50 border-bdsm-gold/50;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.1);
}

.special-request-item label:hover .custom-checkbox {
  @apply border-bdsm-gold/60;
  transform: scale(1.05);
}
</style> 