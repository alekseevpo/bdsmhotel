<template>
  <section v-if="activeStats.length > 0 || activeAdditionalStats.length > 0" class="py-12 px-4 relative z-10">
    <div class="max-w-7xl mx-auto">
              <div class="bg-black/40 backdrop-blur-md border border-bdsm-gold/30 rounded-2xl p-8 relative overflow-hidden">
          <!-- Decorative corner elements -->
          <div class="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-bdsm-gold/40 rounded-tl-2xl"></div>
          <div class="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-bdsm-gold/40 rounded-tr-2xl"></div>
          <div class="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-bdsm-gold/40 rounded-bl-2xl"></div>
          <div class="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-bdsm-gold/40 rounded-br-2xl"></div>
          
          <h2 class="section-title text-center text-bdsm-gold mb-4">{{ contentSettings.stats?.title || 'By the Numbers' }}</h2>
        <p class="text-xl text-white text-center mb-12 max-w-3xl mx-auto italic">
          {{ contentSettings.stats?.subtitle || 'Discover why we\'re the leading choice for luxury BDSM experiences worldwide.' }}
        </p>
      
      <!-- Main Stats -->
      <div v-if="activeStats.length > 0" class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div 
          v-for="stat in activeStats" 
          :key="stat.id"
          class="stat-card text-center group hover:scale-105 transition-all duration-500 relative overflow-hidden"
        >
          <!-- Hover effect border -->
          <div class="absolute inset-0 rounded-xl bg-gradient-to-r from-bdsm-gold/0 via-bdsm-gold/20 to-bdsm-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <!-- Stylish Badge Instead of Circle -->
          <div class="stat-badge-wrapper mb-6">
            <div :class="['stat-badge', 'stat-badge-' + stat.color, 'group-hover:stat-badge-' + stat.color + '-hover']">
              <component :is="getIcon(stat.icon)" class="w-6 h-6" />
            </div>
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
      
      <!-- Additional Info with Stylish Badges -->
      <div v-if="activeAdditionalStats.length > 0" class="mt-16 text-center">
        <div class="grid md:grid-cols-3 gap-8">
          <div 
            v-for="stat in activeAdditionalStats" 
            :key="stat.id"
            class="additional-stat-card text-center group hover:scale-105 transition-all duration-500"
          >
            <div class="stat-badge-wrapper mb-4">
              <div :class="['stat-badge', 'stat-badge-' + stat.color, 'stat-badge-sm', 'group-hover:stat-badge-' + stat.color + '-hover']">
                <component :is="getAdditionalIcon(stat.id)" class="w-5 h-5" />
              </div>
            </div>
            <div class="text-3xl font-elegant font-bold text-bdsm-gold mb-2">{{ stat.value }}</div>
            <p class="text-white">{{ stat.label }}</p>
          </div>
        </div>
      </div>
      
      <!-- Debug Info (only in development) -->
      <div v-if="isDev" class="mt-8 p-4 bg-gray-800 rounded text-xs text-gray-400">
        <div>Debug: {{ activeStats.length }} main stats, {{ activeAdditionalStats.length }} additional stats</div>
        <div v-for="stat in activeStats" :key="stat.id" class="mt-1">
          {{ stat.label }}: {{ stat.value }}{{ stat.suffix }} ({{ stat.isActive ? 'Active' : 'Inactive' }})
        </div>
      </div>
      </div>
    </div>
  </section>
</template>

<script>
import { getActiveStats, getActiveAdditionalStats } from '../data/stats.js'
import { loadContentSettings } from '../data/contentSettings.js'
import { h } from 'vue'

// Icon components for main stats
const GuestIcon = {
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'stroke-width': '2',
          d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
        })
      ]
    )
  }
}

const SatisfactionIcon = {
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'stroke-width': '2',
          d: 'M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
        })
      ]
    )
  }
}

const RoomIcon = {
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'stroke-width': '2',
          d: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4'
        })
      ]
    )
  }
}

const CalendarIcon = {
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'stroke-width': '2',
          d: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
        })
      ]
    )
  }
}

// Icon components for additional stats
const SupportIcon = {
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'stroke-width': '2',
          d: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z'
        })
      ]
    )
  }
}

const DiscretionIcon = {
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'stroke-width': '2',
          d: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z'
        })
      ]
    )
  }
}

