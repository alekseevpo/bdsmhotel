<template>
  <div class="pt-16">
    <!-- Header -->
    <section class="py-20 px-4 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm">
      <div class="max-w-4xl mx-auto text-center">
        <h1 class="text-5xl md:text-6xl font-elegant font-bold text-bdsm-gold mb-6">
          Gift Certificates
        </h1>
        <p class="text-xl text-white mb-8 max-w-3xl mx-auto leading-relaxed">
          Perfect gifts for your loved ones or special occasions. Our certificates offer flexible experiences 
          and can be customized to your preferences.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/33748273880?text=Hi! I'm interested in gift certificates. Can you tell me more?"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary text-lg px-8 py-4 flex items-center justify-center"
          >
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
            </svg>
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>

    <!-- Certificates Grid -->
    <section class="py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <!-- Filters -->
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-12">
          <div class="flex items-center gap-3 w-full lg:w-auto">
            <input
              v-model.trim="searchQuery"
              type="text"
              id="certSearch"
              name="certSearch"
              placeholder="Search certificates..."
              class="input-field w-full lg:w-72"
              aria-label="Search certificates"
            />
            <select v-model="typeFilter" class="select-field w-40" id="certTypeFilter" name="certType" aria-label="Filter by type">
              <option value="">All types</option>
              <option value="night">Night</option>
              <option value="hours">Hours</option>
              <option value="custom">Custom</option>
            </select>
            <select v-model="difficultyFilter" class="select-field w-40" id="certDifficultyFilter" name="certDifficulty" aria-label="Filter by difficulty">
              <option value="">All difficulties</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          <div class="flex items-center gap-3">
            <select v-model="sortBy" class="select-field w-40" id="certSortBy" name="certSortBy" aria-label="Sort by">
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="validityDays">Sort by Validity</option>
            </select>
            <button @click="toggleSortDir" class="btn-secondary px-4 py-2">
              {{ sortDir === 'asc' ? 'Asc' : 'Desc' }}
            </button>
          </div>
        </div>

        <!-- Certificates -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="certificate in filteredSortedCertificates" 
            :key="certificate.id"
            class="certificate-card bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-6 hover:border-bdsm-gold/40 transition-all duration-300 hover:scale-105 h-full flex flex-col"
          >
                         <div class="text-center mb-6">
              <div class="w-16 h-16 bg-bdsm-gold rounded-full flex items-center justify-center mx-auto mb-4" aria-hidden="true">
                <svg class="w-8 h-8 text-bdsm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24" role="img" aria-label="Certificate icon">
                  <title>Certificate icon</title>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"></path>
                </svg>
              </div>
              <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-2">{{ certificate.name }}</h3>
              <p class="text-gray-300 text-sm mb-4">{{ certificate.shortDescription }}</p>
              
              <!-- Price Display -->
              <div class="mb-4">
                <div v-if="certificate.discount > 0" class="text-sm text-gray-400 line-through mb-1">
                  {{ certificate.originalPrice }}€
                </div>
                <div class="text-2xl font-bold text-white mb-1" aria-live="polite">
                  {{ certificate.price }}€
                  <span v-if="certificate.type === 'custom'" class="text-sm">/hour</span>
                </div>
                <div v-if="certificate.discount > 0" class="text-sm text-green-400">
                  -{{ certificate.discount }}% OFF
                </div>
              </div>
              
              <!-- Duration and Validity -->
              <div class="text-sm text-gray-400 mb-4">
                <div>{{ certificate.questDuration }}</div>
                <div>{{ certificate.validityDays }} days validity</div>
              </div>
            </div>
            
            <!-- Features -->
            <div class="space-y-2 mb-6">
              <div 
                v-for="feature in getCertificateFeatures(certificate)" 
                :key="feature"
                class="flex items-center text-sm text-gray-300"
              >
                <svg class="w-4 h-4 text-bdsm-gold mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                {{ feature }}
              </div>
            </div>
            
            <!-- Action Buttons -->
            <div class="space-y-3 mt-auto">
              <router-link 
                :to="`/certificate/${certificate.id}`" 
                class="btn-primary w-full text-center"
              >
                View Details
              </router-link>
              <div class="text-center">
                <a
                  :href="`https://wa.me/33748273880?text=${encodeURIComponent(getWhatsAppMessage(certificate))}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-green-500 hover:text-green-400 text-sm underline underline-offset-2"
                >
                  Want to clarify something? WhatsApp here!
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <!-- No Results Message -->
        <div v-if="filteredSortedCertificates.length === 0" class="text-center py-16">
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="text-2xl font-elegant font-bold text-bdsm-gold mb-4">No Certificates Found</h3>
          <p class="text-gray-300 mb-6">
            Try adjusting your search criteria or filters to find available certificates.
          </p>
          <button 
            @click="clearFilters"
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
          Perfect Gifts for Every Occasion
        </h2>
        <p class="text-xl text-white mb-8">
          Our gift certificates are perfect for birthdays, anniversaries, or just because. 
          Give the gift of unforgettable experiences.
        </p>
        <a
          href="https://wa.me/33748273880?text=Hi! I'd like to purchase a gift certificate. Can you help me choose the perfect one?"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary text-lg px-8 py-4 inline-flex items-center"
        >
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
          </svg>
          Purchase Certificate
        </a>
      </div>
    </section>
  </div>
