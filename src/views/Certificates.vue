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
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7v10c0 5.55 3.84 9.739 9 9.899 5.16-.16 9-4.349 9-9.899V7l-10-5z"/>
          </svg>
          <span>{{ certificates.length }} Exclusive Gift Certificates with NFT</span>
        </div>
        
        <h1 class="text-3xl md:text-5xl lg:text-6xl font-elegant font-bold text-transparent bg-clip-text bg-gradient-to-r from-bdsm-gold via-bdsm-gold to-bdsm-purple mb-6">
          Gift Certificates
        </h1>
        <p class="text-lg md:text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
          Perfect gifts for your loved ones or special occasions. Our certificates offer flexible
          experiences and can be customized to your preferences. Each purchase includes a unique NFT!
        </p>
        <div class="flex flex-wrap justify-center items-center gap-3">

          <a
            href="https://wa.me/447418319369?text=Hi! I need help with gift certificates. Can you assist me?"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-secondary px-6 py-2 text-sm group"
          >
            <svg class="w-4 h-4 inline mr-2 group-hover:animate-pulse" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
              />
            </svg>
            Ask Support
          </a>
          <router-link to="/rooms" class="btn-secondary px-6 py-2 text-sm group">
            <svg class="w-4 h-4 inline mr-2 group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
            </svg>
            View Rooms
          </router-link>
        </div>
      </div>
    </section>

    <!-- Tabs Navigation -->
    <section class="py-8 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="flex justify-center mb-8">
          <div class="bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/30 rounded-xl p-1 flex">
            <button
              :class="`px-5 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                activeTab === 'browse'
                  ? 'bg-bdsm-gold text-bdsm-dark'
                  : 'text-gray-300 hover:text-white hover:bg-bdsm-gold/10'
              }`"
              @click="activeTab = 'browse'"
            >
              <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              Browse Certificates
            </button>
            <button
              :class="`px-5 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                activeTab === 'redeem'
                  ? 'bg-bdsm-gold text-bdsm-dark'
                  : 'text-gray-300 hover:text-white hover:bg-bdsm-gold/10'
              }`"
              @click="activeTab = 'redeem'"
            >
              <svg class="w-4 h-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Redeem Certificate
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Browse Certificates Tab -->
    <section v-if="activeTab === 'browse'" class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <!-- Search and Filters - Mobile Optimized -->
        <div class="mb-8">
          <!-- Mobile: Search Bar -->
          <div class="mb-6">
            <div class="relative">
              <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
              </svg>
              <input
                id="certSearch"
                v-model.trim="searchQuery"
                type="text"
                name="certSearch"
                placeholder="Search certificates..."
                class="w-full pl-10 pr-4 py-3 bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-xl text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                aria-label="Search certificates"
              />
              <div v-if="searchQuery" class="absolute right-3 top-1/2 transform -translate-y-1/2">
                <button @click="searchQuery = ''" class="text-gray-400 hover:text-white">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Mobile: Filters Toggle Button -->
          <div class="md:hidden mb-4">
            <button
              @click="showMobileFilters = !showMobileFilters"
              class="w-full flex items-center justify-between p-3 bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-xl text-white hover:border-bdsm-gold/50 transition-all duration-300"
            >
              <div class="flex items-center space-x-2">
                <svg class="w-5 h-5 text-bdsm-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"/>
                </svg>
                <span class="font-medium">Filters & Sort</span>
                <span v-if="hasActiveFilters" class="px-2 py-1 bg-bdsm-gold/20 text-bdsm-gold text-xs rounded-full">
                  {{ activeFiltersCount }}
                </span>
              </div>
              <svg 
                class="w-5 h-5 transition-transform duration-300" 
                :class="showMobileFilters ? 'rotate-180' : ''"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
          </div>

          <!-- Mobile: Collapsible Filters -->
          <transition name="mobile-filters">
            <div v-if="showMobileFilters || !isMobile" class="space-y-4 md:space-y-0">
              <!-- Desktop: Horizontal Layout -->
              <div class="hidden md:flex md:items-center md:justify-between gap-4">
                <div class="flex items-center gap-3">
                  <select
                    id="certTypeFilter"
                    v-model="typeFilter"
                    class="select-field w-40"
                    name="certType"
                    aria-label="Filter by type"
                  >
                    <option value="">All types</option>
                    <option value="night">Night</option>
                    <option value="hours">Hours</option>
                    <option value="custom">Custom</option>
                  </select>
                  <select
                    id="certDifficultyFilter"
                    v-model="difficultyFilter"
                    class="select-field w-40"
                    name="certDifficulty"
                    aria-label="Filter by difficulty"
                  >
                    <option value="">All difficulties</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>
                <div class="flex items-center gap-3">
                  <select
                    id="certSortBy"
                    v-model="sortBy"
                    class="select-field w-40"
                    name="certSortBy"
                    aria-label="Sort by"
                  >
                    <option value="name">Sort by Name</option>
                    <option value="price">Sort by Price</option>
                    <option value="validityDays">Sort by Validity</option>
                  </select>
                  <button class="btn-secondary px-4 py-2" @click="toggleSortDir">
                    {{ sortDir === 'asc' ? 'Asc' : 'Desc' }}
                  </button>
                </div>
              </div>

              <!-- Mobile: Vertical Layout -->
              <div class="md:hidden space-y-4">
                <!-- Filter Row 1 -->
                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Type</label>
                    <select
                      v-model="typeFilter"
                      class="w-full p-3 bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                    >
                      <option value="">All types</option>
                      <option value="night">Night</option>
                      <option value="hours">Hours</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Difficulty</label>
                    <select
                      v-model="difficultyFilter"
                      class="w-full p-3 bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                    >
                      <option value="">All difficulties</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                </div>

                <!-- Filter Row 2 -->
                <div class="grid grid-cols-3 gap-3">
                  <div class="col-span-2">
                    <label class="block text-sm font-medium text-gray-300 mb-2">Sort by</label>
                    <select
                      v-model="sortBy"
                      class="w-full p-3 bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none transition-all duration-300"
                    >
                      <option value="name">Name</option>
                      <option value="price">Price</option>
                      <option value="validityDays">Validity</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-300 mb-2">Order</label>
                    <button 
                      class="w-full p-3 bg-bdsm-gold/20 hover:bg-bdsm-gold/30 border border-bdsm-gold/40 rounded-lg text-bdsm-gold font-medium transition-all duration-300 flex items-center justify-center"
                      @click="toggleSortDir"
                    >
                      <svg v-if="sortDir === 'asc'" class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 11l5-5m0 0l5 5m-5-5v12"/>
                      </svg>
                      <svg v-else class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 13l-5 5m0 0l-5-5m5 5V6"/>
                      </svg>
                      {{ sortDir === 'asc' ? 'A-Z' : 'Z-A' }}
                    </button>
                  </div>
                </div>

                <!-- Clear Filters Button -->
                <div v-if="hasActiveFilters" class="pt-2">
                  <button
                    @click="clearAllFilters"
                    class="w-full p-3 bg-red-600/20 hover:bg-red-600/30 border border-red-400/40 rounded-lg text-red-400 font-medium transition-all duration-300 flex items-center justify-center"
                  >
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                    </svg>
                    Clear All Filters
                  </button>
                </div>
              </div>
            </div>
          </transition>
        </div>

        <!-- Certificates -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          <div
            v-for="(certificate, index) in filteredSortedCertificates"
            :key="certificate.id"
            class="certificate-card group relative overflow-hidden"
            :style="{ 'animation-delay': `${index * 0.1}s` }"
          >
            <!-- NFT Image Header -->
            <div class="relative mb-4 overflow-hidden rounded-xl border border-bdsm-gold/20 group-hover:border-bdsm-gold/40 transition-all duration-300">
              <div class="absolute inset-0 bg-gradient-to-br from-bdsm-gold/10 via-transparent to-bdsm-purple/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
              <img
                v-if="certificate.nftImage"
                :src="certificate.nftImage"
                :alt="`${certificate.name} NFT artwork`"
                class="w-full h-32 md:h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              <div v-else class="w-full h-32 md:h-40 bg-gradient-to-br from-bdsm-gold/20 to-bdsm-purple/20 flex items-center justify-center">
                <svg
                  class="w-12 h-12 text-bdsm-gold"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  />
                </svg>
              </div>
              
              <!-- Category & Discount Badges -->
              <div class="absolute top-3 right-3 z-20 flex flex-col space-y-2">
                <span
                  :class="`px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
                    certificate.category === 'beginner'
                      ? 'bg-green-500/80 text-white'
                      : certificate.category === 'intermediate'
                        ? 'bg-blue-500/80 text-white'
                        : certificate.category === 'advanced'
                          ? 'bg-purple-500/80 text-white'
                          : certificate.category === 'luxury'
                            ? 'bg-bdsm-gold/80 text-bdsm-dark'
                            : 'bg-gray-500/80 text-white'
                  }`"
                >
                  {{
                    certificate.category === 'beginner'
                      ? 'Beginner'
                      : certificate.category === 'intermediate'
                        ? 'Intermediate'
                        : certificate.category === 'advanced'
                          ? 'Advanced'
                          : certificate.category === 'luxury'
                            ? 'Luxury'
                            : 'Special'
                  }}
                </span>
                <div v-if="certificate.discount > 0" class="bg-red-500/90 text-white px-2 py-1 rounded-full text-xs font-bold backdrop-blur-sm">
                  -{{ certificate.discount }}%
                </div>
              </div>
              
              <!-- NFT Badge -->
              <div class="absolute bottom-3 left-3 z-20">
                <div class="bg-bdsm-purple/80 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-medium flex items-center space-x-1">
                  <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 9.739 9 9.899 5.16-.16 9-4.349 9-9.899V7l-10-5z"/>
                  </svg>
                  <span>NFT</span>
                </div>
              </div>
            </div>

            <div class="text-center mb-4">
              <h3 class="text-lg md:text-xl font-elegant font-bold text-bdsm-gold mb-2 group-hover:text-bdsm-gold/90 transition-colors duration-300">
                {{ certificate.name }}
              </h3>
              <p class="text-gray-300 text-sm mb-3 line-clamp-2">{{ certificate.shortDescription }}</p>

              <!-- Price Display -->
              <div class="mb-4">
                <div class="flex items-center justify-center space-x-2 mb-2">
                  <div
                    v-if="certificate.discount > 0"
                    class="text-sm text-gray-400 line-through"
                  >
                    {{ certificate.originalPrice }}€
                  </div>
                  <div class="text-2xl font-bold text-bdsm-gold" aria-live="polite">
                    {{ certificate.price }}€
                    <span v-if="certificate.type === 'custom'" class="text-sm text-gray-300">/hour</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Certificate Details Grid -->
            <div class="grid grid-cols-2 gap-2 mb-4 text-xs">
              <div class="flex items-center space-x-1 text-gray-400">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span v-if="certificate.hours">{{ certificate.hours }}h duration</span>
                <span v-else-if="certificate.type === 'night'">1 night</span>
                <span v-else>Custom duration</span>
              </div>
              <div class="flex items-center space-x-1 text-gray-400">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10a2 2 0 002 2h4a2 2 0 002-2V11a2 2 0 00-2-2H10a2 2 0 00-2 2z"/>
                </svg>
                <span>{{ certificate.validityDays }} days</span>
              </div>
              <div class="flex items-center space-x-1 text-gray-400">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/>
                </svg>
                <span>{{ certificate.type === 'night' ? 'Night' : certificate.type === 'hours' ? 'Hours' : 'Custom' }}</span>
              </div>
              <div class="flex items-center space-x-1 text-gray-400">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 9.739 9 9.899 5.16-.16 9-4.349 9-9.899V7l-10-5z"/>
                </svg>
                <span>NFT included</span>
              </div>
            </div>

            <!-- Key Features -->
            <div class="flex flex-wrap gap-1 mb-4">
              <span
                v-for="feature in certificate.features.slice(0, 3)"
                :key="feature"
                class="px-2 py-1 bg-bdsm-gold/20 text-bdsm-gold text-xs rounded-full border border-bdsm-gold/30 group-hover:bg-bdsm-gold/30 transition-colors duration-300"
              >
                {{ feature }}
              </span>
              <span
                v-if="certificate.features.length > 3"
                class="px-2 py-1 bg-gray-600/30 text-gray-400 text-xs rounded-full group-hover:bg-gray-600/50 transition-colors duration-300"
              >
                +{{ certificate.features.length - 3 }} more
              </span>
            </div>

            <!-- Action Buttons -->
            <div class="grid grid-cols-3 gap-2 mt-auto">
              <router-link
                :to="`/certificate/${certificate.id}`"
                class="bg-bdsm-dark/40 hover:bg-bdsm-gold/10 text-bdsm-gold border border-bdsm-gold/30 hover:border-bdsm-gold/50 text-center py-2 px-2 rounded-lg text-xs font-medium transition-all duration-300 group-hover:scale-105"
              >
                <svg class="w-3 h-3 inline mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
                <div>Details</div>
              </router-link>
              
              <button
                @click="buyCertificate(certificate)"
                class="bg-gradient-to-r from-emerald-600/20 to-green-600/20 hover:from-emerald-600/30 hover:to-green-600/30 text-emerald-400 border border-emerald-400/40 hover:border-emerald-400/60 text-center py-2 px-2 rounded-lg text-xs font-bold transition-all duration-300 hover:scale-105 group relative overflow-hidden"
              >
                <div class="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/10 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div class="relative z-10">
                  <svg class="w-3 h-3 inline mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v4a2 2 0 01-2 2H9a2 2 0 01-2-2v-4m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"/>
                  </svg>
                  <div>Buy Now</div>
                </div>
              </button>
              
              <a
                :href="`https://wa.me/447418319369?text=${encodeURIComponent(getWhatsAppMessage(certificate))}`"
                target="_blank"
                rel="noopener noreferrer"
                class="bg-green-600/20 hover:bg-green-600/30 text-green-400 border border-green-400/40 hover:border-green-400/60 text-center py-2 px-2 rounded-lg text-xs font-medium transition-all duration-300 hover:scale-105"
              >
                <svg class="w-3 h-3 inline mb-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                <div>Support</div>
              </a>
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
          <button class="btn-secondary" @click="clearFilters">Clear All Filters</button>
        </div>
      </div>
    </section>

    <!-- Redeem Certificate Tab -->
    <section v-else-if="activeTab === 'redeem'" class="py-12 px-4">
      <div class="max-w-4xl mx-auto">
        <div class="bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/30 rounded-xl p-8">
          <div class="text-center mb-8">
            <div class="w-20 h-20 bg-bdsm-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-10 h-10 text-bdsm-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-4">Redeem Your Certificate</h2>
            <p class="text-gray-300 max-w-2xl mx-auto">
              Enter your certificate code below to check its validity and redeem it for your booking.
            </p>
          </div>

          <!-- Certificate Code Input -->
          <div class="mb-6">
            <label for="certificateCode" class="block text-sm font-medium text-gray-300 mb-3">
              Certificate Code
            </label>
            <div class="relative">
              <input
                id="certificateCode"
                v-model="certificateCode"
                type="text"
                placeholder="e.g., BDSM-2024-ABCD1234"
                class="w-full px-4 py-3 bg-bdsm-dark/50 border border-bdsm-gold/30 rounded-lg text-white placeholder-gray-400 focus:border-bdsm-gold focus:outline-none transition-all duration-300 text-center text-lg font-mono"
                @input="validateCertificateCode"
                @keyup.enter="checkCertificate"
              />
              <div class="absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg v-if="certificateValidation.isValid" class="w-6 h-6 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <svg v-else-if="certificateCode && !certificateValidation.isValid" class="w-6 h-6 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
                </svg>
              </div>
            </div>
            <p v-if="certificateValidation.message" :class="`text-sm mt-2 ${certificateValidation.isValid ? 'text-green-400' : 'text-red-400'}`">
              {{ certificateValidation.message }}
            </p>
          </div>

          <!-- Check Certificate Button -->
          <div class="text-center mb-8">
            <button
              :disabled="!certificateCode.trim() || isCheckingCertificate"
              class="btn-primary px-8 py-3 text-lg"
              @click="checkCertificate"
            >
              <svg v-if="isCheckingCertificate" class="w-5 h-5 inline mr-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
              </svg>
              <svg v-else class="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              {{ isCheckingCertificate ? 'Checking...' : 'Check Certificate' }}
            </button>
          </div>

          <!-- Certificate Details (when found) -->
          <div v-if="foundCertificate" class="border border-bdsm-gold/30 rounded-xl p-6 mb-6">
            <div class="flex items-start justify-between mb-4">
              <div>
                <h3 class="text-xl font-bold text-bdsm-gold mb-2">{{ foundCertificate.templateData.name }}</h3>
                <p class="text-gray-300 text-sm">{{ foundCertificate.templateData.shortDescription }}</p>
              </div>
              <div class="text-right">
                <span :class="`px-3 py-1 rounded-full text-sm font-medium ${
                  foundCertificate.status === 'active' 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : foundCertificate.status === 'redeemed' 
                      ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                      : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                }`">
                  {{ foundCertificate.status === 'active' ? 'Active' : foundCertificate.status === 'redeemed' ? 'Redeemed' : 'Expired' }}
                </span>
              </div>
            </div>
            
            <div class="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p class="text-gray-400">Value:</p>
                <p class="text-bdsm-gold font-semibold">{{ foundCertificate.templateData.price }}€</p>
              </div>
              <div>
                <p class="text-gray-400">Valid Until:</p>
                <p class="text-white">{{ formatDate(foundCertificate.expiresAt) }}</p>
              </div>
              <div>
                <p class="text-gray-400">Purchased by:</p>
                <p class="text-white">{{ foundCertificate.purchaserInfo.name || 'N/A' }}</p>
              </div>
              <div>
                <p class="text-gray-400">Type:</p>
                <p class="text-white">{{ foundCertificate.templateData.type === 'night' ? '1 Night' : foundCertificate.templateData.hours ? `${foundCertificate.templateData.hours} Hours` : 'Custom' }}</p>
              </div>
            </div>

            <!-- Redeem Actions -->
            <div v-if="foundCertificate.status === 'active'" class="mt-6 pt-6 border-t border-bdsm-gold/20">
              <div class="flex flex-col md:flex-row gap-4">
                <router-link
                  to="/booking"
                  class="btn-primary flex-1 text-center py-3"
                >
                  <svg class="w-5 h-5 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10a2 2 0 002 2h4a2 2 0 002-2V11a2 2 0 00-2-2H10a2 2 0 00-2 2z"/>
                  </svg>
                  Use for Booking
                </router-link>
                <a
                  :href="`https://wa.me/447418319369?text=${encodeURIComponent(`Hi! I have certificate ${foundCertificate.code} and would like to redeem it. Can you help me with the booking?`)}`"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-secondary flex-1 text-center py-3"
                >
                  <svg class="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                  </svg>
                  Contact Support
                </a>
              </div>
            </div>

            <!-- Already Redeemed Info -->
            <div v-else-if="foundCertificate.status === 'redeemed'" class="mt-6 pt-6 border-t border-bdsm-gold/20 text-center">
              <p class="text-red-400 mb-2">This certificate has already been redeemed</p>
              <p class="text-gray-400 text-sm">Redeemed on: {{ formatDate(foundCertificate.redeemedAt) }}</p>
            </div>
          </div>

          <!-- Help Section -->
          <div class="bg-bdsm-gold/10 border border-bdsm-gold/30 rounded-xl p-6 text-center">
            <h3 class="text-lg font-semibold text-bdsm-gold mb-3">Need Help?</h3>
            <p class="text-gray-300 mb-4">
              Can't find your certificate or having issues? Our support team is here to help.
            </p>
            <a
              href="https://wa.me/447418319369?text=Hi! I need help with my gift certificate redemption."
              target="_blank"
              rel="noopener noreferrer"
              class="btn-secondary inline-flex items-center"
            >
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              Contact Support
            </a>
          </div>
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
          Our gift certificates are perfect for birthdays, anniversaries, or just because. Give the
          gift of unforgettable experiences.
        </p>
        <a
          href="https://wa.me/447418319369?text=Hi! I'd like to purchase a gift certificate. Can you help me choose the perfect one?"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary text-lg px-8 py-4 inline-flex items-center"
        >
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
            />
          </svg>
          Purchase Certificate
        </a>
      </div>
    </section>
  </div>
