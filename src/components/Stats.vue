<template>
  <section class="py-20 px-4 bg-gradient-to-r from-bdsm-purple/20 to-bdsm-red/20">
    <div class="max-w-7xl mx-auto">
      <h2 class="section-title text-center">By the Numbers</h2>
      <p class="text-xl text-white text-center mb-16 max-w-3xl mx-auto">
        Discover why we're the leading choice for luxury BDSM experiences worldwide.
      </p>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div 
          v-for="stat in stats" 
          :key="stat.id"
          class="card text-center group hover:scale-105 transition-all duration-500"
        >
          <div class="w-20 h-20 bg-bdsm-gold rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-bdsm-burgundy transition-colors duration-500">
            <component :is="stat.icon" class="w-10 h-10 text-bdsm-dark" />
          </div>
          
          <div class="mb-4">
            <div class="text-4xl font-elegant font-bold text-bdsm-gold mb-2">
              <span class="counter" :data-target="stat.value">0</span>
              <span v-if="stat.suffix" class="text-2xl">{{ stat.suffix }}</span>
            </div>
            <h3 class="text-xl font-semibold text-white">{{ stat.label }}</h3>
          </div>
          
          <p class="text-gray-300 text-sm">{{ stat.description }}</p>
        </div>
      </div>
      
      <!-- Additional Info -->
      <div class="mt-16 text-center">
        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center">
            <div class="text-3xl font-elegant font-bold text-bdsm-gold mb-2">24/7</div>
            <p class="text-white">Support Available</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-elegant font-bold text-bdsm-gold mb-2">100%</div>
            <p class="text-white">Discretion Guaranteed</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-elegant font-bold text-bdsm-gold mb-2">5★</div>
            <p class="text-white">Guest Rating</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Stats',
  data() {
    return {
      stats: [
        {
          id: 1,
          value: 5000,
          suffix: '+',
          label: 'Happy Guests',
          description: 'Satisfied customers who have experienced our luxury services',
          icon: 'GuestIcon'
        },
        {
          id: 2,
          value: 98,
          suffix: '%',
          label: 'Satisfaction Rate',
          description: 'Guests who rate their experience as excellent or very good',
          icon: 'SatisfactionIcon'
        },
        {
          id: 3,
          value: 5,
          suffix: '',
          label: 'Luxury Rooms',
          description: 'Uniquely designed spaces for every preference and experience level',
          icon: 'RoomIcon'
        },
        {
          id: 4,
          value: 365,
          suffix: '',
          label: 'Days Open',
          description: 'Available year-round for your convenience and pleasure',
          icon: 'CalendarIcon'
        }
      ]
    }
  },
  mounted() {
    this.animateCounters()
  },
  methods: {
    animateCounters() {
      const counters = document.querySelectorAll('.counter')
      
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'))
        const duration = 2000 // 2 seconds
        const increment = target / (duration / 16) // 60fps
        let current = 0
        
        const updateCounter = () => {
          current += increment
          if (current < target) {
            counter.textContent = Math.floor(current)
            requestAnimationFrame(updateCounter)
          } else {
            counter.textContent = target
          }
        }
        
        updateCounter()
      })
    }
  }
}
</script>

<script setup>
// Icon components
const GuestIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
    </svg>
  `
}

const SatisfactionIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
    </svg>
  `
}

const RoomIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
    </svg>
  `
}

const CalendarIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
    </svg>
  `
}
</script> 