</template>

<script>
import { certificates } from '../data/certificates.js'

export default {
  name: 'Certificates',
  data() {
    return {
      certificates: certificates,
      searchQuery: '',
      typeFilter: '',
      difficultyFilter: '',
      sortBy: 'name',
      sortDir: 'asc'
    }
  },
  computed: {
    filteredSortedCertificates() {
      let list = [...this.certificates]
      
      // filter by search
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase()
        list = list.filter(c =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.shortDescription.toLowerCase().includes(q)
        )
      }
      
      // filter by type
      if (this.typeFilter) {
        list = list.filter(c => c.type === this.typeFilter)
      }
      
      // filter by difficulty
      if (this.difficultyFilter) {
        list = list.filter(c => c.difficulty === this.difficultyFilter)
      }
      
      // sort
      const key = this.sortBy
      const dir = this.sortDir === 'asc' ? 1 : -1
      list.sort((a,b) => {
        let va, vb
        if (key === 'price') {
          va = a.price
          vb = b.price
        } else if (key === 'validityDays') {
          va = a.validityDays
          vb = b.validityDays
        } else {
          va = a[key]
          vb = b[key]
        }
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
        return String(va).localeCompare(String(vb)) * dir
      })
      
      return list
    }
  },
  methods: {
    toggleSortDir() {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc'
    },
    clearFilters() {
      this.searchQuery = ''
      this.typeFilter = ''
      this.difficultyFilter = ''
      this.sortBy = 'name'
      this.sortDir = 'asc'
    },
    getCertificateFeatures(certificate) {
      const features = []
      
      if (certificate.includesEquipment) features.push('Equipment included')
      if (certificate.includesGameMaster) features.push('Game master included')
      if (certificate.includesChampagne) features.push('Champagne included')
      if (certificate.includesPhotoSession) features.push('Photo session included')
      
      features.push(`${certificate.maxParticipants} max participants`)
      features.push(`${certificate.validityDays} days validity`)
      
      return features
    },
    getWhatsAppMessage(certificate) {
      return `Hi! I'm interested in the ${certificate.name} gift certificate. Can you tell me more about availability and how to purchase it?`
    }
  }
}
</script>

<style scoped>
/* Input field styles */
.input-field {
  @apply bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-colors;
}

.select-field {
  @apply bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-lg px-4 py-2 text-white focus:border-bdsm-gold focus:outline-none transition-colors;
}

/* Button styles */
.btn-primary {
  @apply bg-bdsm-gold text-bdsm-dark px-6 py-3 rounded-lg font-semibold hover:bg-bdsm-gold/90 transition-all duration-200;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.3);
}

.btn-secondary {
  @apply bg-transparent text-white border border-bdsm-gold px-6 py-3 rounded-lg font-semibold hover:bg-bdsm-gold hover:text-bdsm-dark transition-all duration-200;
}

.btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.2);
}

/* Certificate card styles */
.certificate-card {
  @apply transition-all duration-300;
  min-height: 28rem; /* unified height */
}

.certificate-card:hover {
  @apply transform scale-105;
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.15);
}
</style> 