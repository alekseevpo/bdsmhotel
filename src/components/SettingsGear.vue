<template>
  <div class="settings-container">
    <!-- Стрелочка настроек -->
    <div class="fixed bottom-6 right-0 z-[9999] settings-arrow">
      <button
        class="bg-black/80 hover:bg-black text-white w-10 h-10 rounded-l-full transition-all duration-300 backdrop-blur-sm border border-gray-700/50 flex items-center justify-center group"
        :class="{ 'translate-x-0': !isOpen, 'translate-x-[-320px]': isOpen }"
        @click="toggleSettings"
      >
        <svg 
          class="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
          :class="{ 'rotate-180': isOpen }"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
        </svg>
      </button>
    </div>

    <!-- Простая панель настроек -->
    <transition
      enter-active-class="transition-all duration-500 ease-out"
      enter-from-class="opacity-0 transform translate-x-full"
      enter-to-class="opacity-100 transform translate-x-0"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 transform translate-x-0"
      leave-to-class="opacity-0 transform translate-x-full"
    >
      <div
        v-if="isOpen"
        class="fixed inset-y-0 right-0 z-[9998] w-80 bg-black/60 backdrop-blur-xl border-l border-gray-600/50 p-4 overflow-y-auto settings-panel"
      >
          <!-- Audio Player Section -->
          <div class="mb-6">
            <!-- Track Info -->
            <div class="text-white/90 text-center mb-4">
              <div class="font-semibold text-sm truncate mb-1">{{ currentTrack?.title || 'No Track' }}</div>
              <div class="text-xs opacity-70 mb-2">{{ currentTrack?.track || 'Select a track' }}</div>
              <div class="text-xs text-bdsm-gold/80">{{ currentTrack?.genre || 'Unknown Genre' }}</div>
              <!-- Индикатор загрузки -->
              <div v-if="!duration" class="mt-2">
                <div class="inline-block w-4 h-4 border-2 border-bdsm-gold/50 border-t-bdsm-gold rounded-full animate-spin"></div>
                <span class="ml-2 text-xs text-bdsm-gold/70">Loading...</span>
              </div>
            </div>

            <!-- iPhone-style Play/Pause Controls -->
            <div class="flex items-center justify-center space-x-4 mb-4">
              <!-- Previous Track Button -->
              <button
                class="iphone-btn-secondary"
                title="Previous Track"
                @click="previousTrack"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M15.41 7.41L10.83 12l4.58 4.59L14 18l-6-6 6-6 1.41 1.41z"/>
                </svg>
              </button>

              <!-- Play/Pause Button -->
              <button
                class="iphone-btn-primary"
                :class="{ 'is-playing': isPlaying }"
                title="Play/Pause"
                @click="togglePlay"
              >
                <svg v-if="!isPlaying" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                </svg>
              </button>

              <!-- Next Track Button -->
              <button
                class="iphone-btn-secondary"
                title="Next Track"
                @click="nextTrack"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                </svg>
              </button>
            </div>

            <!-- Progress Bar (iPhone style) -->
            <div class="mb-4">
              <div class="flex items-center justify-between text-xs text-white/60 mb-2">
                <span>{{ formatTime(currentTime) }}</span>
                <span>{{ formatTime(duration) }}</span>
              </div>
              <div class="progress-container">
                <div class="progress-bar">
                  <div 
                    class="progress-fill" 
                    :style="{ width: progressPercentage + '%' }"
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Volume Control Section - Центр панели -->
          <div class="mb-6 flex flex-col items-center">
            <h4 class="text-bdsm-gold font-semibold mb-4 text-center text-lg drop-shadow-lg">Volume Control</h4>
            
            <!-- Volume Control -->
            <div class="flex items-center space-x-3 mb-4">
              <button
                class="iphone-btn-volume"
                :title="isMuted ? 'Unmute' : 'Mute'"
                @click="toggleMute"
              >
                <svg v-if="!isMuted" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
                <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.87-7-8.77v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
              </button>
              <input
                type="range"
                v-model="volume"
                min="0"
                max="100"
                class="iphone-volume-slider"
                @input="updateVolume"
              />
              <span class="text-white/70 text-sm w-12">{{ volume }}%</span>
            </div>

            <!-- Playback Controls -->
            <div class="flex justify-center space-x-3">
              <button
                @click="toggleShuffle"
                class="iphone-btn-secondary"
                :class="{ 'is-active': isShuffled }"
                title="Shuffle"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.04 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
                </svg>
              </button>
              <button
                @click="toggleLoop"
                class="iphone-btn-secondary"
                :class="{ 'is-active': isLooped }"
                title="Loop"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Language Section -->
          <div class="mb-6">
            <div class="grid grid-cols-2 gap-2">
              <button
                class="p-2 text-xs rounded-lg transition-all duration-300"
                :class="
                  currentLanguage === 'en'
                    ? 'bg-yellow-400 text-gray-800'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                "
                @click="setLanguage('en')"
              >
                🇺🇸 English
              </button>
              <button
                class="p-2 text-xs rounded-lg transition-all duration-300"
                :class="
                  currentLanguage === 'ar'
                    ? 'bg-yellow-400 text-gray-800'
                    : 'bg-gray-700 text-white hover:bg-gray-600'
                "
                @click="setLanguage('ar')"
              >
                🇸🇦 العربية
              </button>
            </div>
          </div>

          <!-- Video Background Section -->
          <div class="mb-6">
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium text-gray-700">Video Background:</span>
              <button
                @click="toggleVideoBackground"
                :class="[
                  'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                  isVideoEnabled
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                ]"
              >
                {{ isVideoEnabled ? 'Enabled' : 'Disabled' }}
              </button>
            </div>
          </div>

          <!-- Notifications Section -->
          <div class="mb-6">
            <div class="flex items-center justify-between">
              <span class="text-sm font-medium text-gray-700">Notifications:</span>
              <button
                @click="toggleNotifications"
                :class="[
                  'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                  notificationsEnabled
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                ]"
              >
                {{ notificationsEnabled ? 'Enabled' : 'Disabled' }}
              </button>
            </div>
          </div>

          <!-- Support Chat Section -->
          <div class="mb-6">
            <button
              @click="openSupportChat"
              class="w-full p-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2 font-medium text-lg"
            >
              <span>💬</span>
              <span>Support Chat 24/7</span>
            </button>
          </div>

          <!-- Debug Info -->
          <div class="text-xs text-gray-400 mt-8 p-3 bg-black/60 backdrop-blur-sm rounded border border-gray-700/50">
            <p>Settings panel is working!</p>
            <p>Current state: {{ isOpen ? 'Open' : 'Closed' }}</p>
            <p>Language: {{ currentLanguage }}</p>
            <p>Video: {{ isVideoEnabled ? 'Enabled' : 'Disabled' }}</p>
            <p>Notifications: {{ notificationsEnabled ? 'Enabled' : 'Disabled' }}</p>
            <p>Audio: {{ isPlaying ? 'Playing' : 'Paused' }}</p>
            <p>Track: {{ currentTrackIndex + 1 }}/{{ playlist.length }}</p>
            <button 
              @click="resetSettings" 
              class="mt-2 px-3 py-1 bg-red-600/80 backdrop-blur-sm text-white rounded text-xs hover:bg-red-700/90 transition-all duration-300"
            >
              Reset Settings
            </button>
          </div>
        </div>
      </transition>

      <!-- Hidden Audio Element -->
      <audio
        ref="audioElement"
        :src="audioSrc"
        preload="metadata"
        @ended="onAudioEnded"
        @timeupdate="onTimeUpdate"
        @loadedmetadata="onLoadedMetadata"
      ></audio>
    </div>
