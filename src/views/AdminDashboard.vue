<template>
  <div class="min-h-screen bg-bdsm-dark">
    <!-- Admin Header -->
    <header class="bg-bdsm-dark/90 backdrop-blur-sm border-b border-bdsm-gold/30 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <h1 class="text-2xl font-elegant font-bold text-bdsm-gold">Admin Dashboard</h1>
            <span class="text-gray-400">|</span>
            <span class="text-white">{{ currentAdmin?.username || 'Admin' }}</span>
          </div>
          <div class="flex items-center space-x-4">
            <button
              @click="logout"
              class="btn-secondary"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Stats Overview -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-sm">Total Rooms</p>
              <p class="text-3xl font-bold text-bdsm-gold">{{ rooms.length }}</p>
            </div>
            <div class="w-12 h-12 bg-bdsm-gold/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-bdsm-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-sm">Average Rating</p>
              <p class="text-3xl font-bold text-bdsm-gold">{{ averageRating }}/5</p>
            </div>
            <div class="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-sm">Beginner Rooms</p>
              <p class="text-3xl font-bold text-bdsm-gold">{{ beginnerRooms }}</p>
            </div>
            <div class="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-gray-400 text-sm">Advanced Rooms</p>
              <p class="text-3xl font-bold text-bdsm-gold">{{ advancedRooms }}</p>
            </div>
            <div class="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9l.879-2.121z"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Room Management -->
      <div class="card mb-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-elegant font-bold text-bdsm-gold">Room Management</h2>
          <div class="text-gray-400 text-sm">
            Loaded: {{ rooms.length }} rooms
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="isLoading" class="text-center py-8">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-bdsm-gold mx-auto"></div>
          <p class="text-gray-400 mt-4">Loading rooms...</p>
        </div>

        <!-- Rooms Table -->
        <div v-else class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b border-bdsm-gold/30">
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Room</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Level</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Price per Night</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Price per Hour</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Rating</th>
                <th class="text-left py-3 px-4 text-bdsm-gold font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="room in rooms" 
                :key="room.id"
                class="border-b border-bdsm-gold/10 hover:bg-bdsm-gold/5 transition-colors"
              >
                <td class="py-4 px-4">
                  <div>
                    <div class="font-semibold text-white">{{ room.name }}</div>
                    <div class="text-sm text-gray-400">{{ room.shortDescription }}</div>
                  </div>
                </td>
                <td class="py-4 px-4">
                  <span :class="`badge badge-${room.level}`">{{ room.level }}</span>
                </td>
                <td class="py-4 px-4">
                  <div class="text-bdsm-gold font-semibold">{{ room.pricePerNight }}€</div>
                </td>
                <td class="py-4 px-4">
                  <div class="text-bdsm-gold font-semibold">{{ room.pricePerHour }}€</div>
                </td>
                <td class="py-4 px-4">
                  <div class="flex items-center space-x-1">
                    <span class="text-bdsm-gold">{{ room.rating }}/5</span>
                    <svg class="w-4 h-4 text-bdsm-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  </div>
                </td>
                <td class="py-4 px-4">
                  <div class="flex items-center space-x-2">
                    <button
                      @click="editRoom(room)"
                      class="text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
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

    <!-- Edit Room Modal -->
    <div v-if="showEditModal" class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div class="bg-bdsm-dark/95 backdrop-blur-md rounded-xl p-8 border border-bdsm-gold/30 max-w-md w-full mx-4">
        <div class="flex items-center justify-between mb-6">
          <h3 class="text-xl font-elegant font-bold text-bdsm-gold">
            Edit {{ editingRoom?.name }}
          </h3>
          <button
            @click="cancelEdit"
            class="text-gray-400 hover:text-white transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <form @submit.prevent="saveRoom" class="space-y-6">
          <!-- Price per Night -->
          <div>
            <label class="block text-white font-medium mb-2">Price per night (€)</label>
            <input
              v-model.number="editForm.pricePerNight"
              type="number"
              min="0"
              step="0.01"
              class="input-field w-full"
              required
            />
          </div>

          <!-- Price per Hour -->
          <div>
            <label class="block text-white font-medium mb-2">Price per hour (€)</label>
            <input
              v-model.number="editForm.pricePerHour"
              type="number"
              min="0"
              step="0.01"
              class="input-field w-full"
              required
            />
          </div>

          <!-- Action Buttons -->
          <div class="flex space-x-4">
            <button
              type="button"
              @click="cancelEdit"
              class="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="isLoading"
              class="btn-primary flex-1"
            >
              <span v-if="isLoading" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </span>
              <span v-else>Save</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { removeAdminToken, getCurrentAdmin } from '../utils/admin.js'

