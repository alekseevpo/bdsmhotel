<template>
  <div class="min-h-screen bg-bdsm-dark">
    <!-- Admin Header -->
    <header class="bg-bdsm-dark/90 backdrop-blur-sm border-b border-bdsm-gold/30 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <!-- Desktop Header -->
        <div class="hidden md:flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <h1 class="text-2xl font-elegant font-bold text-bdsm-gold">Admin Dashboard</h1>
            <span class="text-gray-400">|</span>
            <span class="text-white">{{ currentAdmin?.username || 'Admin' }}</span>
          </div>
          <div class="flex items-center space-x-4">
            <a href="/" target="_blank" class="btn-secondary" title="View site">View Site</a>
            <a
              href="https://wa.me/447418319369?text=Hi! I'm an admin and need assistance."
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-300"
            >
              <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
                />
              </svg>
              Support
            </a>
            <button class="btn-secondary" @click="logout">Logout</button>
          </div>
        </div>

        <!-- Mobile Header -->
        <div class="md:hidden">
          <!-- Header Row 1: Title and Action Buttons -->
          <div class="flex items-center justify-between mb-3">
            <h1 class="text-xl font-elegant font-bold text-bdsm-gold mobile-menu-item" style="animation-delay: 0ms;">Admin</h1>
            <div class="flex items-center space-x-2">
              <a href="/" target="_blank" class="btn-secondary-mobile mobile-menu-item" title="View site" style="animation-delay: 100ms;">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                </svg>
              </a>
              <button class="btn-secondary-mobile mobile-menu-item" @click="logout" style="animation-delay: 200ms;">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                </svg>
              </button>
            </div>
          </div>
          
          <!-- Header Row 2: Username and Support -->
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-400 mobile-menu-item" style="animation-delay: 300ms;">{{ currentAdmin?.username || 'Admin' }}</span>
            <a
              href="https://wa.me/447418319369?text=Hi! I'm an admin and need assistance."
              target="_blank"
              rel="noopener noreferrer"
              class="mobile-menu-item support-button"
              style="animation-delay: 400ms;"
            >
              <div class="support-button-inner">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                <span class="hidden sm:inline">Support</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Stats Overview -->
      <div class="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-xs md:text-sm">Total Rooms</p>
              <p class="text-2xl md:text-3xl font-bold text-bdsm-gold">{{ rooms.length }}</p>
            </div>
            <div class="w-10 h-10 md:w-12 md:h-12 bg-bdsm-gold/20 rounded-lg flex items-center justify-center">
              <svg
                class="w-5 h-5 md:w-6 md:h-6 text-bdsm-gold"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                ></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-xs md:text-sm">Average Rating</p>
              <p class="text-2xl md:text-3xl font-bold text-bdsm-gold">{{ averageRating }}/5</p>
            </div>
            <div class="w-10 h-10 md:w-12 md:h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <svg
                class="w-5 h-5 md:w-6 md:h-6 text-yellow-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-xs md:text-sm">Beginner Rooms</p>
              <p class="text-2xl md:text-3xl font-bold text-bdsm-gold">{{ beginnerRooms }}</p>
            </div>
            <div class="w-10 h-10 md:w-12 md:h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <svg
                class="w-5 h-5 md:w-6 md:h-6 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-xs md:text-sm">Total Certs</p>
              <p class="text-2xl md:text-3xl font-bold text-bdsm-gold">{{ certificates.length }}</p>
            </div>
            <div class="w-10 h-10 md:w-12 md:h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <svg
                class="w-5 h-5 md:w-6 md:h-6 text-purple-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Toolbar -->
      <div class="card mb-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div class="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search rooms..."
                class="input-field w-full sm:w-64 pl-10"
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
                />
              </svg>
            </div>
            <select v-model="levelFilter" class="select-field">
              <option value="">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="premium">Premium</option>
              <option value="ultimate">Ultimate</option>
              <option value="luxury">Luxury</option>
            </select>
          </div>
          <div class="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <button
              @click="openAddRoomModal"
              class="btn-primary w-full sm:w-auto flex items-center justify-center space-x-2"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              <span>Add Room</span>
            </button>
            <button
              @click="exportCsv"
              class="btn-secondary w-full sm:w-auto flex items-center justify-center space-x-2"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Desktop Table View -->
      <div class="hidden lg:block">
        <div class="card overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="bg-bdsm-dark/50">
                  <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Room</th>
                  <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Level</th>
                  <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Pricing</th>
                  <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Rating</th>
                  <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Features</th>
                  <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="room in filteredSortedRooms"
                  :key="room.id"
                  class="border-b border-bdsm-gold/10 hover:bg-bdsm-gold/5 transition-colors"
                >
                  <td class="py-4 px-4">
                    <div class="flex items-center space-x-3">
                      <img
                        :src="room.image"
                        :alt="room.name"
                        class="w-16 h-12 object-cover rounded border border-bdsm-gold/20"
                        loading="lazy"
                      />
                      <div>
                        <div class="font-semibold text-white">{{ room.name }}</div>
                        <div class="text-sm text-gray-400 truncate max-w-xs">
                          {{ room.shortDescription }}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <span :class="`badge badge-${room.level}`">{{ room.level }}</span>
                  </td>
                  <td class="py-4 px-4">
                    <div class="text-white">
                      <div class="font-semibold">{{ room.pricePerNight }}€/night</div>
                      <div class="text-sm text-gray-400">{{ room.pricePerHour }}€/hour</div>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex items-center space-x-1">
                      <span class="text-bdsm-gold font-semibold">{{ room.rating }}/5</span>
                      <div class="flex">
                        <svg
                          v-for="star in 5"
                          :key="star"
                          :class="[
                            'w-4 h-4',
                            star <= room.rating ? 'text-yellow-400 fill-current' : 'text-gray-600',
                          ]"
                          viewBox="0 0 20 20"
                        >
                          <path
                            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                          />
                        </svg>
                      </div>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex flex-wrap gap-1">
                      <span
                        v-for="feature in room.features.slice(0, 2)"
                        :key="feature"
                        class="px-2 py-1 bg-bdsm-gold/20 text-bdsm-gold text-xs rounded border border-bdsm-gold/30"
                      >
                        {{ feature }}
                      </span>
                      <span
                        v-if="room.features.length > 2"
                        class="px-2 py-1 bg-gray-600 text-gray-300 text-xs rounded"
                      >
                        +{{ room.features.length - 2 }}
                      </span>
                    </div>
                  </td>
                  <td class="py-4 px-4">
                    <div class="flex items-center space-x-2">
                      <button
                        class="text-blue-400 hover:text-blue-300 transition-colors p-2 rounded hover:bg-blue-400/10"
                        title="Edit Room"
                        @click="editRoom(room)"
                      >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                          ></path>
                        </svg>
                      </button>
                      <button
                        class="text-green-400 hover:text-green-300 transition-colors p-2 rounded hover:bg-green-400/10"
                        title="Admin Preview"
                        @click="() => $router.push(`/admin/room/${room.id}`)"
                      >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          ></path>
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          ></path>
                        </svg>
                      </button>
                      <button
                        class="text-red-400 hover:text-red-300 transition-colors p-2 rounded hover:bg-red-400/10"
                        title="Delete Room"
                        @click="deleteRoom(room)"
                      >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          ></path>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Mobile Card View -->
      <div class="lg:hidden space-y-4">
        <div
          v-for="room in filteredSortedRooms"
          :key="room.id"
          class="card"
        >
          <div class="flex items-start space-x-4">
            <img
              :src="room.image"
              :alt="room.name"
              class="w-20 h-16 object-cover rounded border border-bdsm-gold/20 flex-shrink-0"
              loading="lazy"
            />
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between mb-2">
                <div class="flex-1 min-w-0">
                  <h3 class="font-semibold text-white text-lg truncate">{{ room.name }}</h3>
                  <p class="text-sm text-gray-400 mt-1 line-clamp-2">{{ room.shortDescription }}</p>
                </div>
                <span :class="`badge badge-${room.level} ml-2`">{{ room.level }}</span>
              </div>
              
              <div class="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <p class="text-xs text-gray-400">Price/Night</p>
                  <p class="text-white font-semibold">{{ room.pricePerNight }}€</p>
                </div>
                <div>
                  <p class="text-xs text-gray-400">Price/Hour</p>
                  <p class="text-white font-semibold">{{ room.pricePerHour }}€</p>
                </div>
              </div>

              <div class="flex items-center space-x-1 mb-3">
                <span class="text-bdsm-gold font-semibold text-sm">{{ room.rating }}/5</span>
                <div class="flex">
                  <svg
                    v-for="star in 5"
                    :key="star"
                    :class="[
                      'w-4 h-4',
                      star <= room.rating ? 'text-yellow-400 fill-current' : 'text-gray-600',
                    ]"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>
              </div>

              <div class="flex flex-wrap gap-1 mb-4">
                <span
                  v-for="feature in room.features.slice(0, 3)"
                  :key="feature"
                  class="px-2 py-1 bg-bdsm-gold/20 text-bdsm-gold text-xs rounded border border-bdsm-gold/30"
                >
                  {{ feature }}
                </span>
                <span
                  v-if="room.features.length > 3"
                  class="px-2 py-1 bg-gray-600 text-gray-300 text-xs rounded"
                >
                  +{{ room.features.length - 3 }}
                </span>
              </div>

              <div class="flex items-center space-x-2">
                <button
                  @click="editRoom(room)"
                  class="btn-action-mobile bg-blue-600 hover:bg-blue-700 text-white"
                  title="Edit Room"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                  </svg>
                  <span class="ml-1">Edit</span>
                </button>
                <button
                  @click="() => $router.push(`/admin/room/${room.id}`)"
                  class="btn-action-mobile bg-green-600 hover:bg-green-700 text-white"
                  title="Preview Room"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                  <span class="ml-1">View</span>
                </button>
                <button
                  @click="deleteRoom(room)"
                  class="btn-action-mobile bg-red-600 hover:bg-red-700 text-white"
                  title="Delete Room"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                  </svg>
                  <span class="ml-1">Delete</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Room Management -->
      <div class="card mb-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-elegant font-bold text-bdsm-gold">Room Management</h2>
          <div class="text-gray-400 text-sm">Total: {{ rooms.length }} rooms</div>
        </div>

        <!-- Room Toolbar -->
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
          <div class="flex items-center gap-3 w-full lg:w-auto">
            <input
              id="adminRoomSearch"
              v-model.trim="roomSearchQuery"
              type="text"
              name="roomSearch"
              placeholder="Search rooms..."
              class="input-field w-full lg:w-72"
              aria-label="Search rooms"
            />
            <select
              id="adminRoomLevel"
              v-model="roomLevelFilter"
              class="select-field w-40"
              name="roomLevel"
              aria-label="Room level filter"
            >
              <option value="">All levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="luxury">Luxury</option>
              <option value="ultimate">Ultimate</option>
            </select>
            <select
              id="adminRoomSortBy"
              v-model="roomSortBy"
              class="select-field w-40"
              name="roomSortBy"
              aria-label="Room sort by"
            >
              <option value="name">Name</option>
              <option value="price">Price</option>
              <option value="rating">Rating</option>
              <option value="level">Level</option>
            </select>
            <button class="btn-secondary px-4 py-2" @click="toggleRoomSortDir">
              {{ roomSortDir === 'asc' ? 'Asc' : 'Desc' }}
            </button>
          </div>
          <div class="flex items-center gap-3">
            <button class="btn-secondary px-4 py-2" @click="exportRoomCsv">Export CSV</button>
            <button class="btn-primary px-4 py-2" @click="openAddRoomModal">Add New Room</button>
          </div>
        </div>

        <!-- Rooms Table -->
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-bdsm-gold/30">
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Room</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Level</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Pricing</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Rating</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Features</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="room in filteredSortedRooms"
                :key="room.id"
                class="border-b border-bdsm-gold/10 hover:bg-bdsm-gold/5 transition-colors"
              >
                <td class="py-4 px-4">
                  <div class="flex items-center space-x-3">
                    <img
                      :src="room.image"
                      :alt="room.name"
                      class="w-16 h-12 object-cover rounded border border-bdsm-gold/20"
                      loading="lazy"
                    />
                    <div>
                      <div class="font-semibold text-white">{{ room.name }}</div>
                      <div class="text-sm text-gray-400 truncate max-w-xs">
                        {{ room.shortDescription }}
                      </div>
                    </div>
                  </div>
                </td>
                <td class="py-4 px-4">
                  <span :class="`badge badge-${room.level}`">{{ room.level }}</span>
                </td>
                <td class="py-4 px-4">
                  <div class="text-white">
                    <div class="font-semibold">{{ room.pricePerNight }}€/night</div>
                    <div class="text-sm text-gray-400">{{ room.pricePerHour }}€/hour</div>
                  </div>
                </td>
                <td class="py-4 px-4">
                  <div class="flex items-center space-x-1">
                    <span class="text-bdsm-gold font-semibold">{{ room.rating }}/5</span>
                    <div class="flex">
                      <svg
                        v-for="star in 5"
                        :key="star"
                        :class="[
                          'w-4 h-4',
                          star <= room.rating ? 'text-yellow-400 fill-current' : 'text-gray-600',
                        ]"
                        viewBox="0 0 20 20"
                      >
                        <path
                          d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                        />
                      </svg>
                    </div>
                  </div>
                </td>
                <td class="py-4 px-4">
                  <div class="flex flex-wrap gap-1">
                    <span
                      v-for="feature in room.features.slice(0, 2)"
                      :key="feature"
                      class="px-2 py-1 bg-bdsm-gold/20 text-bdsm-gold text-xs rounded border border-bdsm-gold/30"
                    >
                      {{ feature }}
                    </span>
                    <span
                      v-if="room.features.length > 2"
                      class="px-2 py-1 bg-gray-600 text-gray-300 text-xs rounded"
                    >
                      +{{ room.features.length - 2 }}
                    </span>
                  </div>
                </td>
                <td class="py-4 px-4">
                  <div class="flex items-center space-x-2">
                    <button
                      class="text-blue-400 hover:text-blue-300 transition-colors"
                      title="Edit Room"
                      @click="editRoom(room)"
                    >
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        ></path>
                      </svg>
                    </button>
                    <button
                      class="text-green-400 hover:text-green-300 transition-colors"
                      title="Admin Preview"
                      @click="() => $router.push(`/admin/room/${room.id}`)"
                    >
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        ></path>
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Content Settings -->
      <div class="card mb-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-elegant font-bold text-bdsm-gold">Content Settings</h2>
          <div class="flex items-center gap-3">
            <button class="btn-secondary px-4 py-2" @click="resetContentSettings">
              Reset to Default
            </button>
            <button class="btn-primary px-4 py-2" @click="saveContentSettings">Save Changes</button>
          </div>
        </div>

        <!-- Why Choose Us Section -->
        <div class="mb-8">
          <h3 class="text-xl font-bold text-white mb-4 flex items-center">
            <span class="mr-2">⭐</span>
            Why Choose Us Section
          </h3>

          <!-- Section Title -->
          <div class="mb-6">
            <label class="block text-gray-300 text-sm font-medium mb-2">Section Title</label>
            <input
              v-model="contentSettings.whyChooseUs.title"
              type="text"
              class="input-field w-full"
              placeholder="Section title"
            />
          </div>

          <!-- Section Subtitle -->
          <div class="mb-6">
            <label class="block text-gray-300 text-sm font-medium mb-2">Section Subtitle</label>
            <textarea
              v-model="contentSettings.whyChooseUs.subtitle"
              rows="2"
              class="input-field w-full"
              placeholder="Section subtitle"
            ></textarea>
          </div>

          <!-- Features -->
          <div class="mb-6">
            <div class="flex items-center justify-between mb-4">
              <label class="block text-gray-300 text-sm font-medium">Features</label>
              <button class="btn-secondary px-3 py-1 text-sm" @click="addFeature">
                Add Feature
              </button>
            </div>

            <div class="space-y-4">
              <div
                v-for="(feature, index) in (contentSettings.whyChooseUs?.features || [])"
                :key="feature?.id || index"
                class="bg-bdsm-dark/30 border border-bdsm-gold/20 rounded-lg p-4"
              >
                <div class="flex items-center justify-between mb-3">
                  <span class="text-bdsm-gold font-medium">Feature {{ index + 1 }}</span>
                  <div class="flex items-center gap-2">
                    <button
                      :disabled="index === 0"
                      class="text-gray-400 hover:text-white disabled:opacity-50"
                      @click="moveFeature(index, 'up')"
                    >
                      ↑
                    </button>
                    <button
                      :disabled="index === contentSettings.whyChooseUs.features.length - 1"
                      class="text-gray-400 hover:text-white disabled:opacity-50"
                      @click="moveFeature(index, 'down')"
                    >
                      ↓
                    </button>
                    <button class="text-red-400 hover:text-red-300" @click="removeFeature(index)">
                      ✕
                    </button>
                  </div>
                </div>

                <!-- Feature Icon -->
                <div class="mb-3">
                  <label class="block text-gray-300 text-sm font-medium mb-2">Icon</label>
                  <div class="flex items-center gap-2">
                    <input
                      v-model="feature.icon"
                      type="text"
                      class="input-field w-16 text-center"
                      placeholder="🔒"
                    />
                    <div class="text-sm text-gray-400">or choose:</div>
                    <select v-model="feature.icon" class="select-field w-32">
                      <option v-for="icon in availableIcons" :key="icon" :value="icon">
                        {{ icon }}
                      </option>
                    </select>
                  </div>
                </div>

                <!-- Feature Title -->
                <div class="mb-3">
                  <label class="block text-gray-300 text-sm font-medium mb-2">Title</label>
                  <input
                    v-model="feature.title"
                    type="text"
                    class="input-field w-full"
                    placeholder="Feature title"
                  />
                </div>

                <!-- Feature Description -->
                <div class="mb-3">
                  <label class="block text-gray-300 text-sm font-medium mb-2">Description</label>
                  <textarea
                    v-model="feature.description"
                    rows="3"
                    class="input-field w-full"
                    placeholder="Feature description"
                  ></textarea>
                </div>

                <!-- Feature Active Status -->
                <div class="flex items-center gap-2">
                  <input
                    :id="'feature-active-' + feature.id"
                    v-model="feature.isActive"
                    type="checkbox"
                    class="w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 rounded focus:ring-bdsm-gold focus:ring-opacity-25"
                  />
                  <label :for="'feature-active-' + feature.id" class="text-gray-300 text-sm"
                    >Active</label
                  >
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Hero Section -->
        <div class="mb-8">
          <h3 class="text-xl font-bold text-white mb-4 flex items-center">
            <span class="mr-2">🏰</span>
            Hero Section
          </h3>

          <div class="mb-3">
            <label class="block text-gray-300 text-sm font-medium mb-2">Title</label>
            <input
              v-model="contentSettings.hero.title"
              type="text"
              class="input-field w-full"
              placeholder="Hero title"
            />
          </div>

          <div class="mb-3">
            <label class="block text-gray-300 text-sm font-medium mb-2">Subtitle</label>
            <textarea
              v-model="contentSettings.hero.subtitle"
              rows="3"
              class="input-field w-full"
              placeholder="Hero subtitle"
            ></textarea>
          </div>

          <div class="flex items-center gap-2">
            <input
              id="hero-active"
              v-model="contentSettings.hero.isActive"
              type="checkbox"
              class="w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 rounded focus:ring-bdsm-gold focus:ring-opacity-25"
            />
            <label for="hero-active" class="text-gray-300 text-sm">Active</label>
          </div>
        </div>

        <!-- Other Sections -->
        <div class="grid md:grid-cols-2 gap-6">
          <!-- Stats Section -->
          <div>
            <h3 class="text-xl font-bold text-white mb-4 flex items-center">
              <span class="mr-2">📊</span>
              Stats Section
            </h3>

            <div class="mb-3">
              <label class="block text-gray-300 text-sm font-medium mb-2">Title</label>
              <input
                v-model="contentSettings.stats.title"
                type="text"
                class="input-field w-full"
                placeholder="Stats title"
              />
            </div>

            <div class="mb-3">
              <label class="block text-gray-300 text-sm font-medium mb-2">Subtitle</label>
              <textarea
                v-model="contentSettings.stats.subtitle"
                rows="2"
                class="input-field w-full"
                placeholder="Stats subtitle"
              ></textarea>
            </div>

            <div class="flex items-center gap-2">
              <input
                id="stats-active"
                v-model="contentSettings.stats.isActive"
                type="checkbox"
                class="w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 rounded focus:ring-bdsm-gold focus:ring-opacity-25"
              />
              <label for="stats-active" class="text-gray-300 text-sm">Active</label>
            </div>
          </div>

          <!-- Reviews Section -->
          <div>
            <h3 class="text-xl font-bold text-white mb-4 flex items-center">
              <span class="mr-2">💬</span>
              Reviews Section
            </h3>

            <div class="mb-3">
              <label class="block text-gray-300 text-sm font-medium mb-2">Title</label>
              <input
                v-model="contentSettings.reviews.title"
                type="text"
                class="input-field w-full"
                placeholder="Reviews title"
              />
            </div>

            <div class="mb-3">
              <label class="block text-gray-300 text-sm font-medium mb-2">Subtitle</label>
              <textarea
                v-model="contentSettings.reviews.subtitle"
                rows="2"
                class="input-field w-full"
                placeholder="Reviews subtitle"
              ></textarea>
            </div>

            <div class="flex items-center gap-2">
              <input
                id="reviews-active"
                v-model="contentSettings.reviews.isActive"
                type="checkbox"
                class="w-4 h-4 text-bdsm-gold bg-bdsm-dark border-bdsm-gold/30 rounded focus:ring-bdsm-gold focus:ring-opacity-25"
              />
              <label for="reviews-active" class="text-gray-300 text-sm">Active</label>
            </div>
          </div>
        </div>
      </div>

      <!-- Certificate Management -->
      <div class="card mb-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-elegant font-bold text-bdsm-gold">Certificate Management</h2>
          <div class="text-gray-400 text-sm">Templates: {{ certificates.length }} | Issued: {{ issuedCertificates.length }} | Redeemed: {{ redeemedCertificatesCount }}</div>
        </div>

        <!-- Certificate Toolbar -->
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-4">
          <div class="flex items-center gap-3 w-full lg:w-auto">
            <input
              v-model.trim="certSearchQuery"
              type="text"
              placeholder="Search certificates..."
              class="input-field w-full lg:w-72"
            />
            <select v-model="certTypeFilter" class="select-field w-40">
              <option value="">All types</option>
              <option value="night">Night</option>
              <option value="hours">Hours</option>
              <option value="custom">Custom</option>
            </select>
            <select v-model="certSortBy" class="select-field w-40">
              <option value="name">Name</option>
              <option value="type">Type</option>
              <option value="price">Price</option>
              <option value="validityDays">Validity</option>
            </select>
            <button class="btn-secondary px-4 py-2" @click="toggleCertSortDir">
              {{ certSortDir === 'asc' ? 'Asc' : 'Desc' }}
            </button>
          </div>
          <div class="flex items-center gap-3 flex-wrap">
            <button class="btn-success px-3 py-2 text-sm" @click="showAddCertificateModal">+ Add Template</button>
            <button class="btn-info px-3 py-2 text-sm" @click="showIssuedCertificatesModal">Issued ({{ issuedCertificates.length }})</button>
            <button class="btn-warning px-3 py-2 text-sm" @click="showCertificateStatsModal">Stats</button>
            <button class="btn-secondary px-3 py-2 text-sm" @click="exportCertCsv">Export CSV</button>
            <button class="btn-secondary px-3 py-2 text-sm" @click="resetCertChanges">Reset Changes</button>
          </div>
        </div>

        <!-- Certificates Table -->
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-bdsm-gold/30">
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Certificate</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Type</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Duration</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Price</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Validity</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="cert in filteredSortedCertificates"
                :key="cert.id"
                class="border-b border-bdsm-gold/10 hover:bg-bdsm-gold/5 transition-colors"
              >
                <td class="py-4 px-4">
                  <div>
                    <div class="font-semibold text-white">{{ cert.name }}</div>
                    <div class="text-sm text-gray-400 truncate max-w-xs">
                      {{ cert.shortDescription }}
                    </div>
                  </div>
                </td>
                <td class="py-4 px-4">
                  <span :class="`badge badge-${cert.type}`">{{ cert.type }}</span>
                </td>
                <td class="py-4 px-4">
                  <div class="text-white">
                    {{
                      cert.type === 'custom'
                        ? 'Custom'
                        : cert.type === 'night'
                          ? '1 night'
                          : `${cert.hours} hours`
                    }}
                  </div>
                </td>
                <td class="py-4 px-4">
                  <div class="text-bdsm-gold font-semibold">
                    {{ cert.type === 'custom' ? `${cert.price}€/h` : `${cert.price}€` }}
                  </div>
                </td>
                <td class="py-4 px-4">
                  <div class="text-white">{{ cert.validityDays }} days</div>
                </td>
                <td class="py-4 px-4">
                  <div class="flex items-center space-x-2">
                    <button
                      class="text-blue-400 hover:text-blue-300 transition-colors"
                      title="Edit certificate"
                      @click="editCertificate(cert)"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        ></path>
                      </svg>
                    </button>
                    <button
                      class="text-green-400 hover:text-green-300 transition-colors"
                      title="Issue certificate"
                      @click="issueCertificate(cert)"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        ></path>
                      </svg>
                    </button>
                    <button
                      class="text-yellow-400 hover:text-yellow-300 transition-colors"
                      title="Duplicate certificate"
                      @click="duplicateCertificate(cert)"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        ></path>
                      </svg>
                    </button>
                    <button
                      class="text-red-400 hover:text-red-300 transition-colors"
                      title="Delete certificate"
                      @click="deleteCertificate(cert)"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        ></path>
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Stats Management -->
      <div class="card mb-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-elegant font-bold text-bdsm-gold">Statistics Management</h2>
          <div class="flex items-center space-x-4">
            <div class="text-gray-400 text-sm">
              Main: {{ stats.length }} | Additional: {{ additionalStats.length }}
            </div>
            <button
              class="text-xs px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded transition-colors"
              title="Reset to default values"
              @click="resetStatsToDefaults"
            >
              Reset
            </button>
          </div>
        </div>

        <!-- Main Stats -->
        <div class="mb-8">
          <h3 class="text-lg font-semibold text-white mb-4">Main Statistics</h3>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div
              v-for="stat in stats"
              :key="stat.id"
              class="stat-preview-card p-4 border border-bdsm-gold/20 rounded-lg hover:border-bdsm-gold/40 transition-colors"
            >
              <div class="flex items-center justify-between mb-3">
                <div :class="`stat-badge stat-badge-${stat.color} stat-badge-sm`">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                </div>
                <button
                  class="text-blue-400 hover:text-blue-300 transition-colors text-sm"
                  @click="editStat(stat)"
                >
                  Edit
                </button>
              </div>
              <div class="text-center">
                <div class="text-2xl font-bold text-bdsm-gold mb-1">
                  {{ stat.value }}{{ stat.suffix }}
                </div>
                <div class="text-sm text-white font-medium mb-1">{{ stat.label }}</div>
                <div class="text-xs text-gray-400">{{ stat.description }}</div>
                <div class="flex items-center justify-center mt-2">
                  <span :class="`badge badge-${stat.color} text-xs`">{{ stat.color }}</span>
                  <span class="ml-2 text-xs text-gray-500">{{ stat.order }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Additional Stats -->
        <div>
          <h3 class="text-lg font-semibold text-white mb-4">Additional Statistics</h3>
          <div class="grid md:grid-cols-3 gap-4">
            <div
              v-for="stat in additionalStats"
              :key="stat.id"
              class="stat-preview-card p-4 border border-bdsm-gold/20 rounded-lg hover:border-bdsm-gold/40 transition-colors"
            >
              <div class="flex items-center justify-between mb-3">
                <div :class="`stat-badge stat-badge-${stat.color} stat-badge-sm`">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                </div>
                <button
                  class="text-blue-400 hover:text-blue-300 transition-colors text-sm"
                  @click="editAdditionalStat(stat)"
                >
                  Edit
                </button>
              </div>
              <div class="text-center">
                <div class="text-xl font-bold text-bdsm-gold mb-1">{{ stat.value }}</div>
                <div class="text-sm text-white font-medium">{{ stat.label }}</div>
                <div class="flex items-center justify-center mt-2">
                  <span :class="`badge badge-${stat.color} text-xs`">{{ stat.color }}</span>
                  <span class="ml-2 text-xs text-gray-500">{{ stat.order }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Room Modal -->
    <div
      v-if="showEditModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div
        class="bg-bdsm-dark border border-bdsm-gold/20 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">
          Edit Room: {{ editingRoom?.name }}
        </h3>

        <div class="space-y-4">
          <!-- Room Image -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Room Image URL</label>
            <input
              v-model="editForm.image"
              type="url"
              placeholder="https://example.com/image.jpg"
              class="input-field w-full"
            />
            <div v-if="editForm.image" class="mt-2">
              <img
                :src="editForm.image"
                :alt="editingRoom?.name"
                class="w-32 h-20 object-cover rounded border border-bdsm-gold/20"
              />
            </div>
          </div>

          <!-- Room Description -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Short Description</label>
            <input
              v-model="editForm.shortDescription"
              type="text"
              placeholder="Brief room description..."
              class="input-field w-full"
              maxlength="200"
            />
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ editForm.shortDescription?.length || 0 }}/200
            </div>
          </div>

          <!-- Room Features -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2"
              >Features (comma-separated)</label
            >
            <input
              v-model="editForm.features"
              type="text"
              placeholder="Jacuzzi, Soundproofing, Premium Equipment..."
              class="input-field w-full"
            />
          </div>

          <!-- Pricing Section -->
          <div class="border-t border-bdsm-gold/20 pt-4">
            <h4 class="text-lg font-semibold text-white mb-3">Pricing</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2"
                  >Price per Night (€)</label
                >
                <input
                  v-model.number="editForm.pricePerNight"
                  type="number"
                  min="0"
                  step="0.01"
                  class="input-field w-full"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2"
                  >Price per Hour (€)</label
                >
                <input
                  v-model.number="editForm.pricePerHour"
                  type="number"
                  min="0"
                  step="0.01"
                  class="input-field w-full"
                />
              </div>
            </div>
          </div>

          <!-- Special Offers Section -->
          <div class="border-t border-bdsm-gold/20 pt-4">
            <h4 class="text-lg font-semibold text-white mb-3">Special Offers</h4>
            <div class="space-y-3">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Discount (%)</label>
                <input
                  v-model.number="editForm.discount"
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  class="input-field w-full"
                  placeholder="0"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2"
                  >Special Offer Description</label
                >
                <textarea
                  v-model="editForm.specialOffer"
                  rows="2"
                  placeholder="Describe the special offer..."
                  class="input-field w-full resize-none"
                  maxlength="150"
                ></textarea>
                <div class="text-right text-sm text-gray-400 mt-1">
                  {{ editForm.specialOffer?.length || 0 }}/150
                </div>
              </div>
              <div>
                <label class="flex items-center">
                  <input
                    v-model="editForm.isSpecialOffer"
                    type="checkbox"
                    class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                  />
                  <span class="text-white">Active Special Offer</span>
                </label>
              </div>
            </div>
          </div>

          <!-- Room Details Section -->
          <div class="border-t border-bdsm-gold/20 pt-4">
            <h4 class="text-lg font-semibold text-white mb-3">Room Details</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Room Level</label>
                <select v-model="editForm.level" class="input-field w-full">
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="premium">Premium</option>
                  <option value="ultimate">Ultimate</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Room Category</label>
                <select v-model="editForm.category" class="input-field w-full">
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="luxury">Luxury</option>
                  <option value="ultimate">Ultimate</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Room Size (m²)</label>
                <input
                  v-model.number="editForm.size"
                  type="number"
                  min="0"
                  class="input-field w-full"
                  placeholder="e.g., 25"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Max Guests</label>
                <input
                  v-model.number="editForm.maxGuests"
                  type="number"
                  min="1"
                  class="input-field w-full"
                  placeholder="e.g., 2"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Floor</label>
                <input
                  v-model.number="editForm.floor"
                  type="number"
                  min="0"
                  class="input-field w-full"
                  placeholder="e.g., 2"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Room Number</label>
                <input
                  v-model="editForm.roomNumber"
                  type="text"
                  class="input-field w-full"
                  placeholder="e.g., 205"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-end space-x-3 mt-6">
          <button class="btn-secondary" @click="cancelEdit">Cancel</button>
          <button :disabled="isLoading" class="btn-primary" @click="saveRoom">
            {{ isLoading ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Edit Certificate Modal -->
    <div
      v-if="showCertEditModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div class="bg-bdsm-dark border border-bdsm-gold/20 rounded-xl p-6 w-full max-w-md">
        <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">
          Edit Certificate: {{ editingCertificate?.name }}
        </h3>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Price (€)</label>
            <input
              v-model.number="certEditForm.price"
              type="number"
              min="0"
              step="0.01"
              class="input-field w-full"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Original Price (€)</label>
            <input
              v-model.number="certEditForm.originalPrice"
              type="number"
              min="0"
              step="0.01"
              class="input-field w-full"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Discount (%)</label>
            <input
              v-model.number="certEditForm.discount"
              type="number"
              min="0"
              max="100"
              step="0.1"
              class="input-field w-full"
            />
          </div>
          <div v-if="editingCertificate?.type === 'custom'">
            <label class="block text-sm font-medium text-gray-300 mb-2">Price per Hour (€)</label>
            <input
              v-model.number="certEditForm.pricePerHour"
              type="number"
              min="0"
              step="0.01"
              class="input-field w-full"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Validity (days)</label>
            <input
              v-model.number="certEditForm.validityDays"
              type="number"
              min="1"
              max="1095"
              class="input-field w-full"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea
              v-model="certEditForm.description"
              rows="3"
              class="input-field w-full resize-none"
              placeholder="Certificate description..."
              maxlength="200"
            ></textarea>
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ certEditForm.description.length }}/200
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Short Description</label>
            <input
              v-model="certEditForm.shortDescription"
              type="text"
              class="input-field w-full"
              placeholder="Short description..."
              maxlength="100"
            />
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ certEditForm.shortDescription.length }}/100
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">NFT Description</label>
            <textarea
              v-model="certEditForm.nftDescription"
              rows="2"
              class="input-field w-full resize-none"
              placeholder="NFT artwork description..."
              maxlength="150"
            ></textarea>
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ certEditForm.nftDescription.length }}/150
            </div>
          </div>

          <!-- Adventure-specific fields -->
          <div
            v-if="editingCertificate?.type === 'adventure'"
            class="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Quest Duration</label>
              <input
                v-model="certEditForm.questDuration"
                type="text"
                class="input-field w-full"
                placeholder="e.g., 3-4 hours"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Max Participants</label>
              <input
                v-model="certEditForm.maxParticipants"
                type="number"
                min="1"
                max="4"
                class="input-field w-full"
                placeholder="2"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Difficulty</label>
              <select v-model="certEditForm.difficulty" class="input-field w-full">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
                <option value="customizable">Customizable</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Category</label>
              <select v-model="certEditForm.category" class="input-field w-full">
                <option value="beginner">Beginner</option>
                <option value="luxury">Luxury</option>
                <option value="themed">Themed</option>
                <option value="advanced">Advanced</option>
                <option value="specialty">Specialty</option>
                <option value="flexible">Flexible</option>
                <option value="premium">Premium</option>
              </select>
            </div>
          </div>

          <!-- Adventure options -->
          <div v-if="editingCertificate?.type === 'adventure'" class="space-y-3">
            <h4 class="text-lg font-semibold text-white mb-3">Quest Options</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label class="flex items-center">
                <input
                  v-model="certEditForm.includesEquipment"
                  type="checkbox"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                />
                <span class="text-white">Includes Equipment</span>
              </label>
              <label class="flex items-center">
                <input
                  v-model="certEditForm.includesGameMaster"
                  type="checkbox"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                />
                <span class="text-white">Includes Game Master</span>
              </label>
              <label class="flex items-center">
                <input
                  v-model="certEditForm.includesChampagne"
                  type="checkbox"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                />
                <span class="text-white">Includes Champagne</span>
              </label>
              <label class="flex items-center">
                <input
                  v-model="certEditForm.includesPhotoSession"
                  type="checkbox"
                  class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                />
                <span class="text-white">Includes Photo Session</span>
              </label>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-end space-x-3 mt-6">
          <button class="btn-secondary" @click="cancelCertEdit">Cancel</button>
          <button :disabled="isLoading" class="btn-primary" @click="saveCertificate">
            {{ isLoading ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Edit Stat Modal -->
    <div
      v-if="showStatEditModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div
        class="bg-bdsm-dark border border-bdsm-gold/20 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">
          Edit Statistic: {{ editingStat?.label }}
        </h3>

        <div class="space-y-4">
          <!-- Basic Info -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Value</label>
              <input
                v-model.number="statEditForm.value"
                type="number"
                min="0"
                class="input-field w-full"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Suffix</label>
              <input
                v-model="statEditForm.suffix"
                type="text"
                placeholder="+, %, etc."
                class="input-field w-full"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Label</label>
            <input
              v-model="statEditForm.label"
              type="text"
              placeholder="Statistic label..."
              class="input-field w-full"
              maxlength="50"
            />
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ statEditForm.label?.length || 0 }}/50
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea
              v-model="statEditForm.description"
              rows="2"
              placeholder="Statistic description..."
              class="input-field w-full resize-none"
              maxlength="200"
            ></textarea>
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ statEditForm.description?.length || 0 }}/200
            </div>
          </div>

          <!-- Appearance Settings -->
          <div class="border-t border-bdsm-gold/20 pt-4">
            <h4 class="text-lg font-semibold text-white mb-3">Appearance</h4>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Icon</label>
                <select v-model="statEditForm.icon" class="input-field w-full">
                  <option value="guest">Guest</option>
                  <option value="satisfaction">Satisfaction</option>
                  <option value="room">Room</option>
                  <option value="calendar">Calendar</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Color</label>
                <select v-model="statEditForm.color" class="input-field w-full">
                  <option value="gold">Gold</option>
                  <option value="purple">Purple</option>
                  <option value="burgundy">Burgundy</option>
                  <option value="red">Red</option>
                  <option value="green">Green</option>
                  <option value="blue">Blue</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Order</label>
                <input
                  v-model.number="statEditForm.order"
                  type="number"
                  min="1"
                  max="10"
                  class="input-field w-full"
                />
              </div>
            </div>
          </div>

          <!-- Status -->
          <div class="border-t border-bdsm-gold/20 pt-4">
            <label class="flex items-center">
              <input
                v-model="statEditForm.isActive"
                type="checkbox"
                class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
              />
              <span class="text-white">Active (visible on website)</span>
            </label>
          </div>
        </div>

        <div class="flex items-center justify-end space-x-3 mt-6">
          <button class="btn-secondary" @click="cancelStatEdit">Cancel</button>
          <button :disabled="isLoading" class="btn-primary" @click="saveStat">
            {{ isLoading ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Edit Additional Stat Modal -->
    <div
      v-if="showAdditionalStatEditModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div class="bg-bdsm-dark border border-bdsm-gold/20 rounded-xl p-6 w-full max-w-lg">
        <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">
          Edit Additional Stat: {{ editingAdditionalStat?.label }}
        </h3>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Value</label>
            <input
              v-model="additionalStatEditForm.value"
              type="text"
              placeholder="24/7, 100%, 5★..."
              class="input-field w-full"
              maxlength="20"
            />
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ additionalStatEditForm.value?.length || 0 }}/20
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Label</label>
            <input
              v-model="additionalStatEditForm.label"
              type="text"
              placeholder="Statistic label..."
              class="input-field w-full"
              maxlength="50"
            />
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ additionalStatEditForm.label?.length || 0 }}/50
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Color</label>
              <select v-model="additionalStatEditForm.color" class="input-field w-full">
                <option value="gold">Gold</option>
                <option value="purple">Purple</option>
                <option value="burgundy">Burgundy</option>
                <option value="red">Red</option>
                <option value="green">Green</option>
                <option value="blue">Blue</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Order</label>
              <input
                v-model.number="additionalStatEditForm.order"
                type="number"
                min="1"
                max="10"
                class="input-field w-full"
              />
            </div>
          </div>

          <!-- Status -->
          <div class="border-t border-bdsm-gold/20 pt-4">
            <label class="flex items-center">
              <input
                v-model="additionalStatEditForm.isActive"
                type="checkbox"
                class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
              />
              <span class="text-white">Active (visible on website)</span>
            </label>
          </div>
        </div>

        <div class="flex items-center justify-end space-x-3 mt-6">
          <button class="btn-secondary" @click="cancelAdditionalStatEdit">Cancel</button>
          <button :disabled="isLoading" class="btn-primary" @click="saveAdditionalStat">
            {{ isLoading ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>

    <div
      v-if="showAddModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      @click.self="cancelAddModal"
    >
      <div
        class="bg-bdsm-dark border border-bdsm-gold/20 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">Add New Room</h3>

        <div class="space-y-4">
          <!-- Room ID and Name -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Room ID (slug)</label>
              <input
                v-model="newRoomForm.id"
                type="text"
                placeholder="e.g., midnight"
                class="input-field w-full"
              />
              <p class="text-xs text-gray-500 mt-1">
                Only letters, numbers and hyphens are recommended.
              </p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Room Name</label>
              <input
                v-model="newRoomForm.name"
                type="text"
                placeholder="e.g., Midnight"
                class="input-field w-full"
              />
            </div>
          </div>
          <!-- Room Image -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Room Image URL</label>
            <input
              v-model="newRoomForm.image"
              type="url"
              placeholder="https://example.com/image.jpg"
              class="input-field w-full"
            />
            <div v-if="newRoomForm.image" class="mt-2">
              <img
                :src="newRoomForm.image"
                :alt="newRoomForm.name"
                class="w-32 h-20 object-cover rounded border border-bdsm-gold/20"
              />
            </div>
          </div>

          <!-- Room Description -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Short Description</label>
            <input
              v-model="newRoomForm.shortDescription"
              type="text"
              placeholder="Brief room description..."
              class="input-field w-full"
              maxlength="200"
            />
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ newRoomForm.shortDescription?.length || 0 }}/200
            </div>
          </div>

          <!-- Room Features -->
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2"
              >Features (comma-separated)</label
            >
            <input
              v-model="newRoomForm.features"
              type="text"
              placeholder="Jacuzzi, Soundproofing, Premium Equipment..."
              class="input-field w-full"
            />
          </div>

          <!-- Pricing Section -->
          <div class="border-t border-bdsm-gold/20 pt-4">
            <h4 class="text-lg font-semibold text-white mb-3">Pricing</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2"
                  >Price per Night (€)</label
                >
                <input
                  v-model.number="newRoomForm.pricePerNight"
                  type="number"
                  min="0"
                  step="0.01"
                  class="input-field w-full"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2"
                  >Price per Hour (€)</label
                >
                <input
                  v-model.number="newRoomForm.pricePerHour"
                  type="number"
                  min="0"
                  step="0.01"
                  class="input-field w-full"
                />
              </div>
            </div>
          </div>

          <!-- Special Offers Section -->
          <div class="border-t border-bdsm-gold/20 pt-4">
            <h4 class="text-lg font-semibold text-white mb-3">Special Offers</h4>
            <div class="space-y-3">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Discount (%)</label>
                <input
                  v-model.number="newRoomForm.discount"
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  class="input-field w-full"
                  placeholder="0"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2"
                  >Special Offer Description</label
                >
                <textarea
                  v-model="newRoomForm.specialOffer"
                  rows="2"
                  placeholder="Describe the special offer..."
                  class="input-field w-full resize-none"
                  maxlength="150"
                ></textarea>
                <div class="text-right text-sm text-gray-400 mt-1">
                  {{ newRoomForm.specialOffer?.length || 0 }}/150
                </div>
              </div>
              <div>
                <label class="flex items-center">
                  <input
                    v-model="newRoomForm.isSpecialOffer"
                    type="checkbox"
                    class="mr-3 text-bdsm-gold focus:ring-bdsm-gold"
                  />
                  <span class="text-white">Active Special Offer</span>
                </label>
              </div>
            </div>
          </div>

          <!-- Room Details Section -->
          <div class="border-t border-bdsm-gold/20 pt-4">
            <h4 class="text-lg font-semibold text-white mb-3">Room Details</h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Room Level</label>
                <select v-model="newRoomForm.level" class="input-field w-full">
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="premium">Premium</option>
                  <option value="ultimate">Ultimate</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Room Category</label>
                <select v-model="newRoomForm.category" class="input-field w-full">
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="luxury">Luxury</option>
                  <option value="ultimate">Ultimate</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Room Size (m²)</label>
                <input
                  v-model.number="newRoomForm.size"
                  type="number"
                  min="0"
                  class="input-field w-full"
                  placeholder="e.g., 25"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Max Guests</label>
                <input
                  v-model.number="newRoomForm.maxGuests"
                  type="number"
                  min="1"
                  class="input-field w-full"
                  placeholder="e.g., 2"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Floor</label>
                <input
                  v-model.number="newRoomForm.floor"
                  type="number"
                  min="0"
                  class="input-field w-full"
                  placeholder="e.g., 2"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Room Number</label>
                <input
                  v-model="newRoomForm.roomNumber"
                  type="text"
                  class="input-field w-full"
                  placeholder="e.g., 205"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-end space-x-3 mt-6">
          <button class="btn-secondary" @click="cancelAddModal">Cancel</button>
          <button :disabled="isLoading" class="btn-primary" @click="addRoom">
            {{ isLoading ? 'Adding...' : 'Add Room' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { removeAdminToken, getCurrentAdmin } from '../utils/admin.js'
import {
  loadRoomOverrides,
  saveRoomOverrides,
  clearRoomOverrides,
  loadAddedRooms,
  saveAddedRooms,
  loadDeletedRooms,
  saveDeletedRooms,
  loadCertificateOverrides,
  saveCertificateOverrides,
  loadAddedCertificates,
  saveAddedCertificates,
  loadDeletedCertificates,
  saveDeletedCertificates,
  loadIssuedCertificates,
  saveIssuedCertificates,
  loadCertificateRedemptions,
  createIssuedCertificate,
  generateCertificateCode,
  findCertificateByCode,
  redeemCertificate,
} from '../utils/storage.js'
import { certificates } from '../data/certificates.js'
import {
  getCurrentStats,
  getCurrentAdditionalStats,
  updateStat,
  updateAdditionalStat,
  resetStatsToDefaults as resetStats,
} from '../data/stats.js'
import { rooms as baseRooms } from '../data/rooms.js'
import {
  loadContentSettings,
  saveContentSettings as saveContentSettingsToStorage,
  resetContentSettings as resetContentSettingsToStorage,
  availableIcons,
} from '../data/contentSettings.js'

export default {
  name: 'AdminDashboard',
  data() {
    return {
      currentAdmin: null,
      rooms: [],
      certificates: [],
      isLoading: false,
      editingRoom: null,
      showEditModal: false,
      editForm: {
        pricePerNight: 0,
        pricePerHour: 0,
        image: '',
        shortDescription: '',
        features: '',
        discount: 0,
        isSpecialOffer: false,
        level: 'beginner',
        category: 'beginner',
        size: 0,
        maxGuests: 0,
        floor: 0,
        roomNumber: '',
      },
      // toolbar state
      searchQuery: '',
      levelFilter: '',
      sortBy: 'name',
      sortDir: 'asc',
      overrides: {},
      // certificate state
      editingCertificate: null,
      showCertEditModal: false,
      certEditForm: {
        price: 0,
        originalPrice: 0,
        discount: 0,
        pricePerHour: 0,
        validityDays: 365,
        description: '',
        shortDescription: '',
        nftDescription: '',
        questDuration: '',
        maxParticipants: 2,
        difficulty: 'beginner',
        category: 'beginner',
        includesEquipment: false,
        includesGameMaster: false,
        includesChampagne: false,
        includesPhotoSession: false,
      }, // Updated
      certSearchQuery: '',
      certTypeFilter: '',
      certSortBy: 'name',
      certSortDir: 'asc',
      certOverrides: {},
      // Stats management
      stats: [],
      additionalStats: [],
      editingStat: null,
      editingAdditionalStat: null,
      showStatEditModal: false,
      showAdditionalStatEditModal: false,
      statEditForm: {
        value: 0,
        suffix: '',
        label: '',
        description: '',
        icon: 'guest',
        color: 'gold',
        isActive: true,
        order: 1,
      },
      additionalStatEditForm: { value: '', label: '', color: 'green', isActive: true, order: 1 },
      // Room management
      roomSearchQuery: '',
      roomLevelFilter: '',
      roomSortBy: 'name',
      roomSortDir: 'asc',
      showAddModal: false,
      newRoomForm: {
        id: '',
        name: '',
        image: '',
        pricePerNight: 0,
        pricePerHour: 0,
        shortDescription: '',
        fullDescription: '',
        level: 'beginner',
        category: 'beginner',
        discount: 0,
        size: 0,
        maxGuests: 1,
        floor: 1,
        roomNumber: '',
      },
      // Content Settings
      contentSettings: {
        whyChooseUs: {
          title: '',
          subtitle: '',
          features: []
        },
        hero: {
          title: '',
          subtitle: ''
        },
        stats: {
          title: '',
          subtitle: ''
        },
        reviews: {
          title: '',
          subtitle: ''
        }
      },
      availableIcons: [],
      
      // Certificate Management
      issuedCertificates: [],
      certificateRedemptions: [],
      showAddCertificateModal: false,
      showEditCertificateModal: false,
      showIssuedCertificatesModal: false,
      showCertificateStatsModal: false,
      showIssueCertificateModal: false,
      
      editingCertificate: null,
      certificateEditForm: {
        name: '',
        type: 'night',
        hours: 2,
        price: 100,
        originalPrice: 100,
        discount: 0,
        validityDays: 365,
        shortDescription: '',
        description: '',
        category: 'beginner',
        features: '',
        nftImage: '',
        nftDescription: '',
        image: ''
      },
      
      issueCertificateForm: {
        purchaserName: '',
        purchaserEmail: '',
        purchaserPhone: '',
        notes: '',
        customCode: ''
      },
    }
  },
  computed: {
    averageRating() {
      if (this.rooms.length === 0) return 0
      const total = this.rooms.reduce((s, r) => s + r.rating, 0)
      return (total / this.rooms.length).toFixed(1)
    },
    beginnerRooms() {
      return this.rooms.filter(r => r.level === 'beginner').length
    },
    advancedRooms() {
      return this.rooms.filter(r => r.level === 'advanced').length
    },
    filteredSortedRooms() {
      let list = [...this.rooms]
      // filter by search
      if (this.roomSearchQuery) {
        const q = this.roomSearchQuery.toLowerCase()
        list = list.filter(
          r => r.name.toLowerCase().includes(q) || r.shortDescription?.toLowerCase().includes(q)
        )
      }
      // filter by level
      if (this.roomLevelFilter) {
        list = list.filter(
          r => r.level === this.roomLevelFilter || r.category === this.roomLevelFilter
        )
      }
      // sort
      const key = this.roomSortBy
      const dir = this.roomSortDir === 'asc' ? 1 : -1
      list.sort((a, b) => {
        let va, vb
        if (key === 'price') {
          va = a.pricePerNight
          vb = b.pricePerNight
        } else {
          va = a[key]
          vb = b[key]
        }
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
        return String(va).localeCompare(String(vb)) * dir
      })
      return list
    },
    filteredSortedCertificates() {
      let list = [...this.certificates]
      // filter by search
      if (this.certSearchQuery) {
        const q = this.certSearchQuery.toLowerCase()
        list = list.filter(
          c => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
        )
      }
      // filter by type
      if (this.certTypeFilter) {
        list = list.filter(c => c.type === this.certTypeFilter)
      }
      // sort
      const key = this.certSortBy
      const dir = this.certSortDir === 'asc' ? 1 : -1
      list.sort((a, b) => {
        const va = a[key]
        const vb = b[key]
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir
        return String(va).localeCompare(String(vb)) * dir
      })
      return list
    },
    
    // Certificate computed properties
    redeemedCertificatesCount() {
      return this.issuedCertificates.filter(cert => cert.status === 'redeemed').length
    },
    activeCertificatesCount() {
      return this.issuedCertificates.filter(cert => cert.status === 'active').length
    },
    expiredCertificatesCount() {
      return this.issuedCertificates.filter(cert => 
        cert.status === 'expired' || new Date() > new Date(cert.expiresAt)
      ).length
    },
  },
  async mounted() {
    this.currentAdmin = getCurrentAdmin()
    this.overrides = loadRoomOverrides()
    this.certOverrides = loadCertificateOverrides()
    this.loadRooms()
    this.loadCertificates()
    this.loadIssuedCertificates()
    this.loadStats()
    this.loadContentSettings()
    
    // Принудительно запускаем анимации мобильного меню
    this.$nextTick(() => {
      this.triggerMobileMenuAnimations()
    })
    
    // Добавляем обработчик изменения размера окна
    window.addEventListener('resize', this.handleResize)
  },
  methods: {
    loadRooms() {
      this.isLoading = true
      try {
        const deleted = new Set(loadDeletedRooms())
        const appliedBase = baseRooms
          .map(r => {
            const o = this.overrides[r.id] || {}
            return {
              ...r,
              pricePerNight: o.pricePerNight != null ? o.pricePerNight : r.pricePerNight,
              pricePerHour: o.pricePerHour != null ? o.pricePerHour : r.pricePerHour,
              image: o.image != null ? o.image : r.image,
              shortDescription:
                o.shortDescription != null ? o.shortDescription : r.shortDescription,
              features: o.features != null ? o.features : r.features,
              discount: o.discount != null ? o.discount : r.discount,
              isSpecialOffer: o.isSpecialOffer != null ? o.isSpecialOffer : r.isSpecialOffer,
              level: o.level != null ? o.level : r.level,
              category: o.category != null ? o.category : r.category,
              size: o.size != null ? o.size : r.size,
              maxGuests: o.maxGuests != null ? o.maxGuests : r.maxGuests,
              floor: o.floor != null ? o.floor : r.floor,
              roomNumber: o.roomNumber != null ? o.roomNumber : r.roomNumber,
            }
          })
          .filter(r => !deleted.has(r.id))

        const added = loadAddedRooms()
        this.rooms = [...appliedBase, ...added]
      } catch (error) {
        console.error('Error loading rooms:', error)
      } finally {
        this.isLoading = false
      }
    },
    loadCertificates() {
      this.certificates = certificates.map(c => {
        const o = this.certOverrides[c.id] || {}
        return {
          ...c,
          price: o.price != null ? o.price : c.price,
          pricePerHour: o.pricePerHour != null ? o.pricePerHour : c.pricePerHour,
          validityDays: o.validityDays != null ? o.validityDays : c.validityDays,
        }
      })
    },
    editRoom(room) {
      this.editingRoom = room
      this.editForm = {
        pricePerNight: room.pricePerNight,
        pricePerHour: room.pricePerHour,
        image: room.image || '',
        shortDescription: room.shortDescription || '',
        features: room.features || '',
        discount: room.discount || 0,
        isSpecialOffer: room.isSpecialOffer || false,
        level: room.level || 'beginner',
        category: room.category || 'beginner',
        size: room.size || 0,
        maxGuests: room.maxGuests || 0,
        floor: room.floor || 0,
        roomNumber: room.roomNumber || '',
      }
      this.showEditModal = true
    },
    editCertificate(cert) {
      this.editingCertificate = cert
      this.certEditForm = {
        price: cert.price,
        originalPrice: cert.originalPrice || cert.price,
        discount: cert.discount || 0,
        pricePerHour: cert.pricePerHour || cert.price,
        validityDays: cert.validityDays,
        description: cert.description,
        shortDescription: cert.shortDescription,
        nftDescription: cert.nftDescription,
        questDuration: cert.questDuration || '',
        maxParticipants: cert.maxParticipants || 2,
        difficulty: cert.difficulty || 'beginner',
        category: cert.category || 'beginner',
        includesEquipment: cert.includesEquipment || false,
        includesGameMaster: cert.includesGameMaster || false,
        includesChampagne: cert.includesChampagne || false,
        includesPhotoSession: cert.includesPhotoSession || false,
      }
      this.showCertEditModal = true
    },
    async saveRoom() {
      if (!this.editingRoom) return
      this.isLoading = true
      try {
        await new Promise(res => setTimeout(res, 300))
        // update in-memory
        this.editingRoom.pricePerNight = this.editForm.pricePerNight
        this.editingRoom.pricePerHour = this.editForm.pricePerHour
        this.editingRoom.image = this.editForm.image
        this.editingRoom.shortDescription = this.editForm.shortDescription
        this.editingRoom.features = this.editForm.features
        this.editingRoom.discount = this.editForm.discount
        this.editingRoom.isSpecialOffer = this.editForm.isSpecialOffer
        this.editingRoom.level = this.editForm.level
        this.editingRoom.category = this.editForm.category
        this.editingRoom.size = this.editForm.size
        this.editingRoom.maxGuests = this.editForm.maxGuests
        this.editingRoom.floor = this.editForm.floor
        this.editingRoom.roomNumber = this.editForm.roomNumber
        // persist overrides
        const ov = { ...(this.overrides || {}) }
        ov[this.editingRoom.id] = {
          pricePerNight: this.editForm.pricePerNight,
          pricePerHour: this.editForm.pricePerHour,
          image: this.editForm.image,
          shortDescription: this.editForm.shortDescription,
          features: this.editForm.features,
          discount: this.editForm.discount,
          isSpecialOffer: this.editForm.isSpecialOffer,
          level: this.editForm.level,
          category: this.editForm.category,
          size: this.editForm.size,
          maxGuests: this.editForm.maxGuests,
          floor: this.editForm.floor,
          roomNumber: this.editForm.roomNumber,
        }
        this.overrides = ov
        saveRoomOverrides(ov)
        this.showEditModal = false
        this.editingRoom = null
      } catch (e) {
        console.error('Save error:', e)
      } finally {
        this.isLoading = false
      }
    },
    async saveCertificate() {
      if (!this.editingCertificate) return
      this.isLoading = true
      try {
        await new Promise(res => setTimeout(res, 300))
        // update in-memory
        this.editingCertificate.price = this.certEditForm.price
        this.editingCertificate.originalPrice = this.certEditForm.originalPrice
        this.editingCertificate.discount = this.certEditForm.discount
        if (this.editingCertificate.type === 'custom') {
          this.editingCertificate.pricePerHour = this.certEditForm.pricePerHour
        }
        this.editingCertificate.validityDays = this.certEditForm.validityDays
        this.editingCertificate.description = this.certEditForm.description
        this.editingCertificate.shortDescription = this.certEditForm.shortDescription
        this.editingCertificate.nftDescription = this.certEditForm.nftDescription
        this.editingCertificate.questDuration = this.certEditForm.questDuration
        this.editingCertificate.maxParticipants = this.certEditForm.maxParticipants
        this.editingCertificate.difficulty = this.certEditForm.difficulty
        this.editingCertificate.category = this.certEditForm.category
        this.editingCertificate.includesEquipment = this.certEditForm.includesEquipment
        this.editingCertificate.includesGameMaster = this.certEditForm.includesGameMaster
        this.editingCertificate.includesChampagne = this.certEditForm.includesChampagne
        this.editingCertificate.includesPhotoSession = this.certEditForm.includesPhotoSession
        // persist overrides
        const ov = { ...(this.certOverrides || {}) }
        ov[this.editingCertificate.id] = {
          price: this.certEditForm.price,
          originalPrice: this.certEditForm.originalPrice,
          discount: this.certEditForm.discount,
          pricePerHour: this.certEditForm.pricePerHour,
          validityDays: this.certEditForm.validityDays,
          description: this.certEditForm.description,
          shortDescription: this.certEditForm.shortDescription,
          nftDescription: this.certEditForm.nftDescription,
          questDuration: this.certEditForm.questDuration,
          maxParticipants: this.certEditForm.maxParticipants,
          difficulty: this.certEditForm.difficulty,
          category: this.certEditForm.category,
          includesEquipment: this.certEditForm.includesEquipment,
          includesGameMaster: this.certEditForm.includesGameMaster,
          includesChampagne: this.certEditForm.includesChampagne,
          includesPhotoSession: this.certEditForm.includesPhotoSession,
        }
        this.certOverrides = ov
        saveRoomOverrides(ov) // Reuse for now
        this.showCertEditModal = false
        this.editingCertificate = null
      } catch (e) {
        console.error('Save error:', e)
      } finally {
        this.isLoading = false
      }
    },
    cancelEdit() {
      this.showEditModal = false
      this.editingRoom = null
      this.editForm = {
        pricePerNight: 0,
        pricePerHour: 0,
        image: '',
        shortDescription: '',
        features: '',
        discount: 0,
        isSpecialOffer: false,
        level: 'beginner',
        category: 'beginner',
        size: 0,
        maxGuests: 0,
        floor: 0,
        roomNumber: '',
      }
    },
    cancelCertEdit() {
      this.showCertEditModal = false
      this.editingCertificate = null
      this.certEditForm = {
        price: 0,
        originalPrice: 0,
        discount: 0,
        pricePerHour: 0,
        validityDays: 365,
        description: '',
        shortDescription: '',
        nftDescription: '',
        questDuration: '',
        maxParticipants: 2,
        difficulty: 'beginner',
        category: 'beginner',
        includesEquipment: false,
        includesGameMaster: false,
        includesChampagne: false,
        includesPhotoSession: false,
      }
    },
    logout() {
      removeAdminToken()
      this.$router.push('/admin/login')
    },
    toggleSortDir() {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc'
    },
    toggleCertSortDir() {
      this.certSortDir = this.certSortDir === 'asc' ? 'desc' : 'asc'
    },
    exportCsv() {
      const rows = [['Room', 'Level', 'Price per Night', 'Price per Hour', 'Rating']]
      this.filteredSortedRooms.forEach(r =>
        rows.push([r.name, r.level, r.pricePerNight, r.pricePerHour, r.rating])
      )
      const csv = rows
        .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
        .join('\n')
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'rooms.csv'
      a.click()
      URL.revokeObjectURL(url)
    },
    exportCertCsv() {
      const rows = [['Certificate', 'Type', 'Duration', 'Price', 'Validity']]
      this.filteredSortedCertificates.forEach(c => {
        const duration =
          c.type === 'custom' ? 'Custom' : c.type === 'night' ? '1 night' : `${c.hours} hours`
                 const price = c.type === 'custom' ? `${c.price}€/h` : `${c.price}€`
         rows.push([c.name, c.type, duration, price, `${c.validityDays} days`])
       })
       const csv = rows
         .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))
         .join('\n')
       const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
       const url = URL.createObjectURL(blob)
       const a = document.createElement('a')
       a.href = url
       a.download = 'certificates.csv'
       a.click()
       URL.revokeObjectURL(url)
     },
     async resetChanges() {
       clearRoomOverrides()
       this.overrides = {}
       await this.loadRooms()
     },
     async resetCertChanges() {
       // Clear certificate overrides
       this.certOverrides = {}
       this.loadCertificates()
     },
     loadStats() {
       this.stats = [...getCurrentStats()]
       this.additionalStats = [...getCurrentAdditionalStats()]
     },
         loadContentSettings() {
      try {
        const settings = loadContentSettings()
        console.log('Loaded content settings:', settings)
        
        // Обеспечиваем наличие всех необходимых структур
        this.contentSettings = {
          whyChooseUs: {
            title: settings.whyChooseUs?.title || '',
            subtitle: settings.whyChooseUs?.subtitle || '',
            features: settings.whyChooseUs?.features || []
          },
          hero: {
            title: settings.hero?.title || '',
            subtitle: settings.hero?.subtitle || ''
          },
          stats: {
            title: settings.stats?.title || '',
            subtitle: settings.stats?.subtitle || ''
          },
          reviews: {
            title: settings.reviews?.title || '',
            subtitle: settings.reviews?.subtitle || ''
          },
          ...settings
        }
        
        this.availableIcons = [...availableIcons]
        console.log('Content settings loaded successfully:', this.contentSettings)
      } catch (error) {
        console.error('Error loading content settings:', error)
      }
    },
     saveContentSettings() {
       try {
         const success = saveContentSettingsToStorage(this.contentSettings)
         if (success) {
           alert('Content settings saved successfully!')
         } else {
           alert('Failed to save content settings.')
         }
       } catch (error) {
         console.error('Error saving content settings:', error)
         alert('Error saving content settings.')
       }
     },
     resetContentSettings() {
       const confirm = window.confirm(
         'Are you sure you want to reset all content settings to their default values? This action cannot be undone.'
       )
       if (confirm) {
         try {
           resetContentSettingsToStorage()
           this.loadContentSettings()
           alert('Content settings have been reset to default values.')
         } catch (error) {
           console.error('Error resetting content settings:', error)
           alert('Failed to reset content settings to default values.')
         }
       }
     },
     addFeature() {
       const newFeature = {
         id: Date.now(),
         icon: '⭐',
         title: 'New Feature',
         description: 'Feature description',
         isActive: true,
         order: this.contentSettings.whyChooseUs.features.length + 1,
       }
       this.contentSettings.whyChooseUs.features.push(newFeature)
     },
     removeFeature(index) {
       this.contentSettings.whyChooseUs.features.splice(index, 1)
       // Update order numbers
       this.contentSettings.whyChooseUs.features.forEach((feature, idx) => {
         feature.order = idx + 1
       })
     },
     moveFeature(index, direction) {
       if (direction === 'up' && index > 0) {
         const temp = this.contentSettings.whyChooseUs.features[index]
         this.contentSettings.whyChooseUs.features[index] =
           this.contentSettings.whyChooseUs.features[index - 1]
         this.contentSettings.whyChooseUs.features[index - 1] = temp
         // Update order numbers
         this.contentSettings.whyChooseUs.features.forEach((feature, idx) => {
           feature.order = idx + 1
         })
       } else if (
         direction === 'down' &&
         index < this.contentSettings.whyChooseUs.features.length - 1
       ) {
         const temp = this.contentSettings.whyChooseUs.features[index]
         this.contentSettings.whyChooseUs.features[index] =
           this.contentSettings.whyChooseUs.features[index + 1]
         this.contentSettings.whyChooseUs.features[index + 1] = temp
         // Update order numbers
         this.contentSettings.whyChooseUs.features.forEach((feature, idx) => {
           feature.order = idx + 1
         })
       }
     },
     editStat(stat) {
       this.editingStat = stat
       this.statEditForm = { ...stat }
       this.showStatEditModal = true
     },
     editAdditionalStat(stat) {
       this.editingAdditionalStat = stat
       this.additionalStatEditForm = { ...stat }
       this.showAdditionalStatEditModal = true
     },
     async saveStat() {
       if (!this.editingStat) return

       this.isLoading = true
       try {
         await new Promise(res => setTimeout(res, 300))

         // Update using the new function
         const success = updateStat(this.editingStat.id, this.statEditForm)

         if (success) {
           // Reload stats to get updated data
           this.loadStats()
           this.showStatEditModal = false
           this.editingStat = null
         }
       } catch (e) {
         console.error('Save error:', e)
       } finally {
         this.isLoading = false
       }
     },
     async saveAdditionalStat() {
       if (!this.editingAdditionalStat) return

       this.isLoading = true
       try {
         await new Promise(res => setTimeout(res, 300))

         // Update using the new function
         const success = updateAdditionalStat(
           this.editingAdditionalStat.id,
           this.additionalStatEditForm
         )

         if (success) {
           // Reload stats to get updated data
           this.loadStats()
           this.showAdditionalStatEditModal = false
           this.editingAdditionalStat = null
         }
       } catch (e) {
         console.error('Save error:', e)
       } finally {
         this.isLoading = false
       }
     },
     cancelStatEdit() {
       this.showStatEditModal = false
       this.editingStat = null
     },
     cancelAdditionalStatEdit() {
       this.showAdditionalStatEditModal = false
       this.editingAdditionalStat = null
     },
     async resetStatsToDefaults() {
       const confirm = window.confirm(
         'Are you sure you want to reset all statistics to their default values? This action cannot be undone.'
       )
       if (confirm) {
         this.isLoading = true
         try {
           await new Promise(res => setTimeout(res, 300))

           // Reset to defaults using the imported function
           resetStats()

           // Reload stats to show default values
           this.loadStats()

           alert('Statistics have been reset to default values.')
         } catch (e) {
           console.error('Error resetting stats:', e)
           alert('Failed to reset statistics to default values.')
         } finally {
           this.isLoading = false
         }
       }
     },
     // Room management methods
     toggleRoomSortDir() {
       this.roomSortDir = this.roomSortDir === 'asc' ? 'desc' : 'asc'
     },
     exportRoomCsv() {
       const csvContent = this.generateRoomCsv()
       const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
       const link = document.createElement('a')
       const url = URL.createObjectURL(blob)
       link.setAttribute('href', url)
       link.setAttribute('download', 'rooms_export.csv')
       link.style.visibility = 'hidden'
       document.body.appendChild(link)
       link.click()
       document.body.removeChild(link)
     },
     generateRoomCsv() {
       const headers = ['Name', 'Level', 'Price/Night', 'Price/Hour', 'Rating', 'Size', 'Features']
       const rows = this.rooms.map(room => [
         room.name,
         room.level,
         room.pricePerNight,
         room.pricePerHour,
         room.rating,
         room.size,
         room.features.join(', '),
       ])
       return [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n')
     },
     openAddRoomModal() {
       this.newRoomForm = {
         id: '',
         name: '',
         image: '',
         pricePerNight: 0,
         pricePerHour: 0,
         shortDescription: '',
         fullDescription: '',
         level: 'beginner',
         category: 'beginner',
         discount: 0,
       }
       this.showAddModal = true
     },
     cancelAddModal() {
       this.showAddModal = false
       this.newRoomForm = {
         id: '',
         name: '',
         image: '',
         pricePerNight: 0,
         pricePerHour: 0,
         shortDescription: '',
         fullDescription: '',
         level: 'beginner',
         category: 'beginner',
         discount: 0,
       }
     },
     addRoom() {
       // generate slug if id empty
       const slugify = s =>
         String(s || '')
           .toLowerCase()
           .trim()
           .replace(/[^a-z0-9\-\s]/g, '')
           .replace(/\s+/g, '-')
           .replace(/-+/g, '-')
       if (!this.newRoomForm.name && !this.newRoomForm.id) {
         alert('Please fill room id or name')
         return
       }
       let id = this.newRoomForm.id ? slugify(this.newRoomForm.id) : slugify(this.newRoomForm.name)
       if (!id) {
         alert('Please enter a valid room id')
         return
       }
       // ensure unique id
       const existingIds = new Set([
         ...(this.rooms || []).map(r => r.id),
         ...(loadAddedRooms() || []).map(r => r.id),
       ])
       let uniqueId = id
       let i = 1
       while (existingIds.has(uniqueId)) {
         uniqueId = `${id}-${i++}`
       }
       const featuresArr = (this.newRoomForm.features || '')
         .split(',')
         .map(s => s.trim())
         .filter(Boolean)
       const added = loadAddedRooms()
       added.push({
         id: uniqueId,
         name: this.newRoomForm.name || uniqueId,
         image: this.newRoomForm.image || '',
         pricePerNight: Number(this.newRoomForm.pricePerNight) || 0,
         pricePerHour: Number(this.newRoomForm.pricePerHour) || 0,
         shortDescription: this.newRoomForm.shortDescription || '',
         fullDescription: this.newRoomForm.fullDescription || '',
         level: this.newRoomForm.level,
         category: this.newRoomForm.category,
         discount: Number(this.newRoomForm.discount) || 0,
         isSpecialOffer: !!this.newRoomForm.isSpecialOffer,
         specialOffer: this.newRoomForm.specialOffer || '',
         rating: 0,
         features: featuresArr,
         amenities: {},
         galleryImages: [],
         reviews: [],
       })
       saveAddedRooms(added)
       this.showAddModal = false
       this.loadRooms()
     },
     deleteRoom(room) {
       const confirmDel = window.confirm(`Delete room "${room.name}"?`)
       if (!confirmDel) return
       // If room exists in added list, remove it; otherwise mark as deleted
       const added = loadAddedRooms()
       const idx = added.findIndex(r => r.id === room.id)
       if (idx !== -1) {
         added.splice(idx, 1)
         saveAddedRooms(added)
       } else {
         const deleted = loadDeletedRooms()
         if (!deleted.includes(room.id)) {
           deleted.push(room.id)
           saveDeletedRooms(deleted)
         }
       }
       this.loadRooms()
     },
         viewRoomDetails(room) {
      // Navigate to room detail page
      this.$router.push(`/rooms/${room.id}`)
    },
    
    // Метод для принудительного запуска анимаций мобильного меню
    triggerMobileMenuAnimations() {
      // Проверяем, что мы на мобильном устройстве
      if (window.innerWidth < 768) {
        const menuItems = document.querySelectorAll('.mobile-menu-item')
        
        menuItems.forEach((item, index) => {
          // Сбрасываем анимацию
          item.style.animation = 'none'
          item.offsetHeight // Trigger reflow
          
          // Запускаем анимацию с задержкой
          setTimeout(() => {
            item.style.animation = `mobileMenuSlideIn 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${index * 100}ms forwards`
          }, 50)
        })
      }
    },
    
    // Обработчик изменения размера окна
    handleResize() {
      // Перезапускаем анимации при изменении размера
      if (window.innerWidth < 768) {
        this.triggerMobileMenuAnimations()
      }
    },
  },
  
  beforeDestroy() {
    // Убираем обработчик при уничтожении компонента
    window.removeEventListener('resize', this.handleResize)
  },
}
 </script>

 <style scoped>
 /* Badge styles for room levels */
 .badge {
   @apply px-2 py-1 rounded-full text-xs font-medium;
 }

 .badge-beginner {
   @apply bg-green-500 text-white;
 }

 .badge-intermediate {
   @apply bg-blue-500 text-white;
 }

 .badge-advanced {
   @apply bg-purple-500 text-white;
 }

 .badge-premium {
   @apply bg-orange-500 text-white;
 }

 .badge-ultimate {
   @apply bg-red-500 text-white;
 }

 .badge-luxury {
   @apply bg-purple-600 text-white;
 }

 /* Input field styles */
 .input-field {
   @apply w-full px-3 py-2 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none transition-colors duration-200;
 }

 .select-field {
   @apply px-3 py-2 bg-bdsm-dark border border-bdsm-gold/30 rounded-lg text-white focus:border-bdsm-gold focus:outline-none transition-colors duration-200;
 }

 /* Button styles */
 .btn-primary {
   @apply bg-bdsm-gold text-white px-4 py-2 rounded-lg font-semibold hover:bg-bdsm-gold/90 transition-all duration-200;
 }

 .btn-secondary {
   @apply bg-transparent text-white border border-bdsm-gold/30 px-4 py-2 rounded-lg font-semibold hover:bg-bdsm-gold/20 hover:border-bdsm-gold/50 transition-all duration-200;
 }

 /* Mobile-specific button styles */
 .btn-secondary-mobile {
   @apply bg-transparent text-white border border-bdsm-gold/30 px-3 py-2 rounded-lg font-medium hover:bg-bdsm-gold/20 hover:border-bdsm-gold/50 transition-all duration-200;
 }

 .btn-action-mobile {
   @apply px-3 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center;
 }

 /* Card styles */
 .card {
   @apply bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-4 md:p-6;
 }

 /* Table styles */
 table {
   @apply border-collapse;
 }

 th {
   @apply text-left py-3 px-4 text-bdsm-gold font-semibold border-b border-bdsm-gold/30;
 }

 td {
   @apply py-4 px-4 border-b border-bdsm-gold/10;
 }

 tr:hover {
   @apply bg-bdsm-gold/5 transition-colors;
 }

 /* Mobile optimizations */
 @media (max-width: 768px) {
   .line-clamp-2 {
     display: -webkit-box;
     -webkit-line-clamp: 2;
     -webkit-box-orient: vertical;
     overflow: hidden;
   }
 }

 /* Mobile Menu Animation Styles */
 .mobile-menu-item {
   opacity: 0;
   transform: translateY(-20px);
   animation: mobileMenuSlideIn 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
   will-change: transform, opacity;
   transform-style: preserve-3d;
   backface-visibility: hidden;
   /* Принудительно включаем анимации */
   animation-fill-mode: both;
   animation-play-state: running;
 }

 /* Убеждаемся, что анимации работают на всех устройствах */
 @supports (animation: name) {
   .mobile-menu-item {
     animation: mobileMenuSlideIn 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
   }
 }

 @keyframes mobileMenuSlideIn {
   0% {
     opacity: 0;
     transform: translateY(-20px) scale(0.95);
   }
   50% {
     opacity: 0.8;
     transform: translateY(-5px) scale(0.98);
   }
   100% {
     opacity: 1;
     transform: translateY(0) scale(1);
   }
 }

 /* Support Button Styles */
 .support-button {
   display: inline-flex;
   align-items: center;
   justify-content: center;
   padding: 0.75rem 1rem;
   border-radius: 0.5rem;
   font-size: 0.875rem;
   font-weight: 500;
   text-decoration: none;
   transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
   position: relative;
   overflow: hidden;
 }

 .support-button-inner {
   display: flex;
   align-items: center;
   gap: 0.5rem;
   color: white;
   z-index: 2;
   position: relative;
 }

 .support-button::before {
   content: '';
   position: absolute;
   top: 0;
   left: 0;
   right: 0;
   bottom: 0;
   background: linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%);
   border-radius: 0.5rem;
   z-index: 1;
   transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
 }

 .support-button::after {
   content: '';
   position: absolute;
   top: -2px;
   left: -2px;
   right: -2px;
   bottom: -2px;
   background: linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%);
   border-radius: 0.625rem;
   z-index: 0;
   opacity: 0.6;
   filter: blur(4px);
   transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
 }

 .support-button:hover::before {
   background: linear-gradient(135deg, #059669 0%, #047857 50%, #065f46 100%);
   transform: scale(1.05);
 }

 .support-button:hover::after {
   opacity: 0.8;
   filter: blur(6px);
   transform: scale(1.1);
 }

 .support-button:active::before {
   transform: scale(0.95);
 }

 .support-button:active::after {
   transform: scale(0.9);
 }

 /* Enhanced mobile menu animations */
 @media (max-width: 768px) {
   /* Убираем nth-child, так как элементы в разных контейнерах */
   .mobile-menu-item[style*="animation-delay: 0ms"] { animation-delay: 0ms !important; }
   .mobile-menu-item[style*="animation-delay: 100ms"] { animation-delay: 100ms !important; }
   .mobile-menu-item[style*="animation-delay: 200ms"] { animation-delay: 200ms !important; }
   .mobile-menu-item[style*="animation-delay: 300ms"] { animation-delay: 300ms !important; }
   .mobile-menu-item[style*="animation-delay: 400ms"] { animation-delay: 400ms !important; }
   
   /* Добавляем hover эффекты для мобильных */
   .mobile-menu-item:hover {
     transform: translateY(-2px);
     transition: transform 0.2s ease;
   }
 }
 </style>