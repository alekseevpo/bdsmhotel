<template>
  <div class="settings-container">
    <!-- Gift Button (Top Right) -->
    <div class="gift-button-container fixed top-16 right-6 z-[9999]">
      <transition
        enter-active-class="transition-all duration-700 ease-out"
        enter-from-class="opacity-0 transform translate-x-full scale-75"
        enter-to-class="opacity-100 transform translate-x-0 scale-100"
        leave-active-class="transition-all duration-500 ease-in"
        leave-from-class="opacity-100 transform translate-x-0 scale-100"
        leave-to-class="opacity-0 transform translate-x-full scale-75"
      >
        <div v-if="showGift" class="gift-button-wrapper">
          <router-link 
            to="/unique-offer"
            class="gift-button group"
            title="🎁 Special Offer Just For You!"
          >
            <div class="gift-icon">🎁</div>
            <div class="gift-text">Gift Here!</div>
            <div class="gift-sparkle">✨</div>
          </router-link>
        </div>
      </transition>
    </div>

    <!-- Settings Button (Bottom Right) -->
    <div class="settings-button-container fixed bottom-6 right-0 z-[9999]">
      <button 
        @click="toggleSettings"
        class="settings-button group"
        :class="{ 'active': isOpen }"
        title="Settings"
      >
        <div class="button-content">
          <span class="button-text">Settings</span>
          <div class="button-icon">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
          </div>
        </div>
      </button>
    </div>

    <!-- Settings Panel (Slides in from right) -->
    <transition name="settings-slide" appear>
      <div 
        v-if="isOpen"
        key="settings-panel"
        @click.self="toggleSettings"
        class="settings-panel fixed inset-y-0 right-0 z-[9998] w-80 bg-bdsm-dark/95 backdrop-blur-xl border-l border-bdsm-gold/30 shadow-2xl"
      >
        <!-- Panel Header -->
        <div class="flex items-center justify-between p-4 border-b border-bdsm-gold/20">
          <h3 class="text-white font-bold text-lg flex items-center">
            <svg class="w-5 h-5 mr-2 text-bdsm-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
            </svg>
            Settings
          </h3>
          <button 
            @click="toggleSettings"
            class="text-white/60 hover:text-white transition-colors duration-300 p-2 hover:bg-white/10 rounded-lg"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        <!-- Panel Content -->
        <div class="p-4 space-y-6 overflow-y-auto h-full">
          <!-- Audio Player Section -->
          <div class="audio-section">
            <h4 class="text-bdsm-gold font-semibold mb-3 flex items-center text-sm">
              🎵 Audio Player
            </h4>
            
            <!-- Play/Pause Controls -->
            <div class="flex items-center justify-center space-x-2 mb-3">
              <button 
                @click="previousTrack"
                class="text-white hover:text-bdsm-gold transition-colors duration-300 p-1"
                title="Previous Track"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 18h2V6H6v12zm3.5-6l8.5-6v12z"/>
                </svg>
              </button>
              
              <button 
                @click="togglePlay"
                class="w-8 h-8 bg-bdsm-gold hover:bg-bdsm-gold/80 text-bdsm-dark rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                :title="isPlaying ? 'Pause' : 'Play'"
              >
                <svg v-if="!isPlaying" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
                </svg>
              </button>
              
              <button 
                @click="nextTrack"
                class="text-white hover:text-bdsm-gold transition-colors duration-300 p-1"
                title="Next Track"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 6h-2v12h2V6zm-3.5 6l-8.5 6V6l8.5 6z"/>
                </svg>
              </button>
            </div>
            
            <!-- Track Info -->
            <div class="text-white/80 text-xs mb-3 text-center">
              <div class="font-medium truncate">{{ currentTrack?.title || 'No Track' }}</div>
              <div class="text-xs opacity-70">{{ currentTrack?.track || 'Select a track' }}</div>
            </div>
            
            <!-- Volume Control -->
            <div class="flex items-center justify-center space-x-2">
              <button 
                @click="toggleMute"
                class="text-white/80 hover:text-white transition-colors duration-300"
                :title="isMuted ? 'Unmute' : 'Mute'"
              >
                <svg v-if="!isMuted" class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
                <svg v-else class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.87-7-8.77v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
              </button>
              
              <input 
                v-model="volume" 
                @input="updateVolume"
                type="range" 
                min="0" 
                max="100" 
                class="flex-1 h-1.5 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
                :title="`Volume: ${volume}%`"
              >
              
              <span class="text-white/60 text-xs w-6 text-right">{{ volume }}%</span>
            </div>
          </div>
          
          <!-- Language Selection -->
          <div class="language-section">
            <h4 class="text-bdsm-gold font-semibold mb-2 flex items-center text-sm">
              🌍 Language
            </h4>
            
            <div class="grid grid-cols-2 gap-1.5">
              <button 
                @click="setLanguage('en')"
                class="p-1.5 text-xs rounded-lg transition-all duration-300"
                :class="currentLanguage === 'en' ? 'bg-bdsm-gold text-bdsm-dark' : 'bg-white/10 text-white/80 hover:bg-white/20'"
              >
                🇺🇸 English
              </button>
              
              <button 
                @click="setLanguage('ru')"
                class="p-1.5 text-xs rounded-lg transition-all duration-300"
                :class="currentLanguage === 'ru' ? 'bg-bdsm-gold text-bdsm-dark' : 'bg-white/10 text-white/80 hover:bg-white/20'"
              >
                🇷🇺 Русский
              </button>
              
              <button 
                @click="setLanguage('fr')"
                class="p-1.5 text-xs rounded-lg transition-all duration-300"
                :class="currentLanguage === 'fr' ? 'bg-bdsm-gold text-bdsm-dark' : 'bg-white/10 text-white/80 hover:bg-white/20'"
              >
                🇫🇷 Français
              </button>
            </div>
          </div>
          
          <!-- Support Chat -->
          <div class="support-section">
            <h4 class="text-bdsm-gold font-semibold mb-2 flex items-center text-sm">
              💬 Support Chat
            </h4>
            
            <button 
              @click="openSupportChat"
              class="w-full p-2 bg-gradient-to-r from-bdsm-gold to-bdsm-gold/80 hover:from-bdsm-gold/90 hover:to-bdsm-gold text-bdsm-dark rounded-lg font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2 text-sm"
            >
              <span>💬</span>
              <span>Start Chat</span>
            </button>
          </div>
          
          <!-- Additional Settings -->
          <div class="additional-settings border-t border-white/20 pt-3">
            <h4 class="text-bdsm-gold font-semibold mb-2 flex items-center text-sm">
              🔧 More Settings
            </h4>
            
            <div class="space-y-1.5">
              <button 
                @click="toggleVideoBackground"
                class="w-full p-1.5 text-left text-white/80 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 flex items-center justify-between text-xs"
              >
                <span>🎬 Video Background</span>
                <span class="text-bdsm-gold">{{ isVideoEnabled ? 'ON' : 'OFF' }}</span>
              </button>
              
              <button 
                @click="toggleNotifications"
                class="w-full p-1.5 text-left text-white/80 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 flex items-center justify-between text-xs"
              >
                <span>🔔 Notifications</span>
                <span class="text-bdsm-gold">{{ notificationsEnabled ? 'ON' : 'OFF' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- Hidden Audio Element -->
    <audio 
      ref="audioElement"
      :src="audioSrc"
      @ended="onAudioEnded"
      @timeupdate="onTimeUpdate"
      @loadedmetadata="onLoadedMetadata"
      preload="metadata"
    ></audio>
  </div>
</template>

<script>
export default {
  name: 'SettingsGear',
  data() {
    return {
      isOpen: false,
      showGift: true,
      isPlaying: false,
      isMuted: false,
      volume: 50,
      currentTime: 0,
      duration: 0,
      currentTrackIndex: 0,
      isShuffled: false,
      isLooped: false,
      currentLanguage: 'en',
      notificationsEnabled: true,
      isVideoEnabled: true,
      playlist: [
        {
          title: 'Merlin Menson',
          track: 'Luxury Dreams',
          genre: 'Ambient',
          duration: '4:32',
          src: '/audio/merlin-menson-background.mp3'
        },
        {
          title: 'BDSM Hotel',
          track: 'Midnight Seduction',
          genre: 'Lounge',
          duration: '3:45',
          src: '/audio/bdsm-hotel-midnight.mp3'
        },
        {
          title: 'Velvet Room',
          track: 'Sensual Atmosphere',
          genre: 'Chillout',
          duration: '5:18',
          src: '/audio/velvet-room-sensual.mp3'
        },
        {
          title: 'Golden Hour',
          track: 'Elegant Desires',
          genre: 'Smooth Jazz',
          duration: '4:12',
          src: '/audio/golden-hour-elegant.mp3'
        }
      ]
    }
  },
  computed: {
    currentTrack() {
      return this.playlist[this.currentTrackIndex] || null
    },
    audioSrc() {
      return this.currentTrack?.src || ''
    }
  },
  mounted() {
    this.loadSettings()
    this.loadAudioSettings()
    this.startGiftAnimation()
  },
  methods: {
    toggleSettings() {
      console.log('Toggle settings clicked, current state:', this.isOpen)
      this.isOpen = !this.isOpen
      console.log('New state:', this.isOpen)
      console.log('Settings panel should be:', this.isOpen ? 'visible' : 'hidden')
      
      if (this.isOpen) {
        document.body.style.overflow = 'hidden'
        console.log('Body overflow hidden')
      } else {
        document.body.style.overflow = ''
        console.log('Body overflow restored')
      }
    },
    
    startGiftAnimation() {
      // Show gift after 3 seconds
      setTimeout(() => {
        this.showGift = true
      }, 3000)
    },
    
    // ... existing audio methods remain the same
    togglePlay() {
      if (this.isPlaying) {
        this.$refs.audioElement.pause()
      } else {
        this.$refs.audioElement.play()
      }
      this.isPlaying = !this.isPlaying
    },
    
    previousTrack() {
      this.currentTrackIndex = this.currentTrackIndex > 0 
        ? this.currentTrackIndex - 1 
        : this.playlist.length - 1
      this.loadTrack()
    },
    
    nextTrack() {
      this.currentTrackIndex = this.currentTrackIndex < this.playlist.length - 1 
        ? this.currentTrackIndex + 1 
        : 0
      this.loadTrack()
    },
    
    loadTrack() {
      if (this.$refs.audioElement) {
        this.$refs.audioElement.load()
        if (this.isPlaying) {
          this.$refs.audioElement.play()
        }
      }
    },
    
    toggleMute() {
      if (this.$refs.audioElement) {
        this.$refs.audioElement.muted = !this.isMuted
        this.isMuted = !this.isMuted
      }
    },
    
    updateVolume() {
      if (this.$refs.audioElement) {
        this.$refs.audioElement.volume = this.volume / 100
      }
    },
    
    onAudioEnded() {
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
      }
    },
    
    setLanguage(lang) {
      this.currentLanguage = lang
      this.saveSettings()
      // Emit event for parent component
      this.$emit('language-changed', lang)
    },
    
    toggleVideoBackground() {
      this.isVideoEnabled = !this.isVideoEnabled
      this.saveSettings()
      this.$emit('toggle-video', this.isVideoEnabled)
    },
    
    toggleNotifications() {
      this.notificationsEnabled = !this.notificationsEnabled
      this.saveSettings()
    },
    
    openSupportChat() {
      // Implement support chat functionality
      console.log('Opening support chat...')
    },
    
    loadSettings() {
      try {
        const settings = JSON.parse(localStorage.getItem('userSettings') || '{}')
        this.currentLanguage = settings.language || 'en'
        this.notificationsEnabled = settings.notificationsEnabled !== undefined ? settings.notificationsEnabled : true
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
          isVideoEnabled: this.isVideoEnabled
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
          isLooped: this.isLooped
        }
        localStorage.setItem('audioSettings', JSON.stringify(audioSettings))
      } catch (error) {
        console.error('Error saving audio settings:', error)
      }
    }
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
    }
  }
}
</script>