</template>

<script>
export default {
  name: 'SettingsGear',
  emits: ['language-changed', 'toggle-video'],
  data() {
    return {
      isOpen: false,
      currentLanguage: 'en',
      notificationsEnabled: true,
      isVideoEnabled: true,
      // Audio player data
      isPlaying: false,
      isMuted: false,
      volume: 50,
      currentTime: 0,
      duration: 0,
      currentTrackIndex: 0,
      isShuffled: false,
      isLooped: false,
      playlist: [
        {
          title: 'Merlin Menson',
          track: 'Luxury Dreams',
          genre: 'Ambient',
          duration: '4:32',
          src: '/audio/merlin-menson-background.mp3',
        },
        {
          title: 'BDSM Hotel',
          track: 'Midnight Seduction',
          genre: 'Lounge',
          duration: '3:45',
          src: '/audio/bdsm-hotel-midnight.mp3',
        },
        {
          title: 'Velvet Room',
          track: 'Sensual Atmosphere',
          genre: 'Chillout',
          duration: '5:18',
          src: '/audio/velvet-room-sensual.mp3',
        },
        {
          title: 'Golden Hour',
          track: 'Elegant Desires',
          genre: 'Smooth Jazz',
          duration: '4:12',
          src: '/audio/golden-hour-elegant.mp3',
        },
      ],
    }
  },
  computed: {
    currentTrack() {
      return this.playlist[this.currentTrackIndex] || null
    },
    audioSrc() {
      return this.currentTrack?.src || ''
    },
    progressPercentage() {
      return this.duration > 0 ? (this.currentTime / this.duration) * 100 : 0
    },
  },
  watch: {
    volume() {
      this.saveAudioSettings()
    },
    isMuted() {
      this.saveAudioSettings()
    },
    currentTrackIndex() {
      this.saveAudioSettings()
    },
    isShuffled() {
      this.saveAudioSettings()
    },
    isLooped() {
      this.saveAudioSettings()
    },
  },
  mounted() {
    this.loadSettings()
    this.loadAudioSettings()
    // Автоматически запускаем музыку при загрузке
    this.startAutoPlay()
    // Принудительно устанавливаем Video Background в Enabled если это первая загрузка
    if (localStorage.getItem('userSettings') === null) {
      this.isVideoEnabled = true
      this.saveSettings()
    }
  },
  methods: {
    toggleSettings() {
      this.isOpen = !this.isOpen
      console.log('Settings toggled:', this.isOpen)
    },

    // Audio player methods
    togglePlay() {
      if (this.isPlaying) {
        this.$refs.audioElement.pause()
        this.isPlaying = false
        console.log('🎵 Music paused')
      } else {
        this.$refs.audioElement.play().then(() => {
          this.isPlaying = true
          console.log('🎵 Music playing:', this.currentTrack?.title)
        }).catch(error => {
          console.error('Failed to play music:', error)
          this.isPlaying = false
        })
      }
      this.saveAudioSettings()
    },

    previousTrack() {
      this.currentTrackIndex =
        this.currentTrackIndex > 0 ? this.currentTrackIndex - 1 : this.playlist.length - 1
      this.loadTrack()
      console.log('⏮️ Previous track:', this.currentTrack?.title)
    },

    nextTrack() {
      this.currentTrackIndex =
        this.currentTrackIndex < this.playlist.length - 1 ? this.currentTrackIndex + 1 : 0
      this.loadTrack()
      console.log('⏭️ Next track:', this.currentTrack?.title)
    },

    loadTrack() {
      if (this.$refs.audioElement) {
        this.$refs.audioElement.load()
        // Автоматически запускаем воспроизведение если было включено
        if (this.isPlaying) {
          setTimeout(() => {
            this.$refs.audioElement.play().then(() => {
              console.log('🎵 Track loaded and playing:', this.currentTrack?.title)
            }).catch(error => {
              console.log('Failed to play track:', error)
              this.isPlaying = false
              this.saveAudioSettings()
            })
          }, 100)
        }
      }
    },

    toggleMute() {
      if (this.$refs.audioElement) {
        this.isMuted = !this.isMuted
        this.$refs.audioElement.muted = this.isMuted
        console.log(this.isMuted ? '🔇 Music muted' : '🔊 Music unmuted')
        this.saveAudioSettings()
      }
    },

    updateVolume() {
      if (this.$refs.audioElement) {
        this.$refs.audioElement.volume = this.volume / 100
        console.log('🔊 Volume set to:', this.volume + '%')
        this.saveAudioSettings()
      }
    },

    onAudioEnded() {
      console.log('🎵 Track ended, playing next...')
      if (this.isLooped) {
        this.loadTrack()
      } else {
        this.nextTrack()
      }
    },

    onTimeUpdate() {
      if (this.$refs.audioElement) {
        this.currentTime = this.$refs.audioElement.currentTime
        this.duration = this.$refs.audioElement.duration
      }
    },

    onLoadedMetadata() {
      if (this.$refs.audioElement) {
        this.duration = this.$refs.audioElement.duration
        console.log('🎵 Track metadata loaded:', this.currentTrack?.title, 'Duration:', this.formatTime(this.duration))
      }
    },

    startAutoPlay() {
      console.log('🎵 Starting auto-play...')
      // Автоматически запускаем музыку через 1 секунду после загрузки
      setTimeout(() => {
        if (this.$refs.audioElement && this.isPlaying) {
          this.$refs.audioElement.volume = this.volume / 100
          this.$refs.audioElement.play().then(() => {
            this.isPlaying = true
            console.log('🎵 Auto-play started successfully!')
            this.saveAudioSettings()
          }).catch(error => {
            console.log('Auto-play blocked by browser:', error)
            this.isPlaying = false
            this.saveAudioSettings()
          })
        }
      }, 1000)
    },

    setLanguage(lang) {
      this.currentLanguage = lang
      this.saveSettings()
      this.$emit('language-changed', lang)
      console.log('Language changed to:', lang)
    },

    toggleVideoBackground() {
      this.isVideoEnabled = !this.isVideoEnabled
      this.saveSettings()
      this.$emit('toggle-video', this.isVideoEnabled)
      console.log('Video background toggled:', this.isVideoEnabled)
    },

    toggleNotifications() {
      this.notificationsEnabled = !this.notificationsEnabled
      this.saveSettings()
      console.log('Notifications toggled:', this.notificationsEnabled)
    },

    openSupportChat() {
      console.log('Opening support chat...')
      alert('Support chat functionality will be implemented soon! 💬')
    },

    loadSettings() {
      try {
        const settings = JSON.parse(localStorage.getItem('userSettings') || '{}')
        this.currentLanguage = settings.language || 'en'
        this.notificationsEnabled = settings.notificationsEnabled !== undefined ? settings.notificationsEnabled : true
        // По умолчанию Video Background должен быть Enabled
        this.isVideoEnabled = settings.isVideoEnabled !== undefined ? settings.isVideoEnabled : true
      } catch (error) {
        console.error('Error loading settings:', error)
      }
    },

    saveSettings() {
      try {
        const settings = {
          language: this.currentLanguage,
          notificationsEnabled: this.notificationsEnabled,
          isVideoEnabled: this.isVideoEnabled,
        }
        localStorage.setItem('userSettings', JSON.stringify(settings))
      } catch (error) {
        console.error('Error saving settings:', error)
      }
    },

    loadAudioSettings() {
      try {
        const audioSettings = JSON.parse(localStorage.getItem('audioSettings') || '{}')
        this.volume = audioSettings.volume !== undefined ? audioSettings.volume : 50
        this.isMuted = audioSettings.isMuted || false
        this.currentTrackIndex = audioSettings.currentTrackIndex || 0
        this.isShuffled = audioSettings.isShuffled || false
        this.isLooped = audioSettings.isLooped || false
        // Восстанавливаем состояние воспроизведения
        this.isPlaying = audioSettings.isPlaying !== undefined ? audioSettings.isPlaying : true
      } catch (error) {
        console.error('Error loading audio settings:', error)
      }
    },

    saveAudioSettings() {
      try {
        const audioSettings = {
          volume: this.volume,
          isMuted: this.isMuted,
          currentTrackIndex: this.currentTrackIndex,
          isShuffled: this.isShuffled,
          isLooped: this.isLooped,
          isPlaying: this.isPlaying,
        }
        localStorage.setItem('audioSettings', JSON.stringify(audioSettings))
      } catch (error) {
        console.error('Error saving audio settings:', error)
      }
    },

    formatTime(seconds) {
      if (!seconds || isNaN(seconds)) return '0:00'
      const minutes = Math.floor(seconds / 60)
      const remainingSeconds = Math.floor(seconds % 60)
      return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`
    },

    resetSettings() {
      localStorage.removeItem('userSettings')
      localStorage.removeItem('audioSettings')
      this.loadSettings()
      this.loadAudioSettings()
      console.log('Settings reset.')
    },

    playTrack(index) {
      this.currentTrackIndex = index;
      this.loadTrack();
      console.log('Playing track:', this.playlist[index].title);
    },

    toggleShuffle() {
      this.isShuffled = !this.isShuffled;
      console.log('Shuffle toggled:', this.isShuffled);
      this.saveAudioSettings();
    },

    toggleLoop() {
      this.isLooped = !this.isLooped;
      console.log('Loop toggled:', this.isLooped);
      this.saveAudioSettings();
    }
  },
}
</script>

<style scoped>
/* Анимация для панели настроек */
.settings-panel-enter-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.settings-panel-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.settings-panel-enter-to {
  opacity: 1;
  transform: translateX(0);
}

.settings-panel-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.settings-panel-leave-from {
  opacity: 1;
  transform: translateX(0);
}

.settings-panel-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

/* Дополнительные стили для прозрачной панели */
.settings-panel {
  background: rgba(31, 41, 55, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-left: 1px solid rgba(75, 85, 99, 0.5);
  box-shadow: 
    -10px 0 30px rgba(0, 0, 0, 0.3),
    inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}

/* Slider styles */
.slider::-webkit-slider-thumb {
  appearance: none;
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: #fbbf24;
  cursor: pointer;
}

.slider::-moz-range-thumb {
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: #fbbf24;
  cursor: pointer;
  border: none;
}

/* New styles for iPhone-style controls */
.iphone-btn-primary,
.iphone-btn-secondary,
.iphone-btn-volume {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, #333, #444);
  color: #fff;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: none;
  cursor: pointer;
  box-shadow: 
    0 4px 8px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.iphone-btn-primary {
  background: linear-gradient(145deg, #fbbf24, #f59e0b);
  color: #000;
  box-shadow: 
    0 6px 12px rgba(251, 191, 36, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

.iphone-btn-primary:hover {
  background: linear-gradient(145deg, #f59e0b, #d97706);
  transform: translateY(-2px) scale(1.05);
  box-shadow: 
    0 8px 16px rgba(251, 191, 36, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.iphone-btn-primary:active {
  transform: translateY(0) scale(0.98);
  box-shadow: 
    0 2px 4px rgba(251, 191, 36, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.iphone-btn-secondary {
  background: linear-gradient(145deg, #444, #555);
}

.iphone-btn-secondary:hover {
  background: linear-gradient(145deg, #555, #666);
  transform: translateY(-2px) scale(1.05);
  box-shadow: 
    0 6px 12px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.iphone-btn-secondary:active {
  transform: translateY(0) scale(0.98);
  box-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

.iphone-btn-volume {
  background: linear-gradient(145deg, #444, #555);
}

.iphone-btn-volume:hover {
  background: linear-gradient(145deg, #555, #666);
  transform: translateY(-2px) scale(1.05);
  box-shadow: 
    0 6px 12px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.iphone-btn-volume:active {
  transform: translateY(0) scale(0.98);
  box-shadow: 
    0 2px 4px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

/* Добавляем эффект пульсации для кнопки Play */
.iphone-btn-primary.is-playing {
  animation: pulse-glow 2s ease-in-out infinite;
}

@keyframes pulse-glow {
  0%, 100% {
    box-shadow: 
      0 6px 12px rgba(251, 191, 36, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
  }
  50% {
    box-shadow: 
      0 6px 12px rgba(251, 191, 36, 0.7),
      inset 0 1px 0 rgba(255, 255, 255, 0.5);
  }
}

/* Стили для активных кнопок shuffle и loop */
.iphone-btn-secondary.is-active {
  background: linear-gradient(145deg, #fbbf24, #f59e0b);
  color: #000;
  box-shadow: 
    0 4px 8px rgba(251, 191, 36, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  animation: pulse-active-btn 2s ease-in-out infinite;
}

@keyframes pulse-active-btn {
  0%, 100% {
    box-shadow: 
      0 4px 8px rgba(251, 191, 36, 0.4),
      inset 0 1px 0 rgba(255, 255, 255, 0.3);
  }
  50% {
    box-shadow: 
      0 4px 8px rgba(251, 191, 36, 0.6),
      inset 0 1px 0 rgba(255, 255, 255, 0.4);
  }
}

.iphone-volume-slider {
  -webkit-appearance: none;
  width: 120px;
  height: 6px;
  background: linear-gradient(90deg, #333, #444);
  border-radius: 3px;
  outline: none;
  opacity: 0.9;
  transition: all 0.3s ease;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
}

.iphone-volume-slider:hover {
  opacity: 1;
  transform: scaleY(1.2);
}

.iphone-volume-slider:focus {
  box-shadow: 
    inset 0 1px 3px rgba(0, 0, 0, 0.3),
    0 0 0 3px rgba(251, 191, 36, 0.3);
}

.iphone-volume-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 20px;
  height: 20px;
  background: linear-gradient(145deg, #fbbf24, #f59e0b);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
  border: 2px solid #fff;
}

.iphone-volume-slider::-webkit-slider-thumb:hover {
  transform: scale(1.2);
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.iphone-volume-slider::-webkit-slider-thumb:active {
  transform: scale(1.1);
  box-shadow: 
    0 2px 6px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.iphone-volume-slider::-moz-range-thumb {
  width: 20px;
  height: 20px;
  background: linear-gradient(145deg, #fbbf24, #f59e0b);
  border-radius: 50%;
  cursor: pointer;
  box-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  transition: all 0.3s ease;
  border: 2px solid #fff;
}

.iphone-volume-slider::-moz-range-thumb:hover {
  transform: scale(1.2);
  box-shadow: 
    0 4px 12px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(255, 255, 255, 0.4);
}

.iphone-volume-slider::-moz-range-thumb:active {
  transform: scale(1.1);
  box-shadow: 
    0 2px 6px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.progress-container {
  width: 100%;
  height: 6px;
  background: linear-gradient(90deg, #333, #444);
  border-radius: 3px;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, #fbbf24, #f59e0b);
  border-radius: 3px;
  transition: width 0.1s linear;
  position: relative;
  overflow: hidden;
}

.progress-bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #fbbf24, #f59e0b);
  border-radius: 3px;
  transition: width 0.1s linear;
  position: relative;
  overflow: hidden;
}

.progress-fill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 2s infinite;
}

.track-dot {
  width: 12px;
  height: 12px;
  background: linear-gradient(145deg, #666, #777);
  border-radius: 50%;
  border: 2px solid #444;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.track-dot::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: all 0.3s ease;
}

.track-dot:hover {
  background: linear-gradient(145deg, #fbbf24, #f59e0b);
  transform: scale(1.3);
  border-color: #fbbf24;
  box-shadow: 0 4px 12px rgba(251, 191, 36, 0.4);
}

.track-dot:hover::before {
  width: 100%;
  height: 100%;
}

.track-dot-active {
  background: linear-gradient(145deg, #fbbf24, #f59e0b);
  transform: scale(1.3);
  border-color: #fbbf24;
  box-shadow: 
    0 4px 12px rgba(251, 191, 36, 0.4),
    0 0 20px rgba(251, 191, 36, 0.2);
  animation: pulse-active 2s ease-in-out infinite;
}

@keyframes pulse-active {
  0%, 100% {
    box-shadow: 
      0 4px 12px rgba(251, 191, 36, 0.4),
      0 0 20px rgba(251, 191, 36, 0.2);
  }
  50% {
    box-shadow: 
      0 4px 12px rgba(251, 191, 36, 0.6),
      0 0 30px rgba(251, 191, 36, 0.4);
  }
}

/* Анимация для панели с учетом стрелочки */
.settings-panel-with-arrow {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: right bottom;
}

/* Исправление разрыва между стрелочкой и панелью */
.settings-container {
  position: relative;
}

/* Позиционирование панели точно на уровне стрелочки */
.settings-panel {
  bottom: 0 !important;
  right: 0 !important;
  height: 100vh !important;
  background: rgba(0, 0, 0, 0.65) !important;
  backdrop-filter: blur(25px) !important;
  -webkit-backdrop-filter: blur(25px) !important;
  border-left: 1px solid rgba(75, 85, 99, 0.6) !important;
  box-shadow: 
    -15px 0 40px rgba(0, 0, 0, 0.8),
    inset 0 0 0 1px rgba(255, 255, 255, 0.05) !important;
}

/* Позиционирование стрелочки поверх панели */
.settings-arrow {
  z-index: 9999 !important;
  position: fixed !important;
  bottom: 1.5rem !important;
  right: 0 !important;
}

/* Дополнительные стили для черной панели */
.settings-panel {
  /* Градиентный фон для более стильного вида */
  background: linear-gradient(135deg, 
    rgba(0, 0, 0, 0.75) 0%, 
    rgba(0, 0, 0, 0.65) 50%, 
    rgba(0, 0, 0, 0.55) 100%) !important;
  
  /* Улучшенный backdrop-blur */
  backdrop-filter: blur(30px) saturate(180%) !important;
  -webkit-backdrop-filter: blur(30px) saturate(180%) !important;
  
  /* Стильная граница */
  border-left: 2px solid rgba(75, 85, 99, 0.7) !important;
  
  /* Улучшенные тени */
  box-shadow: 
    -20px 0 50px rgba(0, 0, 0, 0.9),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08),
    0 0 0 1px rgba(0, 0, 0, 0.1) !important;
}
</style>
