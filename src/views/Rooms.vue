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
      </div>
    </section>

    <!-- Room Search Component -->
    <section class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <RoomSearch 
          :rooms="rooms" 
          @filters-applied="updateFilteredRooms"
        />
      </div>
    </section>

    <!-- Results Count -->
    <section class="px-4">
      <div class="max-w-7xl mx-auto text-center mb-8">
        <p class="text-lg text-white">
          <span v-if="filteredRooms.length !== rooms.length">
            Showing {{ filteredRooms.length }} of {{ rooms.length }} rooms
          </span>
          <span v-else>{{ rooms.length }} rooms available</span>
        </p>
      </div>
    </section>

    <!-- Rooms Grid -->
    <section class="py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-2 gap-12">
          <div 
            v-for="room in filteredRooms" 
            :key="room.id"
            :class="`room-card ${room.id === 'luxury-desire' ? 'lg:col-span-2' : ''}`"
          >
            <!-- Room Image -->
            <div class="mb-6 relative overflow-hidden rounded-xl border border-bdsm-gold/20">
              <img
                v-if="room.image && !room._imageError"
                :src="room.image"
                :alt="`${room.name} photo`"
                class="w-full h-64 object-cover"
                @error="room._imageError = true"
              />
              <RoomImages v-else :room-id="room.id" />
            </div>
            
            <div class="flex items-start justify-between mb-4">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold">{{ room.name }}</h2>
              <span 
                :class="`px-3 py-1 rounded-full text-sm font-medium ${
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
            <p class="text-gray-300 mb-6 leading-relaxed">
              {{ room.shortDescription }}
            </p>
            <div class="flex flex-wrap gap-2 mb-6">
              <span 
                v-for="feature in room.features.slice(0, 4)" 
                :key="feature"
                class="bg-bdsm-gold/20 text-bdsm-gold px-3 py-1 rounded-full text-sm"
              >
                {{ feature }}
              </span>
            </div>
            <div class="flex items-center justify-between">
              <div class="text-2xl font-elegant font-bold text-bdsm-gold">€{{ room.pricePerNight }}/night</div>
              <router-link :to="`/rooms/${room.id}`" class="btn-primary">
                Book Now
              </router-link>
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
  </div>
</template>

<script>
import { rooms } from '../data/rooms.js'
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
      rooms: rooms,
      filteredRooms: rooms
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
    }
  }
}
</script> 