</template>

<script>
import { certificates } from '../data/certificates.js'
import { findCertificateByCode } from '../utils/storage.js'

export default {
  name: 'Certificates',
  data() {
    return {
      certificates: certificates,
      searchQuery: '',
      typeFilter: '',
      difficultyFilter: '',
      sortBy: 'name',
      sortDir: 'asc',
      
      // Tab management
      activeTab: 'browse', // 'browse' or 'redeem'
      
      // Certificate redemption
      certificateCode: '',
      foundCertificate: null,
      isCheckingCertificate: false,
      certificateValidation: {
        isValid: false,
        message: ''
      },
      
      // Mobile filters
      showMobileFilters: false,
    }
  },
  computed: {
    filteredSortedCertificates() {
      let list = [...this.certificates]

      // filter by search
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase()
        list = list.filter(
          c =>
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
      list.sort((a, b) => {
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
    },
    
    // Mobile filters helpers
    isMobile() {
      return window.innerWidth < 768
    },
    
    hasActiveFilters() {
      return this.typeFilter || this.difficultyFilter || this.searchQuery || this.sortBy !== 'name' || this.sortDir !== 'asc'
    },
    
    activeFiltersCount() {
      let count = 0
      if (this.typeFilter) count++
      if (this.difficultyFilter) count++
      if (this.searchQuery) count++
      if (this.sortBy !== 'name' || this.sortDir !== 'asc') count++
      return count
    },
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
    
    clearAllFilters() {
      this.clearFilters()
      this.showMobileFilters = false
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
    },
    
    // Certificate redemption methods
    validateCertificateCode() {
      const code = this.certificateCode.trim().toUpperCase()
      this.certificateCode = code
      
      // Basic format validation
      const codePattern = /^BDSM-\d{4}-[A-Z0-9]{8}$/
      
      if (!code) {
        this.certificateValidation = { isValid: false, message: '' }
      } else if (codePattern.test(code)) {
        this.certificateValidation = { isValid: true, message: 'Valid format' }
      } else {
        this.certificateValidation = { isValid: false, message: 'Invalid format. Expected: BDSM-YYYY-XXXXXXXX' }
      }
    },
    
    async checkCertificate() {
      if (!this.certificateCode.trim()) return
      
      this.isCheckingCertificate = true
      this.foundCertificate = null
      
      try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const certificate = findCertificateByCode(this.certificateCode.trim().toUpperCase())
        
        if (certificate) {
          this.foundCertificate = certificate
          this.certificateValidation = { isValid: true, message: 'Certificate found!' }
        } else {
          this.certificateValidation = { isValid: false, message: 'Certificate not found' }
        }
      } catch (error) {
        console.error('Error checking certificate:', error)
        this.certificateValidation = { isValid: false, message: 'Error checking certificate' }
      } finally {
        this.isCheckingCertificate = false
      }
    },
    
    formatDate(dateString) {
      if (!dateString) return 'N/A'
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    },
    
    buyCertificate(certificate) {
      // Navigate to specific certificate purchase
      this.$router.push(`/certificate-purchase/${certificate.id}`)
    },
    
    handleResize() {
      if (window.innerWidth >= 768 && this.showMobileFilters) {
        this.showMobileFilters = false
      }
    },
  },
  
  mounted() {
    // Auto-close mobile filters on resize to desktop
    window.addEventListener('resize', this.handleResize)
  },
  
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize)
  },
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
  background: linear-gradient(145deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2));
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1rem;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  min-height: 420px;
  opacity: 0;
  animation: fadeInUp 0.6s ease-out forwards;
}