export default {
  name: 'AdminDashboard',
  data() {
    return {
      currentAdmin: null,
      rooms: [],
      isLoading: false,
      editingRoom: null,
      showEditModal: false,
      editForm: {
        pricePerNight: 0,
        pricePerHour: 0
      },
      showPriceModal: false,
      showNotifications: false,
      showAddRoom: false,
      priceForm: {
        roomId: null,
        priceType: null,
        newPrice: ''
      },
      notifications: [
        {
          id: 1,
          message: 'New booking received for Fantasy Tale room',
          date: new Date(Date.now() - 1000 * 60 * 30) // 30 minutes ago
        },
        {
          id: 2,
          message: 'Review submitted for Midnight room',
          date: new Date(Date.now() - 1000 * 60 * 60 * 2) // 2 hours ago
        }
      ],
      recentBookings: [
        {
          id: 1,
          roomName: 'Fantasy Tale',
          guestName: 'John Doe',
          date: new Date(Date.now() - 1000 * 60 * 60 * 2),
          status: 'confirmed'
        },
        {
          id: 2,
          roomName: 'Midnight',
          guestName: 'Jane Smith',
          date: new Date(Date.now() - 1000 * 60 * 60 * 4),
          status: 'pending'
        }
      ],
      recentReviews: [
        {
          id: 1,
          author: 'Sarah & Mike',
          rating: 5,
          comment: 'Amazing experience! The room was perfect for our first time exploring BDSM.'
        },
        {
          id: 2,
          author: 'Anonymous',
          rating: 4,
          comment: 'Great equipment quality and very clean. Staff was professional and discreet.'
        }
      ]
    }
  },
  computed: {
    adminEmail() {
      return localStorage.getItem('adminEmail') || 'admin@bdsmhotel.com'
    },
    totalRevenue() {
      return this.rooms.reduce((total, room) => {
        return total + (room.pricePerNight * 10) + (room.pricePerHour * 20)
      }, 0)
    },
    activeBookings() {
      return this.recentBookings.filter(booking => booking.status === 'confirmed').length
    },
    averageRating() {
      if (this.rooms.length === 0) return 0
      const totalRating = this.rooms.reduce((sum, room) => sum + room.rating, 0)
      return (totalRating / this.rooms.length).toFixed(1)
    },
    beginnerRooms() {
      return this.rooms.filter(room => room.level === 'beginner').length
    },
    advancedRooms() {
      return this.rooms.filter(room => room.level === 'advanced').length
    }
  },
  async mounted() {
    this.currentAdmin = getCurrentAdmin()
    await this.loadRooms()
  },
  methods: {
    async loadRooms() {
      this.isLoading = true
      try {
        // В реальном проекте здесь должен быть API запрос
        // Сейчас используем данные из rooms.js
        const { rooms } = await import('../data/rooms.js')
        this.rooms = rooms
      } catch (error) {
        console.error('Ошибка загрузки комнат:', error)
      } finally {
        this.isLoading = false
      }
    },

    editPrice(roomId, priceType) {
      this.priceForm.roomId = roomId
      this.priceForm.priceType = priceType
      const room = this.rooms.find(r => r.id === roomId)
      this.priceForm.newPrice = priceType === 'night' ? room.pricePerNight : room.pricePerHour
      this.showPriceModal = true
    },
    
    savePrice() {
      const room = this.rooms.find(r => r.id === this.priceForm.roomId)
      if (room && this.priceForm.newPrice) {
        if (this.priceForm.priceType === 'night') {
          room.pricePerNight = parseFloat(this.priceForm.newPrice)
        } else {
          room.pricePerHour = parseFloat(this.priceForm.newPrice)
        }
        
        // Show success notification
        this.notifications.unshift({
          id: Date.now(),
          message: `Price updated for ${room.name}`,
          date: new Date()
        })
        
        this.showPriceModal = false
        this.priceForm = { roomId: null, priceType: null, newPrice: '' }
      }
    },

    editRoom(room) {
      this.editingRoom = room
      this.editForm = {
        pricePerNight: room.pricePerNight,
        pricePerHour: room.pricePerHour
      }
      this.showEditModal = true
    },

    async saveRoom() {
      if (!this.editingRoom) return

      this.isLoading = true
      try {
        // В реальном проекте здесь должен быть API запрос
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Обновляем данные локально
        this.editingRoom.pricePerNight = this.editForm.pricePerNight
        this.editingRoom.pricePerHour = this.editForm.pricePerHour
        
        this.showEditModal = false
        this.editingRoom = null
      } catch (error) {
        console.error('Ошибка сохранения:', error)
      } finally {
        this.isLoading = false
      }
    },

    cancelEdit() {
      this.showEditModal = false
      this.editingRoom = null
      this.editForm = { pricePerNight: 0, pricePerHour: 0 }
    },

    deleteRoom(roomId) {
      if (confirm('Are you sure you want to delete this room?')) {
        const index = this.rooms.findIndex(r => r.id === roomId)
        if (index > -1) {
          this.rooms.splice(index, 1)
          
          // Show notification
          this.notifications.unshift({
            id: Date.now(),
            message: 'Room deleted successfully',
            date: new Date()
          })
        }
      }
    },
    
    logout() {
      removeAdminToken()
      this.$router.push('/admin/login')
    },
    
    formatDate(date) {
      return new Date(date).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
      })
    }
  }
}
</script> 