const RatingIcon = {
  render() {
    return h(
      'svg',
      { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' },
      [
        h('path', {
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'stroke-width': '2',
          d: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z'
        })
      ]
    )
  }
}

export default {
  name: 'Stats',
  data() {
    return {
      activeStats: [],
      activeAdditionalStats: [],
      storageCheckInterval: null,
      isDev: import.meta.env.DEV,
      contentSettings: {}
    }
  },
  mounted() {
    this.loadStats()
    this.loadContentSettings()
    this.animateCounters()
    
    // Listen for storage changes to update stats in real-time
    window.addEventListener('storage', this.handleStorageChange)
    
    // Also check for changes periodically (for same-tab updates)
    this.storageCheckInterval = setInterval(() => {
      this.loadStats()
      this.loadContentSettings()
    }, 1000) // Check every second
  },
  beforeUnmount() {
    window.removeEventListener('storage', this.handleStorageChange)
    if (this.storageCheckInterval) {
      clearInterval(this.storageCheckInterval)
    }
  },
  methods: {
    loadStats() {
      this.activeStats = getActiveStats()
      this.activeAdditionalStats = getActiveAdditionalStats()
      
      // Debug logging
      console.log('Stats component - Loaded stats:', {
        activeStats: this.activeStats,
        activeAdditionalStats: this.activeAdditionalStats,
        totalActive: this.activeStats.length + this.activeAdditionalStats.length
      })
    },
    loadContentSettings() {
      this.contentSettings = loadContentSettings()
    },
    getIcon(iconName) {
      const icons = {
        guest: GuestIcon,
        satisfaction: SatisfactionIcon,
        room: RoomIcon,
        calendar: CalendarIcon
      }
      return icons[iconName] || GuestIcon
    },
    getAdditionalIcon(statId) {
      const icons = {
        support: SupportIcon,
        discretion: DiscretionIcon,
        rating: RatingIcon
      }
      return icons[statId] || SupportIcon
    },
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
    },
    handleStorageChange(event) {
      if (event.key === 'activeStats' || event.key === 'activeAdditionalStats') {
        this.loadStats()
      }
    }
  }
}
</script>

<style scoped>
/* Stat card styles */
.stat-card {
  @apply bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-6;
}

.additional-stat-card {
  @apply bg-bdsm-dark/30 backdrop-blur-sm border border-bdsm-gold/20 rounded-lg p-4;
}

/* Stylish badge styles */
.stat-badge-wrapper {
  @apply flex justify-center;
}

.stat-badge {
  @apply relative flex items-center justify-center rounded-2xl shadow-lg transition-all duration-300 transform;
  width: 80px;
  height: 80px;
}

.stat-badge-sm {
  width: 60px;
  height: 60px;
}

/* Badge color variants */
.stat-badge-gold {
  @apply bg-gradient-to-br from-yellow-400 to-yellow-600 text-yellow-900;
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.3);
}

.stat-badge-gold-hover {
  @apply bg-gradient-to-br from-yellow-300 to-yellow-500;
  box-shadow: 0 12px 35px rgba(245, 158, 11, 0.4);
  transform: translateY(-2px);
}

.stat-badge-purple {
  @apply bg-gradient-to-br from-purple-400 to-purple-600 text-white;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.3);
}

.stat-badge-purple-hover {
  @apply bg-gradient-to-br from-purple-300 to-purple-500;
  box-shadow: 0 12px 35px rgba(147, 51, 234, 0.4);
  transform: translateY(-2px);
}

.stat-badge-burgundy {
  @apply bg-gradient-to-br from-red-600 to-red-800 text-white;
  box-shadow: 0 8px 25px rgba(220, 38, 38, 0.3);
}

.stat-badge-burgundy-hover {
  @apply bg-gradient-to-br from-red-500 to-red-700;
  box-shadow: 0 12px 35px rgba(220, 38, 38, 0.4);
  transform: translateY(-2px);
}

.stat-badge-red {
  @apply bg-gradient-to-br from-red-500 to-red-700 text-white;
  box-shadow: 0 8px 25px rgba(239, 68, 68, 0.3);
}

.stat-badge-red-hover {
  @apply bg-gradient-to-br from-red-400 to-red-600;
  box-shadow: 0 12px 35px rgba(239, 68, 68, 0.4);
  transform: translateY(-2px);
}

.stat-badge-green {
  @apply bg-gradient-to-br from-green-400 to-green-600 text-white;
  box-shadow: 0 8px 25px rgba(34, 197, 94, 0.3);
}

.stat-badge-green-hover {
  @apply bg-gradient-to-br from-green-300 to-green-500;
  box-shadow: 0 12px 35px rgba(34, 197, 94, 0.4);
  transform: translateY(-2px);
}

.stat-badge-blue {
  @apply bg-gradient-to-br from-blue-400 to-blue-600 text-white;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
}

.stat-badge-blue-hover {
  @apply bg-gradient-to-br from-blue-300 to-blue-500;
  box-shadow: 0 12px 35px rgba(59, 130, 246, 0.4);
  transform: translateY(-2px);
}

/* Enhanced hover effects */
.stat-card:hover .stat-badge {
  transform: scale(1.05) translateY(-2px);
}

.additional-stat-card:hover .stat-badge {
  transform: scale(1.1) translateY(-2px);
}

/* Counter animation */
.counter {
  @apply inline-block;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .stat-badge {
    width: 70px;
    height: 70px;
  }
  
  .stat-badge-sm {
    width: 50px;
    height: 50px;
  }
}
</style> 