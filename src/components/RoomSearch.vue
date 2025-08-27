<template>
  <div class="bg-bdsm-dark/80 backdrop-blur-sm border border-bdsm-gold/30 rounded-xl p-4 mb-6">
    <div class="flex flex-wrap items-center gap-4">
      <!-- Search Input -->
      <div class="flex-1 min-w-64">
        <div class="relative">
          <input
            id="search-input"
            v-model="searchQuery"
            type="text"
            class="w-full px-4 py-3 bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
            placeholder="Search rooms by name, description, or features..."
          />
          <svg
            class="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
        </div>
      </div>

      <!-- Level Filter -->
      <div class="min-w-32">
        <select
          id="level-filter"
          v-model="levelFilter"
          class="w-full px-4 py-3 bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none transition-all duration-300"
        >
          <option value="">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
          <option value="premium">Premium</option>
          <option value="ultimate">Ultimate</option>
        </select>
      </div>

      <!-- Price Range -->
      <div class="min-w-32">
        <select
          id="price-filter"
          v-model="priceRange"
          class="w-full px-4 py-3 bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none transition-all duration-300"
        >
          <option value="">All Prices</option>
          <option value="0-150">€0 - €150</option>
          <option value="150-300">€150 - €300</option>
          <option value="300-600">€300 - €600</option>
          <option value="600+">€600+</option>
        </select>
      </div>

      <!-- Features Toggle -->
      <div class="min-w-32">
        <button
          class="btn-secondary py-2 px-4 text-sm"
          :class="{ 'bg-bdsm-gold text-bdsm-dark': showFeatures }"
          aria-controls="features-filter"
          :aria-expanded="showFeatures.toString()"
          @click="showFeatures = !showFeatures"
        >
          {{ showFeatures ? 'Hide' : 'Show' }} Features
        </button>
      </div>

      <!-- Clear Filters -->
      <button
        class="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
        name="clearFilters"
        aria-label="Clear all filters"
        @click="clearFilters"
      >
        Clear All
      </button>
    </div>

    <!-- Features Filter (Collapsible) -->
    <div v-if="showFeatures" id="features-filter" class="mt-4 pt-4 border-t border-bdsm-gold/20">
      <div class="flex flex-wrap gap-3">
        <label v-for="feature in availableFeatures" :key="feature" class="flex items-center">
          <input
            :id="`feature-${feature}`"
            v-model="selectedFeatures"
            :value="feature"
            type="checkbox"
            class="mr-2 w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 rounded focus:ring-bdsm-gold focus:ring-2"
            name="features"
          />
          <span class="text-gray-300 text-sm">{{ feature }}</span>
        </label>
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
      required: true,
    },
  },
  emits: ['filters-applied'],
  data() {
    return {
      searchQuery: '',
      priceRange: '',
      levelFilter: '',
      showFeatures: false,
      selectedFeatures: [],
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
        'Room Service',
      ],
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
        filtered = filtered.filter(
          room =>
            room.name.toLowerCase().includes(query) ||
            (room.shortDescription && room.shortDescription.toLowerCase().includes(query)) ||
            room.features.some(feature => feature.toLowerCase().includes(query))
        )
      }

      // Price range filter
      if (this.priceRange) {
        const [min, max] = this.priceRange.split('-').map(Number)
        filtered = filtered.filter(room => {
          if (max) {
            return room.pricePerNight >= min && room.pricePerNight <= max
          } else {
            return room.pricePerNight >= min
          }
        })
      }

      // Level filter
      if (this.levelFilter) {
        filtered = filtered.filter(
          room => room.level === this.levelFilter || room.category === this.levelFilter
        )
      }

      // Features filter
      if (this.selectedFeatures.length > 0) {
        filtered = filtered.filter(room =>
          this.selectedFeatures.every(feature => room.features.includes(feature))
        )
      }

      return filtered
    },
  },
  watch: {
    filteredRooms: {
      handler() {
        this.$emit('filters-applied', this.filteredRooms)
      },
      immediate: true,
    },
  },
  methods: {
    applyFilters() {
      this.$emit('filters-applied', this.filteredRooms)
    },
    clearFilters() {
      this.searchQuery = ''
      this.priceRange = ''
      this.levelFilter = ''
      this.selectedFeatures = []
      this.showFeatures = false
      this.$emit('filters-applied', this.rooms)
    },
  },
}
</script>
