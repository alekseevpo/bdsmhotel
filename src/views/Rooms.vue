<template>
  <div class="pt-16">
    <!-- Header -->
    <section
      class="py-12 md:py-20 px-4 bg-gradient-to-br from-bdsm-dark/95 via-bdsm-purple/40 to-bdsm-burgundy/60 backdrop-blur-sm relative overflow-hidden"
    >
      <!-- Background decorative elements -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-1/4 left-1/4 w-32 h-32 bg-bdsm-gold rounded-full blur-3xl"></div>
        <div class="absolute bottom-1/4 right-1/4 w-24 h-24 bg-bdsm-purple rounded-full blur-2xl"></div>
      </div>
      
      <div class="max-w-4xl mx-auto text-center relative z-10">
        <div class="inline-flex items-center space-x-2 bg-bdsm-gold/10 px-4 py-2 rounded-full text-bdsm-gold text-sm font-medium mb-4 border border-bdsm-gold/20">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
          </svg>
          <span>{{ rooms.length }} Luxury Rooms Available</span>
        </div>
        
        <h1 class="text-3xl md:text-5xl lg:text-6xl font-elegant font-bold text-transparent bg-clip-text bg-gradient-to-r from-bdsm-gold via-bdsm-gold to-bdsm-purple mb-6">
          Our Exclusive Rooms
        </h1>
        <p class="text-lg md:text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed italic">
          Each room is carefully designed to provide the perfect atmosphere for your desires. From
          beginners to experienced enthusiasts, we have the perfect space for you.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <router-link to="/booking" class="btn-primary text-lg px-8 py-3 group">
            <svg class="w-5 h-5 inline mr-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/>
            </svg>
            Start Booking
          </router-link>
          <router-link to="/certificates" class="btn-secondary text-lg px-8 py-3 group">
            <svg class="w-5 h-5 inline mr-2 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"/>
            </svg>
            Gift Certificates
          </router-link>
        </div>
      </div>
    </section>

    <!-- Room Search Component -->
    <section class="py-8 px-4">
      <div class="max-w-7xl mx-auto">
        <RoomSearch ref="roomSearch" :rooms="rooms" @filters-applied="updateFilteredRooms" />
      </div>
    </section>

    <!-- Results Count -->
    <section class="px-4">
      <div class="max-w-7xl mx-auto text-center mb-6">
        <p class="text-white">
          <span v-if="filteredRooms.length !== rooms.length">
            Showing {{ filteredRooms.length }} of {{ rooms.length }} rooms
          </span>
          <span v-else>{{ rooms.length }} rooms available</span>
        </p>

        <!-- Debug Info (always visible for debugging) -->
        <div class="mt-4 p-4 bg-gray-800/50 rounded-lg text-left max-w-2xl mx-auto">
          <h4 class="text-bdsm-gold font-semibold mb-2">Debug Info:</h4>
          <p class="text-sm text-gray-300">Total rooms: {{ rooms.length }}</p>
          <p class="text-sm text-gray-300">Filtered rooms: {{ filteredRooms.length }}</p>
          <p class="text-sm text-gray-300">Base rooms: {{ baseRooms?.length || 'N/A' }}</p>
          <p class="text-sm text-gray-300">Rooms loaded: {{ rooms.length > 0 ? 'YES' : 'NO' }}</p>
          <p class="text-sm text-gray-300">Filtered rooms loaded: {{ filteredRooms.length > 0 ? 'YES' : 'NO' }}</p>
          <div v-if="rooms.length > 0" class="mt-2">
            <p class="text-sm text-gray-300">Room IDs:</p>
            <ul class="text-xs text-gray-400 ml-4">
              <li v-for="room in rooms.slice(0, 5)" :key="room.id">
                {{ room.id }}: {{ room.name }}
              </li>
              <li v-if="rooms.length > 5" class="text-gray-500">
                ... and {{ rooms.length - 5 }} more
              </li>
            </ul>
          </div>
          <div v-else class="mt-2">
            <p class="text-sm text-red-400">❌ No rooms found!</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Rooms Grid -->
    <section class="py-8 md:py-16 px-4">
      <div class="max-w-7xl mx-auto">
        <!-- Loading or Empty State -->
        <div v-if="filteredRooms.length === 0" class="text-center py-16">
          <h3 class="text-2xl font-bold text-white mb-4">
            {{ rooms.length === 0 ? 'Loading rooms...' : 'No rooms found' }}
          </h3>
          <p class="text-gray-400">
            {{ rooms.length === 0 ? 'Please wait while we load the room catalog.' : 'Try adjusting your search filters.' }}
          </p>
        </div>
        
        <!-- Rooms Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8">
          <div
            v-for="room in filteredRooms"
            :key="room.id"
            :class="`room-card ${room.id === 'last-wish' ? 'md:col-span-2' : ''}`"
            @click="viewRoomDetails(room)"
            class="cursor-pointer hover:scale-105 transition-all duration-300 group"
          >
            <!-- Room Image -->
            <div class="mb-4 relative overflow-hidden rounded-xl border border-bdsm-gold/20 group-hover:border-bdsm-gold/40 transition-all duration-300">
              <div class="absolute inset-0 bg-gradient-to-br from-bdsm-gold/5 via-transparent to-bdsm-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              <img
                v-if="room.image && !room._imageError"
                :src="room.image"
                :alt="room.name"
                class="w-full h-40 md:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                @error="room._imageError = true"
              />
              <RoomImages
                v-else
                :room-id="room.id"
                :variant="'main'"
                class="w-full h-40 md:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />

              <!-- Category Badge -->
              <div
                class="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm border"
                :class="{
                  'bg-green-500/80 text-white border-green-400/40': room.level === 'beginner',
                  'bg-blue-500/80 text-white border-blue-400/40': room.level === 'intermediate',
                  'bg-purple-500/80 text-white border-purple-400/40': room.level === 'advanced',
                  'bg-amber-500/80 text-white border-amber-400/40': room.level === 'premium',
                  'bg-red-500/80 text-white border-red-400/40': room.level === 'ultimate',
                  'bg-bdsm-gold/80 text-bdsm-dark border-bdsm-gold/40': room.level === 'luxury'
                }"
              >
                {{ room.level }}
              </div>

              <!-- Price Overlay -->
              <div class="absolute top-3 right-3 px-3 py-1 bg-bdsm-dark/80 backdrop-blur-sm text-bdsm-gold rounded-lg border border-bdsm-gold/30">
                <span class="text-sm font-bold">{{ room.pricePerNight }}€</span>
                <span class="text-xs">/night</span>
              </div>
            </div>

            <!-- Room Content -->
            <div class="flex flex-col flex-1">
              <!-- Title Section -->
              <div class="mb-3">
                <div class="flex items-start justify-between mb-2">
                  <h2 class="text-xl md:text-2xl font-elegant font-bold text-white group-hover:text-bdsm-gold/90 transition-colors duration-300">
                    {{ room.name }}
                  </h2>
                  <div class="flex items-center space-x-1 ml-2">
                    <span class="text-bdsm-gold font-semibold text-sm">{{ room.rating }}/5</span>
                    <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  </div>
                </div>

                <!-- Level & Discount -->
                <div class="flex items-center space-x-2 mb-2">
                  <span class="text-xs text-gray-400">Level:</span>
                  <span
                    class="px-2 py-1 text-xs font-medium rounded border"
                    :class="{
                      'bg-green-500/20 text-green-400 border-green-400/40': room.level === 'beginner',
                      'bg-blue-500/20 text-blue-400 border-blue-400/40': room.level === 'intermediate',
                      'bg-purple-500/20 text-purple-400 border-purple-400/40': room.level === 'advanced',
                      'bg-amber-500/20 text-amber-400 border-amber-400/40': room.level === 'premium',
                      'bg-red-500/20 text-red-400 border-red-400/40': room.level === 'ultimate',
                      'bg-bdsm-gold/20 text-bdsm-gold border-bdsm-gold/40': room.level === 'luxury'
                    }"
                  >
                    {{ room.level }}
                  </span>
                  
                  <span v-if="room.discount > 0" class="px-2 py-1 bg-red-500/90 text-white text-xs font-bold rounded border border-red-400/40">
                    -{{ room.discount }}%
                  </span>
                </div>
              </div>

              <!-- Description -->
              <p class="text-gray-300 text-sm mb-4 line-clamp-3 group-hover:text-gray-200 transition-colors duration-300">
                {{ room.shortDescription }}
              </p>

              <!-- Room Details Mini-Grid -->
              <div class="grid grid-cols-2 gap-3 mb-4 text-xs">
                <div class="flex items-center space-x-2 text-gray-400">
                  <svg class="w-4 h-4 text-bdsm-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/>
                  </svg>
                  <span>{{ room.maxGuests }} guests</span>
                </div>
                <div class="flex items-center space-x-2 text-gray-400">
                  <svg class="w-4 h-4 text-bdsm-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V6a2 2 0 012-2h2M4 8v8a2 2 0 002 2h2m-6-10h16M6 18h2m8-18h2a2 2 0 012 2v2m0 0v8a2 2 0 01-2 2h-2m4-10H4"/>
                  </svg>
                  <span>{{ room.size }}m²</span>
                </div>
                <div class="flex items-center space-x-2 text-gray-400">
                  <svg class="w-4 h-4 text-bdsm-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
                  </svg>
                  <span>{{ room.pricePerHour }}€/hour</span>
                </div>
                <div class="flex items-center space-x-2 text-gray-400">
                  <svg class="w-4 h-4 text-bdsm-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                  </svg>
                  <span>Room {{ room.roomNumber }}</span>
                </div>
              </div>

              <!-- Features -->
              <div class="flex flex-wrap gap-1 mb-4">
                <span
                  v-for="feature in room.features.slice(0, 2)"
                  :key="feature"
                  class="px-2 py-1 bg-bdsm-gold/20 text-bdsm-gold text-xs rounded border border-bdsm-gold/30 group-hover:bg-bdsm-gold/30 group-hover:border-bdsm-gold/50 transition-all duration-300"
                >
                  {{ feature }}
                </span>
                <span
                  v-if="room.features.length > 2"
                  class="px-2 py-1 bg-gray-600/50 text-gray-300 text-xs rounded border border-gray-500/30 group-hover:bg-gray-500/60 transition-all duration-300"
                >
                  +{{ room.features.length - 2 }}
                </span>
              </div>

              <!-- Action Buttons -->
              <div class="grid grid-cols-3 gap-2 mt-auto">
                <router-link
                  :to="`/room/${room.id}`"
                  class="bg-bdsm-dark/40 hover:bg-bdsm-gold/10 text-bdsm-gold border border-bdsm-gold/30 hover:border-bdsm-gold/50 text-center py-2 px-2 rounded-lg text-xs font-medium transition-all duration-300"
                  @click.stop
                >
                  <svg class="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  </svg>
                  Details
                </router-link>
                <router-link
                  :to="`/booking?room=${room.id}`"
                  class="bg-gradient-to-r from-bdsm-gold/20 to-yellow-500/20 hover:from-bdsm-gold/30 hover:to-yellow-500/30 text-bdsm-gold border border-bdsm-gold/40 hover:border-bdsm-gold/60 text-center py-2 px-2 rounded-lg text-xs font-bold transition-all duration-300"
                  @click.stop
                >
                  <svg class="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10a2 2 0 002 2h4a2 2 0 002-2V11a2 2 0 00-2-2H10a2 2 0 00-2 2z"/>
                  </svg>
                  Book
                </router-link>
                <router-link
                  :to="`/certificates?room=${room.id}`"
                  class="bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-400/40 hover:border-emerald-400/60 text-center py-2 px-2 rounded-lg text-xs font-medium transition-all duration-300"
                  @click.stop
                >
                  <svg class="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
                  </svg>
                  Gift
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom CTA: Contact -->
    <section class="py-16 px-4">
      <div class="max-w-5xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl font-elegant font-bold text-bdsm-gold mb-6">
          Need Something Special?
        </h2>
        <p class="text-xl text-white mb-8">
          All rooms include complimentary amenities, 24/7 support, and absolute discretion. Contact
          us for special requests or custom arrangements.
        </p>
        <router-link to="/contact" class="btn-secondary text-lg px-8 py-4">
          Contact Us
        </router-link>
      </div>
    </section>

    <!-- Bottom CTA: Certificates -->
    <section class="py-16 px-4">
      <div class="max-w-5xl mx-auto">
        <div class="p-6 bg-bdsm-gold/10 border border-bdsm-gold/30 rounded-xl text-center">
          <p class="text-white text-lg">
            Want an exquisite, unforgettable gift? Get a certificate now!<br />
            <span class="text-bdsm-gold"
              >Purchasing a certificate grants you a commemorative NFT.</span
            >
          </p>
          <router-link to="/certificates" class="btn-primary mt-4 inline-block"
            >View Certificates</router-link
          >
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { rooms as baseRooms } from '../data/rooms.js'
import { loadRoomOverrides, loadAddedRooms, loadDeletedRooms } from '../utils/storage.js'
import RoomSearch from '../components/RoomSearch.vue'
import RoomImages from '../components/RoomImages.vue'

