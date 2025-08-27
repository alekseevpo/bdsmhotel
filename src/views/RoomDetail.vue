<template>
  <div class="pt-16">
    <!-- Room Header -->
    <section
      class="py-20 px-4 bg-gradient-to-r from-bdsm-dark/90 via-bdsm-purple/30 to-bdsm-dark/90 backdrop-blur-sm"
    >
      <div class="max-w-7xl mx-auto">
        <!-- Back to Catalog Button -->
        <div class="mb-8">
          <router-link
            to="/rooms"
            class="inline-flex items-center text-bdsm-gold hover:text-white transition-colors duration-200"
          >
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Catalog
          </router-link>
        </div>

        <div v-if="room" class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Room Image Gallery -->
          <div class="relative">
            <div class="room-gallery">
              <div
                class="main-image mb-4 relative overflow-hidden rounded-xl border border-bdsm-gold/20"
              >
                <img
                  v-if="room && room.galleryImages && room.galleryImages[currentImageIndex]"
                  :src="room.galleryImages[currentImageIndex]"
                  :alt="`${room.name} photo`"
                  class="w-full h-80 object-cover transition-all duration-500"
                  loading="lazy"
                />
                <img
                  v-else
                  :src="room.image"
                  :alt="`${room.name} photo`"
                  class="w-full h-80 object-cover"
                  loading="lazy"
                />
              </div>
              <div class="thumbnail-grid grid grid-cols-4 gap-2">
                <div
                  v-for="(image, index) in room.galleryImages"
                  :key="index"
                  :class="[
                    'thumbnail cursor-pointer transition-all duration-300 rounded-lg overflow-hidden',
                    currentImageIndex === index
                      ? 'ring-2 ring-bdsm-gold'
                      : 'opacity-70 hover:opacity-100',
                  ]"
                  @click="currentImageIndex = index"
                >
                  <img
                    :src="image"
                    :alt="`${room.name} thumbnail ${index + 1}`"
                    class="w-full h-16 object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Room Info -->
          <div>
            <div class="flex items-center justify-between mb-4">
              <span :class="`badge badge-${room.level || 'beginner'}`">{{
                room.level || 'Beginner'
              }}</span>
              <div class="flex items-center space-x-2 text-bdsm-gold">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                </svg>
                <span class="font-semibold">{{ room.rating || 0 }}/5</span>
              </div>
            </div>

            <h1 class="text-5xl md:text-6xl font-elegant font-bold text-bdsm-gold mb-6">
              {{ room.name }}
            </h1>
            <p class="text-xl text-white mb-6 leading-relaxed">
              {{ room.shortDescription }}
            </p>

            <!-- Pricing -->
            <div
              class="bg-bdsm-dark/50 backdrop-blur-sm rounded-xl p-6 mb-8 border border-bdsm-gold/30"
            >
              <h3 class="text-lg font-semibold text-white mb-4">Pricing Options</h3>
              <div class="grid grid-cols-2 gap-4">
                <div class="text-center p-4 bg-bdsm-purple/20 rounded-lg">
                  <div class="text-3xl font-bold text-bdsm-gold">
                    {{ room?.pricePerNight || 0 }}€
                  </div>
                  <div class="text-gray-400 text-sm">per night</div>
                  <div class="text-xs text-bdsm-gold/70 mt-1">24 hours access</div>
                </div>
                <div class="text-center p-4 bg-bdsm-red/20 rounded-lg">
                  <div class="text-3xl font-bold text-bdsm-gold">
                    {{ room?.pricePerHour || 0 }}€
                  </div>
                  <div class="text-gray-400 text-sm">per hour</div>
                  <div class="text-xs text-bdsm-gold/70 mt-1">minimum 2 hours</div>
                </div>
              </div>
            </div>

            <!-- Features -->
            <div class="flex flex-wrap gap-2 mb-6">
              <span
                v-for="feature in room.features"
                :key="feature"
                class="px-3 py-1 bg-bdsm-gold/20 text-bdsm-gold rounded-full text-sm border border-bdsm-gold/30"
              >
                {{ feature }}
              </span>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <button
                class="btn-primary px-8 py-4 text-xl font-semibold rounded-lg bg-bdsm-gold text-bdsm-dark hover:bg-bdsm-gold/80 transition-all duration-300 transform hover:scale-105"
                @click="bookThisRoom"
              >
                Reserve Now
              </button>
              <a
                v-if="room && room.whatsappContact"
                :href="`https://wa.me/${room.whatsappContact}?text=${encodeURIComponent(room.whatsappMessage || 'Hi! I\'m interested in this room.')}`"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary text-center flex items-center justify-center"
              >
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
                  />
                </svg>
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- NFT Reward Section -->
    <section
      v-if="room && room.nftReward"
      class="py-16 px-4 bg-gradient-to-r from-bdsm-purple/20 to-bdsm-red/20"
    >
      <div class="max-w-4xl mx-auto text-center">
        <div class="bg-bdsm-dark/50 backdrop-blur-sm rounded-xl p-8 border border-bdsm-gold/30">
          <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">
            🎁 Exclusive NFT Reward
          </h2>
          <p class="text-xl text-white mb-6">
            Book this room for a full night and receive an exclusive NFT as a memorable keepsake!
          </p>

          <div class="grid md:grid-cols-2 gap-8 items-center">
            <!-- NFT Image -->
            <div class="text-center">
              <img
                :src="room.nftReward.image"
                :alt="room.nftReward.name"
                class="w-48 h-48 mx-auto rounded-xl border-2 border-bdsm-gold/50 mb-4"
                loading="lazy"
              />
              <div class="text-sm text-gray-400">{{ room.nftReward.rarity }} Rarity</div>
            </div>

            <!-- NFT Details -->
            <div class="text-left">
              <h3 class="text-2xl font-bold text-bdsm-gold mb-3">{{ room.nftReward.name }}</h3>
              <p class="text-gray-300 mb-4">{{ room.nftReward.description }}</p>

              <h4 class="text-lg font-semibold text-white mb-2">Benefits:</h4>
              <ul class="space-y-2">
                <li
                  v-for="benefit in room.nftReward.benefits"
                  :key="benefit"
                  class="flex items-center text-gray-300"
                >
                  <svg class="w-4 h-4 text-bdsm-gold mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  {{ benefit }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Room Details -->
    <section class="py-20 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="grid lg:grid-cols-3 gap-12">
          <!-- Main Content -->
          <div class="lg:col-span-2 space-y-12">
            <!-- Description -->
            <div class="card">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Room Description</h2>
              <div class="prose prose-invert max-w-none">
                <p class="text-gray-300 leading-relaxed mb-4">
                  {{ room?.fullDescription || 'Detailed description coming soon.' }}
                </p>
                <p class="text-gray-300 leading-relaxed">
                  Each room is meticulously designed to provide the perfect balance of comfort,
                  safety, and excitement. All equipment is regularly sanitized and inspected to
                  ensure your safety and satisfaction.
                </p>
              </div>
            </div>

            <!-- Detailed Features -->
            <div
              v-if="room && room.detailedFeatures && room.detailedFeatures.length > 0"
              class="card"
            >
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Detailed Features</h2>
              <div class="grid md:grid-cols-2 gap-6">
                <div
                  v-for="feature in room.detailedFeatures"
                  :key="feature"
                  class="flex items-start space-x-3"
                >
                  <div class="w-2 h-2 bg-bdsm-gold rounded-full mt-2 flex-shrink-0"></div>
                  <span class="text-gray-300">{{ feature }}</span>
                </div>
              </div>
            </div>

            <!-- Room Specifications -->
            <div
              v-if="
                room && room.roomSpecifications && Object.keys(room.roomSpecifications).length > 0
              "
              class="card"
            >
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">
                Room Specifications
              </h2>
              <div class="grid md:grid-cols-2 gap-6">
                <div
                  v-for="(value, key) in room.roomSpecifications"
                  :key="key"
                  class="bg-bdsm-dark/30 p-4 rounded-lg"
                >
                  <div class="text-sm text-gray-400 mb-1">
                    {{ key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()) }}
                  </div>
                  <div class="text-white font-semibold">{{ value }}</div>
                </div>
              </div>
            </div>

            <!-- Amenities -->
            <div v-if="room && room.amenities" class="card">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">
                Amenities & Equipment
              </h2>
              <div class="grid md:grid-cols-2 gap-6">
                <div v-for="(amenities, category) in room.amenities" :key="category">
                  <h3 class="text-xl font-semibold text-white mb-4">{{ category }}</h3>
                  <ul class="space-y-2">
                    <li
                      v-for="amenity in amenities"
                      :key="amenity"
                      class="flex items-center space-x-3 text-gray-300"
                    >
                      <div class="w-2 h-2 bg-bdsm-gold rounded-full"></div>
                      <span>{{ amenity }}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Additional Services -->
            <div
              v-if="room && room.additionalServices && room.additionalServices.length > 0"
              class="card"
            >
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">
                Additional Services
              </h2>
              <div class="grid md:grid-cols-2 gap-4">
                <div
                  v-for="service in room.additionalServices"
                  :key="service"
                  class="bg-bdsm-dark/30 p-4 rounded-lg border border-bdsm-gold/20"
                >
                  <div class="text-gray-300">{{ service }}</div>
                </div>
              </div>
            </div>

            <!-- Safety & Rules -->
            <div class="card">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">
                Safety & House Rules
              </h2>
              <div class="space-y-4">
                <div class="flex items-start space-x-4">
                  <div
                    class="w-8 h-8 bg-bdsm-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                  >
                    <svg
                      class="w-4 h-4 text-bdsm-dark"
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
                  <div>
                    <h3 class="text-lg font-semibold text-white mb-2">Safety First</h3>
                    <p class="text-gray-300">
                      All equipment is regularly inspected and sanitized. Emergency protocols are in
                      place, and our staff is trained in safety procedures.
                    </p>
                  </div>
                </div>

                <div class="flex items-start space-x-4">
                  <div
                    class="w-8 h-8 bg-bdsm-gold rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                  >
                    <svg
                      class="w-4 h-4 text-bdsm-dark"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"
                      ></path>
                    </svg>
                  </div>
                  <div>
                    <h3 class="text-lg font-semibold text-white mb-2">House Rules</h3>
                    <p class="text-gray-300">
                      Respect the equipment and facilities. No smoking in rooms. Clean up after use.
                      Follow all safety guidelines provided by our staff.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Reviews -->
            <div v-if="room && room.reviews && room.reviews.length" class="card">
              <h2 class="text-3xl font-elegant font-bold text-bdsm-gold mb-6">Guest Reviews</h2>
              <div class="space-y-6">
                <div
                  v-for="review in room.reviews"
                  :key="review.id"
                  class="border-b border-bdsm-gold/20 pb-6 last:border-b-0"
                >
                  <div class="flex items-center justify-between mb-3">
                    <div class="flex items-center space-x-3">
                      <div
                        class="w-10 h-10 bg-bdsm-gold rounded-full flex items-center justify-center"
                      >
                        <span class="text-bdsm-dark font-bold">{{ review.author.charAt(0) }}</span>
                      </div>
                      <div>
                        <div class="font-semibold text-white">{{ review.author }}</div>
                        <div class="flex items-center space-x-1">
                          <svg
                            v-for="star in 5"
                            :key="star"
                            :class="[
                              'w-4 h-4',
                              star <= review.rating
                                ? 'text-bdsm-gold fill-current'
                                : 'text-gray-600',
                            ]"
                            viewBox="0 0 20 20"
                          >
                            <path
                              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div class="text-sm text-gray-400">{{ formatDate(review.date) }}</div>
                  </div>
                  <p class="text-gray-300">{{ review.comment }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <div class="space-y-6">
            <!-- Book Now Button -->
            <div class="card bg-gradient-to-r from-bdsm-gold/20 to-bdsm-purple/20 border-bdsm-gold/50">
              <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">Ready to Book?</h3>
              <p class="text-gray-300 text-sm mb-4">
                Reserve this room now and start planning your perfect experience.
              </p>
              <button
                @click="bookThisRoom"
                class="btn-primary w-full text-center flex items-center justify-center text-lg py-4"
              >
                <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Reserve This Room
              </button>
            </div>

            <!-- Quick Info -->
            <div class="card">
              <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">Quick Info</h3>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-gray-400">Room Size:</span>
                  <span class="text-white">{{ room?.size ?? 0 }} m²</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Max Guests:</span>
                  <span class="text-white">{{ room?.maxGuests ?? '-' }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Floor:</span>
                  <span class="text-white">{{ room?.floor ?? '-' }}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Room Number:</span>
                  <span class="text-white">{{ room?.roomNumber ?? '-' }}</span>
                </div>
              </div>
            </div>

            <!-- Policies -->
            <div class="card">
              <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">Policies</h3>
              <div class="space-y-3 text-sm">
                <div class="flex items-center space-x-2">
                  <svg
                    class="w-4 h-4 text-bdsm-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  <span class="text-gray-300">Check-in: 2:00 PM</span>
                </div>
                <div class="flex items-center space-x-2">
                  <svg
                    class="w-4 h-4 text-bdsm-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  <span class="text-gray-300">Check-out: 11:00 AM</span>
                </div>
                <div class="flex items-center space-x-2">
                  <svg
                    class="w-4 h-4 text-bdsm-gold"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                  <span class="text-gray-300">Cancellation: 24h notice</span>
                </div>
              </div>
            </div>

            <!-- Contact -->
            <div class="card">
              <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-4">Need Help?</h3>
              <p class="text-gray-300 text-sm mb-4">
                Have questions about this room? Our staff is here to help you choose the perfect
                experience.
              </p>
              <a
                v-if="room && room.whatsappContact"
                :href="`https://wa.me/${room.whatsappContact}?text=${encodeURIComponent(room.whatsappMessage || 'Hi! I\'m interested in this room.')}`"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-secondary w-full text-center flex items-center justify-center"
              >
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"
                  />
                </svg>
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular Gift Certificates Section -->
    <section class="py-20 px-4 bg-gradient-to-r from-bdsm-purple/20 to-bdsm-red/20">
      <div class="max-w-7xl mx-auto">
        <h2 class="text-4xl font-elegant font-bold text-bdsm-gold text-center mb-16">
          Popular Gift Certificates
        </h2>
        <p class="text-xl text-white text-center mb-12 max-w-3xl mx-auto">
          Perfect gifts for your loved ones or special occasions. Our certificates offer flexible
          experiences and can be customized to your preferences.
        </p>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="certificate in popularCertificates"
            :key="certificate.id"
            class="certificate-card bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-6 hover:border-bdsm-gold/40 transition-all duration-300 hover:scale-105"
          >
            <div class="text-center mb-6">
              <div
                class="w-16 h-16 bg-bdsm-gold rounded-full flex items-center justify-center mx-auto mb-4"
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
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  ></path>
                </svg>
              </div>
              <h3 class="text-xl font-elegant font-bold text-bdsm-gold mb-2">
                {{ certificate.name }}
              </h3>
              <p class="text-gray-300 text-sm mb-4">{{ certificate.description }}</p>
              <div class="text-2xl font-bold text-white mb-2">{{ certificate.price }}€</div>
              <div class="text-xs text-gray-400">{{ certificate.validity }} validity</div>
            </div>

            <div class="space-y-2 mb-6">
              <div
                v-for="feature in certificate.features"
                :key="feature"
                class="flex items-center text-sm text-gray-300"
              >
                <svg class="w-4 h-4 text-bdsm-gold mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clip-rule="evenodd"
                  />
                </svg>
                {{ feature }}
              </div>
            </div>

            <router-link
              :to="`/certificates/${certificate.id}`"
              class="btn-primary w-full text-center"
            >
              View Details
            </router-link>
          </div>
        </div>

        <div class="text-center mt-12">
          <router-link to="/certificates" class="btn-secondary text-lg px-8 py-4">
            View All Certificates
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { getRoomById, rooms as allRooms } from '../data/rooms.js'
import { loadAddedRooms, loadDeletedRooms } from '../utils/storage.js'

export default {
  name: 'RoomDetail',
  data() {
    return {
      room: null,
      currentImageIndex: 0,
      popularCertificates: [
        {
          id: 'beginner-experience',
          name: 'Beginner Experience',
          description: 'Perfect introduction to BDSM for curious couples',
          price: 150,
          validity: '12 months',
          features: [
            '2-hour session',
            'Basic equipment included',
            'Safety briefing',
            'Professional guidance',
          ],
        },
        {
          id: 'couples-package',
          name: 'Couples Package',
          description: 'Romantic BDSM experience for two',
          price: 250,
          validity: '12 months',
          features: [
            '4-hour session',
            'Premium equipment',
            'Champagne included',
            'Private consultation',
          ],
        },
        {
          id: 'luxury-escape',
          name: 'Luxury Escape',
          description: 'Ultimate BDSM experience with VIP treatment',
          price: 500,
          validity: '18 months',
          features: [
            'Full night access',
            'All equipment included',
            'Personal concierge',
            'Custom playlist',
          ],
        },
      ],
    }
  },
  mounted() {
    // Get room ID from route params and load room data
    const roomId = this.$route.params.id
    const deleted = new Set(loadDeletedRooms() || [])
    const inBase =
      getRoomById(roomId) ||
      allRooms.find(r => (r.id || '').toLowerCase() === String(roomId || '').toLowerCase())
    const added = (loadAddedRooms() || []).find(
      r => (r.id || '').toLowerCase() === String(roomId || '').toLowerCase()
    )
    this.room = added || (inBase && !deleted.has(inBase.id) ? inBase : null)
    if (!this.room) {
      console.warn('Room not found for id', roomId)
      this.$router.push('/rooms')
      return
    }
  },
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    },
    bookRoom() {
      if (this.room) {
        this.$router.push(`/booking?room=${this.room.id}`)
      }
    },
    bookThisRoom() {
      if (this.room) {
        this.$router.push(`/booking?room=${this.room.id}`)
      }
    },
  },
}
</script>

<style scoped>
/* Room gallery styles */
.room-gallery {
  @apply relative;
}

.main-image {
  @apply transition-all duration-500;
}

.thumbnail {
  @apply transition-all duration-300;
}

.thumbnail:hover {
  @apply transform scale-105;
}

/* Certificate card styles */
.certificate-card {
  @apply transition-all duration-300;
}

.certificate-card:hover {
  @apply transform scale-105;
  box-shadow: 0 8px 25px rgba(245, 158, 11, 0.15);
}

/* Badge styles */
.badge {
  @apply px-3 py-1 text-xs font-semibold rounded-full;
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

.badge-luxury {
  @apply bg-orange-500 text-white;
}

.badge-ultimate {
  @apply bg-red-500 text-white;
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

/* Card styles */
.card {
  @apply bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-6;
}

/* NFT section styles */
.nft-section {
  @apply bg-gradient-to-r from-bdsm-purple/20 to-bdsm-red/20;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .thumbnail-grid {
    @apply grid-cols-3;
  }

  .main-image {
    @apply h-64;
  }
}
</style>
