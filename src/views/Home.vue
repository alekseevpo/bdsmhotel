<template>
  <div class="pt-16 relative z-10 min-h-screen">
    <!-- Hero Section -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <div class="relative z-50 text-center px-4 max-w-4xl mx-auto">
        <div
          class="bg-black/40 px-8 py-8 rounded-xl backdrop-blur-md border border-bdsm-gold/30 max-w-4xl mx-auto"
        >
          <h1
            class="text-5xl md:text-7xl font-elegant font-bold text-bdsm-gold mb-6 drop-shadow-2xl text-shadow-lg"
          >
            Luxury BDSM Hotel
          </h1>
          <p
            class="text-xl md:text-2xl text-white leading-relaxed animate-fade-in animate-slide-up italic"
          >
            Your ultimate destination for luxury, privacy, and unforgettable experiences. Where
            fantasies become reality in the most elegant and discreet setting.
          </p>
        </div>

        <div class="mt-8 flex justify-center">
          <router-link to="/rooms" class="btn-primary"> Explore Rooms </router-link>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-12 px-4 relative z-10">
      <div class="max-w-7xl mx-auto">
        <div
          class="bg-black/40 backdrop-blur-md border border-bdsm-gold/30 rounded-2xl p-8 relative overflow-hidden"
        >
          <!-- Decorative corner elements -->
          <div
            class="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-bdsm-gold/40 rounded-tl-2xl"
          ></div>
          <div
            class="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-bdsm-gold/40 rounded-tr-2xl"
          ></div>
          <div
            class="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-bdsm-gold/40 rounded-bl-2xl"
          ></div>
          <div
            class="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-bdsm-gold/40 rounded-br-2xl"
          ></div>

          <h2 class="section-title text-center text-bdsm-gold mb-12">Why Choose Us</h2>

          <div class="grid md:grid-cols-3 gap-8">
            <div
              class="card text-center bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl p-6 relative group hover:scale-105 transition-all duration-500"
            >
              <!-- Hover effect border -->
              <div
                class="absolute inset-0 rounded-xl bg-gradient-to-r from-bdsm-gold/0 via-bdsm-gold/20 to-bdsm-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              ></div>

              <div class="relative z-10">
                <div
                  class="w-16 h-16 bg-bdsm-gold rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-bdsm-gold/80 transition-colors duration-300"
                >
                  <svg
                    class="w-8 h-8 text-bdsm-dark"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    ></path>
                  </svg>
                </div>
                <h3
                  class="text-2xl font-elegant font-bold text-bdsm-gold mb-4 group-hover:text-bdsm-gold/80 transition-colors duration-300"
                >
                  Absolute Privacy
                </h3>
                <p class="text-white group-hover:text-white/90 transition-colors duration-300">
                  Your identity and preferences remain completely confidential. We prioritize
                  discretion above all else.
                </p>
              </div>
            </div>

            <div
              class="card text-center bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl p-6 relative group hover:scale-105 transition-all duration-500"
            >
              <!-- Hover effect border -->
              <div
                class="absolute inset-0 rounded-xl bg-gradient-to-r from-bdsm-gold/0 via-bdsm-gold/20 to-bdsm-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              ></div>

              <div class="relative z-10">
                <div
                  class="w-16 h-16 bg-bdsm-gold rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-bdsm-gold/80 transition-colors duration-300"
                >
                  <svg
                    class="w-8 h-8 text-bdsm-dark"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    ></path>
                  </svg>
                </div>
                <h3
                  class="text-2xl font-elegant font-bold text-bdsm-gold mb-4 group-hover:text-bdsm-gold/80 transition-colors duration-300"
                >
                  Luxury Experience
                </h3>
                <p class="text-white group-hover:text-white/90 transition-colors duration-300">
                  Premium amenities, custom-designed rooms, and professional service for the most
                  discerning guests.
                </p>
              </div>
            </div>

            <div
              class="card text-center bg-black/30 backdrop-blur-sm border border-white/10 rounded-xl p-6 relative group hover:scale-105 transition-all duration-500"
            >
              <!-- Hover effect border -->
              <div
                class="absolute inset-0 rounded-xl bg-gradient-to-r from-bdsm-gold/0 via-bdsm-gold/20 to-bdsm-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              ></div>

              <div class="relative z-10">
                <div
                  class="w-16 h-16 bg-bdsm-gold rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-bdsm-gold/80 transition-colors duration-300"
                >
                  <svg
                    class="w-8 h-8 text-bdsm-dark"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                </div>
                <h3
                  class="text-2xl font-elegant font-bold text-bdsm-gold mb-4 group-hover:text-bdsm-gold/80 transition-colors duration-300"
                >
                  Safe & Sanitized
                </h3>
                <p class="text-white group-hover:text-white/90 transition-colors duration-300">
                  All equipment and rooms are thoroughly cleaned and sanitized between guests for
                  your safety.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Decorative Separator -->
    <div class="py-4 flex justify-center">
      <div
        class="w-24 h-px bg-gradient-to-r from-transparent via-bdsm-gold/50 to-transparent"
      ></div>
      <div class="mx-4 w-3 h-3 bg-bdsm-gold/60 rounded-full"></div>
      <div
        class="w-24 h-px bg-gradient-to-r from-transparent via-bdsm-gold/50 to-transparent"
      ></div>
    </div>

    <!-- Featured Rooms Section -->
    <section class="py-12 md:py-16 px-4 relative z-10">
      <div class="max-w-7xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <h2 class="text-4xl md:text-5xl font-elegant font-bold text-bdsm-gold mb-4 shadow-thin">
            Featured Rooms
          </h2>
          <p class="text-xl text-white/80 max-w-3xl mx-auto italic">
            Discover our most popular luxury rooms, each designed to fulfill your deepest desires with elegance and discretion
          </p>
        </div>

        <!-- Featured Rooms Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <div
            v-for="room in featuredRooms"
            :key="room.id"
            class="group bg-gradient-to-br from-bdsm-dark/80 to-purple-900/40 backdrop-blur-sm rounded-2xl overflow-hidden border border-bdsm-gold/30 hover:border-bdsm-gold/60 transition-all duration-500 hover:scale-105 cursor-pointer"
            @click="viewRoomDetails(room)"
          >
            <!-- Room Image -->
            <div class="relative overflow-hidden h-48 md:h-56">
              <img
                v-if="room.image"
                :src="room.image"
                :alt="`${room.name} photo`"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
              
              <!-- Category Badge -->
              <div class="absolute top-3 right-3 z-20">
                <span
                  :class="`px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
                    room.category === 'beginner'
                      ? 'bg-green-500/80 text-white'
                      : room.category === 'intermediate'
                        ? 'bg-blue-500/80 text-white'
                        : room.category === 'advanced'
                          ? 'bg-purple-500/80 text-white'
                          : 'bg-bdsm-gold/80 text-bdsm-dark'
                  }`"
                >
                  {{
                    room.category === 'beginner'
                      ? 'Beginner'
                      : room.category === 'intermediate'
                        ? 'Intermediate'
                        : room.category === 'advanced'
                          ? 'Advanced'
                          : 'Premium'
                  }}
                </span>
              </div>
              
              <!-- Price Badge -->
              <div class="absolute bottom-3 left-3 z-20">
                <div class="bg-bdsm-dark/80 backdrop-blur-sm text-bdsm-gold px-2 py-1 rounded-lg text-sm font-bold">
                  ${{ room.pricePerNight }}/night
                </div>
              </div>
            </div>

            <!-- Room Content -->
            <div class="p-6">
              <h3 class="text-xl md:text-2xl font-elegant font-bold text-white mb-2 group-hover:text-bdsm-gold transition-colors duration-300">
                {{ room.name }}
              </h3>
              
              <div class="flex items-center space-x-4 mb-3">
                <div class="flex items-center space-x-1">
                  <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  <span class="text-sm text-gray-300">{{ room.rating }}</span>
                </div>
                <span class="text-sm text-gray-400">{{ room.level }}</span>
                <span class="text-sm text-gray-400">{{ room.maxGuests }} guests</span>
              </div>
              
              <p class="text-white/70 mb-4 line-clamp-3">
                {{ room.shortDescription }}
              </p>
              
              <!-- Features -->
              <div class="flex flex-wrap gap-2 mb-4">
                <span
                  v-for="feature in room.features.slice(0, 3)"
                  :key="feature"
                  class="px-2 py-1 bg-bdsm-gold/10 text-bdsm-gold rounded-full text-xs border border-bdsm-gold/20"
                >
                  {{ feature }}
                </span>
              </div>
              
              <!-- Actions -->
              <div class="grid grid-cols-3 gap-2">
                <button
                  @click.stop="viewRoomDetails(room)"
                  class="bg-bdsm-gold text-bdsm-dark py-2 px-3 rounded-lg font-medium hover:bg-bdsm-gold/90 transition-all duration-300 text-xs"
                >
                  View Details
                </button>
                <button
                  @click.stop="bookRoom(room)"
                  class="bg-bdsm-gold/20 text-bdsm-gold border border-bdsm-gold/40 py-2 px-3 rounded-lg font-medium hover:bg-bdsm-gold/30 transition-all duration-300 text-xs"
                >
                  Book Now
                </button>
                <button
                  @click.stop="buyCertificate(room)"
                  class="bg-emerald-600/20 text-emerald-400 border border-emerald-400/40 py-2 px-3 rounded-lg font-medium hover:bg-emerald-600/30 transition-all duration-300 text-xs"
                >
                  <svg class="w-3 h-3 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>
                  </svg>
                  Certificate
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- View All Rooms CTA -->
        <div class="text-center mt-12">
          <router-link
            to="/rooms"
            class="inline-flex items-center space-x-2 bg-bdsm-gold text-bdsm-dark px-8 py-3 rounded-lg font-medium hover:bg-bdsm-gold/90 transition-all duration-300 transform hover:scale-105"
          >
            <span>View All Rooms</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <div class="py-8 relative z-10">
      <Stats />
    </div>

    <!-- Decorative Separator -->
    <div class="py-4 flex justify-center">
      <div
        class="w-24 h-px bg-gradient-to-r from-transparent via-bdsm-gold/30 to-transparent"
      ></div>
      <div class="mx-4 w-2 h-2 bg-bdsm-gold/40 rounded-full"></div>
      <div
        class="w-24 h-px bg-gradient-to-r from-transparent via-bdsm-gold/30 to-transparent"
      ></div>
    </div>

    <!-- Reviews Section -->
    <div class="py-8 relative z-10">
      <Reviews />
    </div>

    <!-- CTA Section -->
    <section
      class="py-12 px-4 bg-gradient-to-r from-bdsm-purple/30 to-bdsm-red/30 backdrop-blur-sm relative overflow-hidden z-10"
    >
      <!-- Decorative background elements -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-32 h-32 bg-bdsm-gold/20 rounded-full blur-xl"></div>
        <div
          class="absolute bottom-10 right-10 w-24 h-24 bg-bdsm-purple/30 rounded-full blur-xl"
        ></div>
        <div class="absolute top-1/2 left-1/4 w-16 h-16 bg-bdsm-red/20 rounded-full blur-lg"></div>
      </div>

      <div class="max-w-4xl mx-auto text-center relative z-10">
        <h2 class="text-4xl md:text-5xl font-elegant font-bold text-bdsm-gold mb-6 shadow-thin">
          Ready for Your Fantasy?
        </h2>
        <p class="text-xl text-white mb-8 italic">
          Book your room now and experience luxury like never before. Your desires await in our
          exclusive, private sanctuary.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link
            to="/booking"
            class="btn-primary text-lg px-8 py-4 relative group overflow-hidden"
          >
            <!-- Hover effect background -->
            <div
              class="absolute inset-0 bg-gradient-to-r from-bdsm-gold via-yellow-400 to-bdsm-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            ></div>
            <span class="relative z-10">Reserve Your Room</span>
          </router-link>
          <a
            href="https://wa.me/447418319369?text=Hi! I'm interested in your BDSM hotel. Can you tell me more?"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 transform hover:scale-105"
          >
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
              />
            </svg>
            <span class="relative z-10">Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Gifts Section -->
    <section
      class="py-16 px-4 bg-gradient-to-br from-bdsm-dark via-purple-900/20 to-bdsm-dark relative overflow-hidden z-10"
    >
      <!-- Decorative background elements -->
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-20 left-20 w-40 h-40 bg-bdsm-gold/20 rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 right-20 w-32 h-32 bg-purple-500/30 rounded-full blur-3xl"></div>
        <div class="absolute top-1/3 right-1/4 w-24 h-24 bg-pink-500/20 rounded-full blur-2xl"></div>
      </div>

      <div class="max-w-6xl mx-auto relative z-10">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <h2 class="text-4xl md:text-5xl font-elegant font-bold text-bdsm-gold mb-4 shadow-thin">
            Unique Gifts
          </h2>
          <p class="text-xl text-white/80 max-w-3xl mx-auto italic">
            Discover our exclusive collection of luxury gifts and experiences that will make your stay truly unforgettable
          </p>
        </div>

        <!-- Gifts Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Gift 1: Luxury Package -->
          <div class="group bg-gradient-to-br from-bdsm-dark/80 to-purple-900/40 backdrop-blur-sm rounded-2xl p-6 border border-bdsm-gold/30 hover:border-bdsm-gold/60 transition-all duration-500 hover:scale-105">
            <div class="w-16 h-16 bg-gradient-to-br from-bdsm-gold to-yellow-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-bdsm-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h2m-1-4v4"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-bdsm-gold transition-colors duration-300">
              Luxury Package
            </h3>
            <p class="text-white/70 mb-4">
              Premium room upgrade with champagne, chocolate-covered strawberries, and rose petals
            </p>
            <div class="text-bdsm-gold font-semibold text-lg">€299</div>
          </div>

          <!-- Gift 2: Romantic Experience -->
          <div class="group bg-gradient-to-br from-bdsm-dark/80 to-pink-900/40 backdrop-blur-sm rounded-2xl p-6 border border-bdsm-gold/30 hover:border-bdsm-gold/60 transition-all duration-500 hover:scale-105">
            <div class="w-16 h-16 bg-gradient-to-br from-pink-500 to-rose-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-bdsm-gold transition-colors duration-300">
              Romantic Experience
            </h3>
            <p class="text-white/70 mb-4">
              Candlelit dinner for two, couples massage, and private balcony with city views
            </p>
            <div class="text-bdsm-gold font-semibold text-lg">€199</div>
          </div>

          <!-- Gift 3: Adventure Kit -->
          <div class="group bg-gradient-to-br from-bdsm-dark/80 to-red-900/40 backdrop-blur-sm rounded-2xl p-6 border border-bdsm-gold/30 hover:border-bdsm-gold/60 transition-all duration-500 hover:scale-105">
            <div class="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-bdsm-gold transition-colors duration-300">
              Adventure Kit
            </h3>
            <p class="text-white/70 mb-4">
              Complete BDSM starter kit with premium accessories and safety equipment
            </p>
            <div class="text-bdsm-gold font-semibold text-lg">€399</div>
          </div>

          <!-- Gift 4: VIP Treatment -->
          <div class="group bg-gradient-to-br from-bdsm-dark/80 to-blue-900/40 backdrop-blur-sm rounded-2xl p-6 border border-bdsm-gold/30 hover:border-bdsm-gold/60 transition-all duration-500 hover:scale-105">
            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-bdsm-gold transition-colors duration-300">
              VIP Treatment
            </h3>
            <p class="text-white/70 mb-4">
              Personal concierge, priority booking, exclusive access to premium facilities
            </p>
            <div class="text-bdsm-gold font-semibold text-lg">€599</div>
          </div>

          <!-- Gift 5: Wellness Package -->
          <div class="group bg-gradient-to-br from-bdsm-dark/80 to-green-900/40 backdrop-blur-sm rounded-2xl p-6 border border-bdsm-gold/30 hover:border-bdsm-gold/60 transition-all duration-500 hover:scale-105">
            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707M12 21a9 9 0 100-18 9 9 0 000 18z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-bdsm-gold transition-colors duration-300">
              Wellness Package
            </h3>
            <p class="text-white/70 mb-4">
              Spa treatment, yoga session, healthy gourmet meals, and relaxation area access
            </p>
            <div class="text-bdsm-gold font-semibold text-lg">€249</div>
          </div>

          <!-- Gift 6: Custom Experience -->
          <div class="group bg-gradient-to-br from-bdsm-dark/80 to-indigo-900/40 backdrop-blur-sm rounded-2xl p-6 border border-bdsm-gold/30 hover:border-bdsm-gold/60 transition-all duration-500 hover:scale-105">
            <div class="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-400 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 011-1h1a2 2 0 100-4H7a1 1 0 01-1-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-white mb-3 group-hover:text-bdsm-gold transition-colors duration-300">
              Custom Experience
            </h3>
            <p class="text-white/70 mb-4">
              Personalized fantasy fulfillment designed specifically for your desires and preferences
            </p>
            <div class="text-bdsm-gold font-semibold text-lg">€799</div>
          </div>
        </div>

        <!-- CTA for Gifts -->
        <div class="text-center mt-12">
          <p class="text-white/80 mb-6">
            All gifts can be added to your booking or purchased separately
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link
              to="/booking"
              class="btn-primary text-lg px-8 py-4 relative group overflow-hidden"
            >
              <div class="absolute inset-0 bg-gradient-to-r from-bdsm-gold via-yellow-400 to-bdsm-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span class="relative z-10">Book with Gifts</span>
            </router-link>
            <a
              href="https://wa.me/447418319369?text=Hi! I'm interested in your gift packages. Can you tell me more?"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300 transform hover:scale-105"
            >
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
              </svg>
              <span class="relative z-10">Ask About Gifts</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Reviews from '../components/Reviews.vue'
import Stats from '../components/Stats.vue'
import { forceRestoreScroll } from '../utils/scrollManager.js'
import { rooms } from '../data/rooms.js'

export default {
  name: 'Home',
  components: {
    Reviews,
    Stats,
  },
  data() {
    return {
      allRooms: rooms,
    }
  },
  computed: {
    featuredRooms() {
      // Select top-3 rooms: Premium (last-wish), Advanced (midnight), Popular (fantasy-tale)
      const featured = ['last-wish', 'midnight', 'fantasy-tale']
      return this.allRooms.filter(room => featured.includes(room.id))
    }
  },
  methods: {
    viewRoomDetails(room) {
      this.$router.push(`/room/${room.id}`)
    },
    bookRoom(room) {
      this.$router.push(`/booking?room=${room.id}`)
    },
    buyCertificate(room) {
      // Navigate to certificate purchase for specific room
      this.$router.push(`/certificates?room=${room.id}`)
    }
  },
  mounted() {
    // Force restore scroll on home page load
    forceRestoreScroll()
    console.log('Home page mounted, scroll restored')
  },
}
</script>

<style scoped>
/* Enhanced animations */
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 1s ease-out forwards;
}

.animate-slide-up {
  animation: slide-up 0.8s ease-out forwards;
}

/* Enhanced button hover effects */
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.3);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.2);
}

/* Smooth transitions */
.btn-primary,
.btn-secondary {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Thin black shadow for headings */
.shadow-thin {
  text-shadow: 1px 1px 0px rgba(0, 0, 0, 0.8);
}

/* Ensure scrolling works on mobile */
.pt-16 {
  overflow-y: auto !important;
  height: auto !important;
}

/* Force body scroll on this page */
:deep(body) {
  overflow: auto !important;
  height: auto !important;
}

/* Line clamp utility */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
