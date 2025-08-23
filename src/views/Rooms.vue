<template>
  <div class="pt-16">
    <!-- Header -->
    <section class="py-20 px-4 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="section-title">Our Exclusive Rooms</h1>
        <p class="text-xl text-white mb-8">
          Each room is carefully designed to provide the perfect atmosphere for your desires. 
          From beginners to experienced enthusiasts, we have the perfect space for you.
        </p>
        <div class="mt-6">
          <router-link to="/booking" class="btn-primary text-lg px-8 py-3">
            Start Booking
          </router-link>
        </div>
      </div>
    </section>

    <!-- Room Search Component -->
    <section class="py-8 px-4">
      <div class="max-w-7xl mx-auto">
        <RoomSearch 
          :rooms="rooms" 
          @filters-applied="updateFilteredRooms"
        />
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
        
        <!-- Debug Info (only in development) -->
        <div v-if="process.env.NODE_ENV === 'development'" class="mt-4 p-4 bg-gray-800/50 rounded-lg text-left max-w-2xl mx-auto">
          <h4 class="text-bdsm-gold font-semibold mb-2">Debug Info:</h4>
          <p class="text-sm text-gray-300">Total rooms: {{ rooms.length }}</p>
          <p class="text-sm text-gray-300">Filtered rooms: {{ filteredRooms.length }}</p>
          <p class="text-sm text-gray-300">Base rooms: {{ baseRooms?.length || 'N/A' }}</p>
          <div v-if="rooms.length > 0" class="mt-2">
            <p class="text-sm text-gray-300">Room IDs:</p>
            <ul class="text-xs text-gray-400 ml-4">
              <li v-for="room in rooms.slice(0, 5)" :key="room.id">{{ room.id }}: {{ room.name }}</li>
              <li v-if="rooms.length > 5" class="text-gray-500">... and {{ rooms.length - 5 }} more</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Rooms Grid -->
    <section class="py-16 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-8">
          <div 
            v-for="room in filteredRooms" 
            :key="room.id"
            :class="`room-card ${room.id === 'luxury-desire' ? 'lg:col-span-2' : ''}`"
          >
            <!-- Room Image -->
            <div class="mb-4 relative overflow-hidden rounded-xl border border-bdsm-gold/20">
              <img
                v-if="room.image && !room._imageError"
                :src="room.image"
                :alt="`${room.name} photo`"
                class="w-full h-48 object-cover"
                loading="lazy"
                @error="room._imageError = true"
              />
              <RoomImages v-else :room-id="room.id" />
            </div>
            
            <div class="flex items-start justify-between mb-3">
              <h2 class="text-2xl font-elegant font-bold text-bdsm-gold">{{ room.name }}</h2>
              <span 
                :class="`px-2 py-1 rounded-full text-xs font-medium ${
                  room.category === 'beginner' ? 'bg-bdsm-gold text-bdsm-dark' :
                  room.category === 'intermediate' ? 'bg-bdsm-purple text-white' :
                  room.category === 'advanced' ? 'bg-bdsm-burgundy text-white' :
                  room.category === 'luxury' ? 'bg-bdsm-purple text-white' :
                  'bg-bdsm-red text-white'
                }`"
              >
                {{ room.category === 'beginner' ? 'Beginner' : 
                   room.category === 'intermediate' ? 'Intermediate' : 
                   room.category === 'advanced' ? 'Advanced' : 
                   room.category === 'luxury' ? 'Premium' : 'Ultimate' }}
              </span>
            </div>
            <p class="text-gray-300 mb-4 leading-relaxed text-sm">
              {{ room.shortDescription }}
            </p>
            <div class="flex flex-wrap gap-2 mb-4">
              <span 
                v-for="feature in room.features.slice(0, 3)" 
                :key="feature"
                class="bg-bdsm-gold/20 text-bdsm-gold px-2 py-1 rounded-full text-xs"
              >
                {{ feature }}
              </span>
            </div>
            <div class="flex items-center justify-between">
              <div class="text-xl font-elegant font-bold text-bdsm-gold">
                <span v-if="room.discount > 0" class="line-through text-gray-400 mr-2">€{{ room.pricePerNight }}</span>
                <span>€{{ room.discount > 0 ? Math.round(room.pricePerNight * (1 - room.discount / 100)) : room.pricePerNight }}</span>
                <span v-if="room.discount > 0" class="ml-2 text-sm text-red-400 font-normal">(-{{ room.discount }}%)</span>
              </div>
              <router-link :to="`/room/${room.id}`" class="btn-primary text-sm px-6 py-3">
                View Details
              </router-link>
            </div>
            
            <!-- Special Offer Badge -->
            <div v-if="room.isSpecialOffer && room.specialOffer" class="mt-3 p-2 bg-gradient-to-r from-bdsm-gold/20 to-purple-500/20 rounded-lg border border-bdsm-gold/30">
              <div class="text-xs text-bdsm-gold font-semibold mb-1">🎉 Special Offer</div>
              <div class="text-xs text-gray-300">{{ room.specialOffer }}</div>
            </div>
          </div>
        </div>
        
        <!-- No Results Message -->
        <div v-if="filteredRooms.length === 0" class="text-center py-16">
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">No Rooms Found</h3>
          <p class="text-gray-300 mb-6">
            Try adjusting your search criteria or filters to find available rooms.
          </p>
          <button 
            @click="clearAllFilters"
            class="btn-secondary"
          >
            Clear All Filters
          </button>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 px-4 bg-gradient-to-r from-bdsm-purple/20 to-bdsm-red/20">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-4xl md:text-5xl font-elegant font-bold text-bdsm-gold mb-6">
          Choose Your Fantasy
        </h2>
        <p class="text-xl text-white mb-8">
          All rooms include complimentary amenities, 24/7 support, and absolute discretion. 
          Contact us for special requests or custom arrangements.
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
            Want an exquisite, unforgettable gift? Get a certificate now!<br/>
            <span class="text-bdsm-gold">Purchasing a certificate grants you a commemorative NFT.</span>
          </p>
          <router-link to="/certificates" class="btn-primary mt-4 inline-block">Browse Certificates</router-link>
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
    RoomImages
  },
  data() {
    return {
      rooms: [],
      filteredRooms: []
    }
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
          category: overrides[r.id]?.category ?? r.category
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
    }
  },
  mounted() {
    this.rebuildRooms()
  }
}
</script> 