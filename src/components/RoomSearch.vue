<template>
  <div class="bg-bdsm-dark/80 backdrop-blur-sm border border-bdsm-gold/30 rounded-xl p-6 mb-8">
    <h3 class="text-2xl font-elegant font-bold text-bdsm-gold mb-6">Find Your Perfect Room</h3>
    
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <!-- Search Input -->
      <div class="lg:col-span-2">
        <label class="block text-white font-medium mb-2">Search Rooms</label>
        <div class="relative">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search by name, features, or description..."
            class="input-field w-full pl-10"
          >
          <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
      </div>
      
      <!-- Price Range -->
      <div>
        <label class="block text-white font-medium mb-2">Price Range</label>
        <select v-model="priceRange" class="select-field">
          <option value="">All Prices</option>
          <option value="0-100">$0 - $100</option>
          <option value="100-200">$100 - $200</option>
          <option value="200-300">$200 - $300</option>
          <option value="300+">$300+</option>
        </select>
      </div>
      
      <!-- Room Type -->
      <div>
        <label class="block text-white font-medium mb-2">Room Type</label>
        <select v-model="roomType" class="select-field">
          <option value="">All Types</option>
          <option value="basic">Basic</option>
          <option value="premium">Premium</option>
          <option value="luxury">Luxury</option>
        </select>
      </div>
    </div>
    
    <!-- Advanced Filters -->
    <div class="border-t border-bdsm-gold/20 pt-6">
      <div class="flex items-center justify-between mb-4">
        <h4 class="text-lg font-semibold text-white">Advanced Filters</h4>
        <button 
          @click="showAdvancedFilters = !showAdvancedFilters"
          class="text-bdsm-gold hover:text-white transition-colors duration-300 flex items-center"
        >
          <span>{{ showAdvancedFilters ? 'Hide' : 'Show' }} Filters</span>
          <svg 
            class="w-5 h-5 ml-2 transition-transform duration-300"
            :class="{ 'rotate-180': showAdvancedFilters }"
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>
      </div>
      
      <div v-if="showAdvancedFilters" class="grid md:grid-cols-3 gap-6">
        <!-- Features -->
        <div>
          <label class="block text-white font-medium mb-3">Features</label>
          <div class="space-y-2">
            <label v-for="feature in availableFeatures" :key="feature" class="flex items-center">
              <input 
                v-model="selectedFeatures" 
                :value="feature" 
                type="checkbox" 
                class="mr-3 w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 rounded focus:ring-bdsm-gold focus:ring-2"
              >
              <span class="text-gray-300">{{ feature }}</span>
            </label>
          </div>
        </div>
        
        <!-- Capacity -->
        <div>
          <label class="block text-white font-medium mb-3">Capacity</label>
          <div class="space-y-2">
            <label v-for="capacity in capacities" :key="capacity" class="flex items-center">
              <input 
                v-model="selectedCapacity" 
                :value="capacity" 
                type="radio" 
                name="capacity"
                class="mr-3 w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 focus:ring-bdsm-gold focus:ring-2"
              >
              <span class="text-gray-300">{{ capacity }}</span>
            </label>
          </div>
        </div>
        
        <!-- Availability -->
        <div>
          <label class="block text-white font-medium mb-3">Availability</label>
          <div class="space-y-2">
            <label class="flex items-center">
              <input 
                v-model="availableOnly" 
                type="checkbox" 
                class="mr-3 w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 rounded focus:ring-bdsm-gold focus:ring-2"
              >
              <span class="text-gray-300">Available Now</span>
            </label>
            <label class="flex items-center">
              <input 
                v-model="showSpecialOffers" 
                type="checkbox" 
                class="mr-3 w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 rounded focus:ring-bdsm-gold focus:ring-2"
              >
              <span class="text-gray-300">Special Offers</span>
            </label>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Filter Actions -->
    <div class="flex items-center justify-between pt-6 border-t border-bdsm-gold/20">
      <div class="text-sm text-gray-400">
        <span v-if="filteredRooms.length !== totalRooms">
          Showing {{ filteredRooms.length }} of {{ totalRooms }} rooms
        </span>
        <span v-else>{{ totalRooms }} rooms available</span>
      </div>
      
      <div class="flex space-x-3">
        <button 
          @click="clearFilters"
          class="px-4 py-2 text-gray-400 hover:text-white transition-colors duration-300 border border-gray-600 rounded-lg hover:border-gray-500"
        >
          Clear Filters
        </button>
        <button 
          @click="applyFilters"
          class="btn-primary"
        >
          Apply Filters
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RoomSearch',
  props: {
    rooms: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      searchQuery: '',
      priceRange: '',
      roomType: '',
      showAdvancedFilters: false,
      selectedFeatures: [],
      selectedCapacity: '',
      availableOnly: false,
      showSpecialOffers: false,
      availableFeatures: [
        'Jacuzzi',
        'Premium Equipment',
        'Enhanced Equipment',
        'Soundproofing',
        'Private Bathroom',
        'Air Conditioning',
        'WiFi',
        'TV',
        'Mini Bar',
        'Room Service'
      ],
      capacities: ['1 Person', '2 People', '3+ People']
    }
  },
  computed: {
    totalRooms() {
      return this.rooms.length
    },
    filteredRooms() {
      let filtered = [...this.rooms]
      
      // Search query filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        filtered = filtered.filter(room => 
          room.name.toLowerCase().includes(query) ||
          room.description.toLowerCase().includes(query) ||
          room.features.some(feature => feature.toLowerCase().includes(query))
        )
      }
      
      // Price range filter
      if (this.priceRange) {
        const [min, max] = this.priceRange.split('-').map(Number)
        filtered = filtered.filter(room => {
          if (max) {
            return room.price >= min && room.price <= max
          } else {
            return room.price >= min
          }
        })
      }
      
      // Room type filter
      if (this.roomType) {
        filtered = filtered.filter(room => room.type === this.roomType)
      }
      
      // Features filter
      if (this.selectedFeatures.length > 0) {
        filtered = filtered.filter(room => 
          this.selectedFeatures.every(feature => 
            room.features.includes(feature)
          )
        )
      }
      
      // Capacity filter
      if (this.selectedCapacity) {
        filtered = filtered.filter(room => room.capacity === this.selectedCapacity)
      }
      
      // Availability filter
      if (this.availableOnly) {
        filtered = filtered.filter(room => room.available)
      }
      
      // Special offers filter
      if (this.showSpecialOffers) {
        filtered = filtered.filter(room => room.specialOffer)
      }
      
      return filtered
    }
  },
  methods: {
    applyFilters() {
      this.$emit('filters-applied', this.filteredRooms)
    },
    clearFilters() {
      this.searchQuery = ''
      this.priceRange = ''
      this.roomType = ''
      this.selectedFeatures = []
      this.selectedCapacity = ''
      this.availableOnly = false
      this.showSpecialOffers = false
      this.$emit('filters-applied', this.rooms)
    }
  },
  watch: {
    filteredRooms: {
      handler() {
        this.$emit('filters-applied', this.filteredRooms)
      },
      immediate: true
    }
  }
}
</script> 