export default {
  name: 'Rooms',
  components: {
    RoomSearch,
    RoomImages,
  },
  data() {
    return {
      rooms: [],
      filteredRooms: [],
      baseRooms: baseRooms,
    }
  },
  mounted() {
    console.log('🎯 Rooms.vue mounted!')
    console.log('🎯 baseRooms import:', baseRooms)
    console.log('🎯 baseRooms length:', baseRooms?.length)
    this.rebuildRooms()
  },
  methods: {
    updateFilteredRooms(filteredRooms) {
      this.filteredRooms = filteredRooms
    },
    clearAllFilters() {
      this.filteredRooms = this.rooms
      // Emit event to clear filters in RoomSearch component
      this.$refs.roomSearch?.clearFilters()
    },
    rebuildRooms() {
      console.log('🔍 Rebuilding rooms...')
      console.log('Base rooms:', baseRooms?.length || 'N/A')

      const overrides = loadRoomOverrides() || {}
      const deleted = new Set(loadDeletedRooms() || [])

      console.log('Overrides:', Object.keys(overrides).length)
      console.log('Deleted rooms:', deleted.size)

      const appliedBase = baseRooms
        .map(r => ({
          ...r,
          pricePerNight: overrides[r.id]?.pricePerNight ?? r.pricePerNight,
          pricePerHour: overrides[r.id]?.pricePerHour ?? r.pricePerHour,
          image: overrides[r.id]?.image ?? r.image,
          shortDescription: overrides[r.id]?.shortDescription ?? r.shortDescription,
          features: overrides[r.id]?.features ?? r.features,
          discount: overrides[r.id]?.discount ?? r.discount,
          isSpecialOffer: overrides[r.id]?.isSpecialOffer ?? r.isSpecialOffer,
          level: overrides[r.id]?.level ?? r.level,
          category: overrides[r.id]?.category ?? r.category,
        }))
        .filter(r => !deleted.has(r.id))

      console.log('Applied base rooms:', appliedBase.length)

      const added = loadAddedRooms() || []
      console.log('Added rooms:', added.length)

      const merged = [...appliedBase, ...added]
      console.log('Final merged rooms:', merged.length)

      this.rooms = merged
      this.filteredRooms = merged

      console.log('Rooms set:', this.rooms.length)
      console.log('Filtered rooms set:', this.filteredRooms.length)
    },

    viewRoomDetails(room) {
      console.log('🏠 Viewing room details:', room.name)
      // Navigate to room details page
      this.$router.push(`/room/${room.id}`)
    },
  },
}
</script>

<style scoped>
.room-card {
  background: linear-gradient(145deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2));
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1rem;
  position: relative;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 420px;
  height: 420px;
  opacity: 0;
  animation: fadeInUp 0.6s ease-out forwards;
}

@media (min-width: 768px) {
  .room-card {
    padding: 1.5rem;
    min-height: 480px;
    height: 480px;
  }
}

.room-card:hover {
  transform: translateY(-4px) scale(1.02);
  border-color: rgba(245, 158, 11, 0.4);
  box-shadow: 
    0 20px 40px rgba(245, 158, 11, 0.1),
    0 0 0 1px rgba(245, 158, 11, 0.2);
}

.room-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(45deg, transparent, rgba(245, 158, 11, 0.3), transparent);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.room-card:hover::before {
  opacity: 1;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.room-card:nth-child(1) { animation-delay: 0.1s; }
.room-card:nth-child(2) { animation-delay: 0.2s; }
.room-card:nth-child(3) { animation-delay: 0.3s; }
.room-card:nth-child(4) { animation-delay: 0.4s; }
.room-card:nth-child(5) { animation-delay: 0.5s; }
.room-card:nth-child(6) { animation-delay: 0.6s; }
</style> 