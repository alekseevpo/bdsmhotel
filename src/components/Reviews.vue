<template>
  <section class="py-20 px-4 bg-gradient-to-r from-bdsm-purple/10 to-bdsm-red/10 relative z-10">
    <div class="max-w-7xl mx-auto">
      <h2 class="section-title text-center">What Our Guests Say</h2>
      <p class="text-xl text-white text-center mb-16 max-w-3xl mx-auto italic">
        Don't just take our word for it. Here's what our valued guests have to say about their
        experiences.
      </p>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="review in reviews"
          :key="review.id"
          class="card hover:scale-105 transition-all duration-500"
        >
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 bg-bdsm-gold rounded-full flex items-center justify-center mr-4">
              <span class="text-bdsm-dark font-bold text-lg">{{ review.initials }}</span>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-white">{{ review.name }}</h3>
              <div class="flex items-center">
                <div class="flex text-bdsm-gold">
                  <svg
                    v-for="star in 5"
                    :key="star"
                    class="w-4 h-4"
                    :class="star <= review.rating ? 'text-bdsm-gold' : 'text-gray-600'"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </div>
                <span class="text-sm text-gray-400 ml-2">{{ review.rating }}/5</span>
              </div>
            </div>
          </div>

          <p class="text-gray-300 leading-relaxed mb-4">{{ review.comment }}</p>

          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-400">{{ review.date }}</span>
            <span class="text-xs text-bdsm-gold bg-bdsm-gold/10 px-2 py-1 rounded-full">
              {{ review.room }}
            </span>
          </div>
        </div>
      </div>

      <!-- Add Review Button -->
      <div class="text-center mt-12">
        <button
          class="text-bdsm-gold hover:text-bdsm-gold/80 transition-colors duration-300 text-sm"
          @click="showReviewForm = true"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            ></path>
          </svg>
          Share Your Experience
        </button>
      </div>
    </div>

    <!-- Add Review Modal -->
    <div
      v-if="showAddReview"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click="showAddReview = false"
    >
      <div class="card max-w-2xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-2xl font-elegant font-bold text-bdsm-gold">Share Your Experience</h3>
          <button
            class="absolute top-4 right-4 text-white/60 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-lg"
            @click="showReviewForm = false"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        <form class="space-y-6" @submit.prevent="submitReview">
          <div class="grid md:grid-cols-2 gap-4">
            <div>
              <label class="block text-white font-medium mb-2">First Name</label>
              <input v-model="newReview.firstName" type="text" class="input-field" required />
            </div>
            <div>
              <label class="block text-white font-medium mb-2">Last Name</label>
              <input v-model="newReview.lastName" type="text" class="input-field" required />
            </div>
          </div>

          <div>
            <label class="block text-white font-medium mb-2">Room Stayed In</label>
            <select v-model="newReview.room" class="select-field" required>
              <option value="">Select a room</option>
              <option value="Fetish Room">Fetish Room</option>
              <option value="Midnight">Midnight</option>
              <option value="Fantasy Tale">Fantasy Tale</option>
              <option value="Last Wish">Last Wish</option>
              <option value="Luxury Desire">Luxury Desire</option>
            </select>
          </div>

          <div>
            <label class="block text-white font-medium mb-2">Rating</label>
            <div class="flex items-center space-x-2">
              <button
                v-for="star in 5"
                :key="star"
                type="button"
                class="text-3xl transition-colors duration-300"
                :class="star <= newReview.rating ? 'text-bdsm-gold' : 'text-gray-600'"
                @click="newReview.rating = star"
              >
                ★
              </button>
            </div>
          </div>

          <div>
            <label class="block text-white font-medium mb-2">Your Review</label>
            <textarea
              v-model="newReview.comment"
              rows="4"
              class="textarea-field"
              placeholder="Tell us about your experience..."
              required
            ></textarea>
          </div>

          <div class="flex items-center justify-end space-x-4">
            <button
              type="button"
              class="px-6 py-3 text-gray-400 hover:text-white transition-colors duration-300"
              @click="showAddReview = false"
            >
              Cancel
            </button>
            <button
              class="btn-primary px-6 py-3 text-lg font-semibold rounded-lg bg-bdsm-gold text-bdsm-dark hover:bg-bdsm-gold/80 transition-all duration-300 transform hover:scale-105"
              @click="submitReview"
            >
              <span v-if="isSubmitting">Submitting...</span>
              <span v-else>Submit Review</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Reviews',
  data() {
    return {
      showAddReview: false,
      isSubmitting: false,
      newReview: {
        firstName: '',
        lastName: '',
        room: '',
        rating: 5,
        comment: '',
      },
      reviews: [
        {
          id: 1,
          name: 'Sarah & Michael',
          initials: 'SM',
          rating: 5,
          comment:
            'Absolutely incredible experience! The Luxury Desire suite exceeded all our expectations. The attention to detail and privacy measures are outstanding.',
          date: '2 weeks ago',
          room: 'Luxury Desire',
        },
        {
          id: 2,
          name: 'Alex',
          initials: 'A',
          rating: 5,
          comment:
            'First time trying something like this and the staff made me feel completely comfortable. The Fetish Room was perfect for beginners like me.',
          date: '1 month ago',
          room: 'Fetish Room',
        },
        {
          id: 3,
          name: 'Emma & James',
          initials: 'EJ',
          rating: 5,
          comment:
            'The Fantasy Tale room was magical. The jacuzzi and premium equipment made our anniversary unforgettable. Highly recommend!',
          date: '3 weeks ago',
          room: 'Fantasy Tale',
        },
        {
          id: 4,
          name: 'David',
          initials: 'D',
          rating: 5,
          comment:
            'Professional, discreet, and luxurious. The Last Wish room provided everything I needed for a perfect solo experience.',
          date: '1 month ago',
          room: 'Last Wish',
        },
        {
          id: 5,
          name: 'Lisa & Tom',
          initials: 'LT',
          rating: 5,
          comment:
            'The Midnight room was perfect for our needs. Great soundproofing and the enhanced equipment was top quality.',
          date: '2 months ago',
          room: 'Midnight',
        },
        {
          id: 6,
          name: 'Robert',
          initials: 'R',
          rating: 5,
          comment:
            'As someone who travels frequently for work, this place offers the perfect escape. The privacy and luxury are unmatched.',
          date: '3 months ago',
          room: 'Luxury Desire',
        },
      ],
    }
  },
  methods: {
    async submitReview() {
      this.isSubmitting = true

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))

        // Add new review
        const review = {
          id: this.reviews.length + 1,
          name: `${this.newReview.firstName} ${this.newReview.lastName}`,
          initials: `${this.newReview.firstName[0]}${this.newReview.lastName[0]}`,
          rating: this.newReview.rating,
          comment: this.newReview.comment,
          date: 'Just now',
          room: this.newReview.room,
        }

        this.reviews.unshift(review)

        // Reset form and close modal
        this.resetForm()
        this.showAddReview = false

        // Show success message
        alert('Thank you for your review! It has been submitted successfully.')
      } catch (error) {
        alert('There was an error submitting your review. Please try again.')
      } finally {
        this.isSubmitting = false
      }
    },
    resetForm() {
      this.newReview = {
        firstName: '',
        lastName: '',
        room: '',
        rating: 5,
        comment: '',
      }
    },
  },
}
</script>