@media (min-width: 768px) {
  .certificate-card {
    padding: 1.5rem;
    min-height: 460px;
  }
}

.certificate-card:hover {
  transform: translateY(-4px) scale(1.02);
  border-color: rgba(245, 158, 11, 0.4);
  box-shadow: 
    0 20px 40px rgba(245, 158, 11, 0.1),
    0 0 0 1px rgba(245, 158, 11, 0.2);
}

/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Mobile Filters Animation */
.mobile-filters-enter-active,
.mobile-filters-leave-active {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  transform-origin: top;
}

.mobile-filters-enter-from {
  opacity: 0;
  transform: translateY(-20px) scaleY(0.8);
  max-height: 0;
}

.mobile-filters-leave-to {
  opacity: 0;
  transform: translateY(-10px) scaleY(0.9);
  max-height: 0;
}

.mobile-filters-enter-to,
.mobile-filters-leave-from {
  opacity: 1;
  transform: translateY(0) scaleY(1);
  max-height: 500px;
}

/* Enhanced animations */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Staggered animation for certificate cards */
.certificate-card:nth-child(1) { animation-delay: 0.1s; }
.certificate-card:nth-child(2) { animation-delay: 0.2s; }
.certificate-card:nth-child(3) { animation-delay: 0.3s; }
.certificate-card:nth-child(4) { animation-delay: 0.4s; }
.certificate-card:nth-child(5) { animation-delay: 0.5s; }
.certificate-card:nth-child(6) { animation-delay: 0.6s; }

/* Smooth loading state */
.certificate-card {
  animation-fill-mode: forwards;
}
</style>