<style scoped>
.settings-container {
  position: relative;
}

/* Gift Button Styles */
.gift-button-container {
  animation: float 3s ease-in-out infinite;
}

.gift-button {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 14px;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  border-radius: 18px;
  box-shadow: 0 6px 24px rgba(251, 191, 36, 0.3);
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.gift-button:hover {
  transform: translateY(-2px) scale(1.03);
  box-shadow: 0 8px 28px rgba(251, 191, 36, 0.4);
}

.gift-icon {
  font-size: 20px;
  margin-bottom: 3px;
  animation: bounce 2s ease-in-out infinite;
}

.gift-text {
  color: #1f2937;
  font-weight: 700;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.gift-sparkle {
  position: absolute;
  top: -4px;
  right: -4px;
  font-size: 14px;
  animation: sparkle 1.5s ease-in-out infinite;
}

/* Settings Button Styles */
.settings-button-container {
  transform: translateX(0);
  right: 0;
}

.settings-button {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(20px);
  border: none;
  border-radius: 20px 0 0 20px;
  color: white;
  transition: all 0.3s ease;
  box-shadow: none;
  margin-right: 0;
  position: relative;
  right: 0;
}

.settings-button:hover {
  background: rgba(0, 0, 0, 0.6);
  transform: translateX(-4px);
  box-shadow: none;
}

.settings-button.active {
  background: rgba(251, 191, 36, 0.8);
  color: #1f2937;
  transform: translateX(-4px);
}

.button-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.button-text {
  font-size: 9px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  white-space: nowrap;
}

.button-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.button-icon svg {
  width: 12px;
  height: 12px;
}

/* Settings Panel Styles */
.settings-panel {
  /* Remove default transform to prevent conflicts */
}

/* Vue transition classes */
.settings-slide-enter-active {
  transition: all 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

.settings-slide-leave-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.settings-slide-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.settings-slide-enter-to {
  transform: translateX(0);
  opacity: 1;
}

.settings-slide-leave-from {
  transform: translateX(0);
  opacity: 1;
}

.settings-slide-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
  40% { transform: translateY(-10px); }
  60% { transform: translateY(-5px); }
}

@keyframes sparkle {
  0%, 100% { opacity: 1; transform: scale(1) rotate(0deg); }
  50% { opacity: 0.7; transform: scale(1.2) rotate(180deg); }
}

/* Responsive Design */
@media (max-width: 768px) {
  .settings-panel {
    width: 100vw;
  }
  
  .gift-button-container {
    top: 5rem;
    right: 1rem;
  }
  
  .settings-button-container {
    bottom: 1rem;
    right: 0;
  }
}

/* Ensure settings button is flush with right edge */
.settings-button-container {
  right: 0 !important;
}

.settings-button {
  right: 0 !important;
}
</style> 