<template>
  <div v-if="!isPlayerHidden" class="audio-player fixed bottom-6 right-6 z-[9999] bg-bdsm-dark/95 backdrop-blur-md border border-bdsm-gold/30 rounded-full p-3 shadow-2xl" style="min-width: 280px;">
    <!-- Hide Button (Mobile Only) -->
    <button 
      @click="togglePlayer"
      class="md:hidden absolute -top-2 -left-2 bg-bdsm-gold hover:bg-bdsm-gold/80 text-bdsm-dark w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 hover:scale-110 shadow-lg"
      :title="isPlayerHidden ? 'Show Player' : 'Hide Player'"
    >
      {{ isPlayerHidden ? '👁️' : '👁️‍🗨️' }}
    </button>
    <!-- Audio Controls -->
    <div class="flex items-center space-x-3">
        <!-- Play/Pause Button -->
        <button 
          @click="togglePlay"
          class="w-10 h-10 bg-bdsm-gold hover:bg-bdsm-gold/80 text-bdsm-dark rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 relative"
          :title="isPlaying ? 'Pause' : 'Play'"
          :class="{ 'animate-pulse': showVisualHint }"
        >
          <svg v-if="!isPlaying" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
          <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
          </svg>
        </button>

        <!-- Track Info -->
        <div class="text-white text-sm max-w-40">
          <div class="font-medium truncate text-bdsm-gold">{{ currentTrack?.title }}</div>
          <div class="text-xs truncate text-white/80">{{ currentTrack?.track }}</div>
          <div class="text-xs truncate text-white/60">
            <span v-if="!isPlaying && !showVisualHint">Click to Play</span>
            <span v-else-if="showVisualHint" class="text-bdsm-gold">Click to Start Music</span>
            <span v-else class="text-green-400">▶ Playing...</span>
          </div>
        </div>

        <!-- Track Controls -->
        <div class="flex items-center space-x-1">
          <button 
            @click="previousTrack"
            class="text-white hover:text-bdsm-gold transition-colors duration-300 p-1"
            title="Previous Track"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
            </svg>
          </button>
          
          <button 
            @click="nextTrack"
            class="text-white hover:text-bdsm-gold transition-colors duration-300 p-1"
            title="Next Track"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 18h2V6H6v12zm3.5-6l8.5-6v12z"/>
            </svg>
          </button>
        </div>

        <!-- Volume Control -->
        <div class="flex items-center space-x-2">
          <button 
            @click="toggleMute"
            class="text-white hover:text-bdsm-gold transition-colors duration-300"
            :title="isMuted ? 'Unmute' : 'Mute'"
          >
            <svg v-if="!isMuted" class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
            <svg v-else class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
            </svg>
          </button>
          
          <input 
            v-model="volume" 
            @input="updateVolume"
            type="range" 
            min="0" 
            max="100" 
            class="w-16 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
            :title="`Volume: ${volume}%`"
          >
          
          <!-- Shuffle & Loop -->
          <button 
            @click="toggleShuffle"
            class="text-white hover:text-bdsm-gold transition-colors duration-300 p-1"
            :class="{ 'text-bdsm-gold': isShuffled }"
            title="Shuffle"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.04 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"/>
            </svg>
          </button>
          
          <button 
            @click="toggleLoop"
            class="text-white hover:text-bdsm-gold transition-colors duration-300 p-1"
            :class="{ 'text-bdsm-gold': isLooped }"
            title="Loop"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z"/>
            </svg>
          </button>
        </div>
      </div>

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
  
  <!-- Show Player Button (when hidden) -->
  <button 
    v-if="isPlayerHidden"
    @click="togglePlayer"
    class="fixed bottom-6 right-6 z-[9999] bg-bdsm-gold hover:bg-bdsm-gold/80 text-bdsm-dark w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition-all duration-300 hover:scale-110 shadow-2xl"
    title="Show Audio Player"
  >
    🎵
  </button>
</template>

<script>
export default {
  name: 'AudioPlayer',
  data() {
    return {
      isPlaying: false,
      isMuted: false,
      volume: 50,
      currentTime: 0,
      duration: 0,
      showVisualHint: false,
      currentTrackIndex: 0,
      isShuffled: false,
      isLooped: false,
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
      ],
      isPlayerHidden: false
    }
  },
  computed: {
    currentTrack() {
      return this.playlist[this.currentTrackIndex]
    },
    audioSrc() {
      return this.currentTrack?.src || '/audio/merlin-menson-background.mp3'
    }
  },
  mounted() {
    console.log('🎵 AudioPlayer mounted!')
    
    // Set initial volume
    this.updateVolume()
    
    // Try to load audio file
    this.loadAudio()
    
    // Auto-play music after a short delay
    this.autoPlayMusic()
  },
  methods: {
    togglePlay() {
      if (this.isPlaying) {
        this.pause()
      } else {
        this.play()
      }
    },
    
    play() {
      const audio = this.$refs.audioElement
      if (audio) {
        // Set volume before playing
        audio.volume = this.volume / 100
        
        audio.play().then(() => {
          this.isPlaying = true
          console.log('Music started playing automatically! 🎵')
        }).catch(error => {
          console.log('Audio play failed:', error)
          
          // Handle autoplay policy restrictions
          if (error.name === 'NotAllowedError') {
            console.log('Autoplay blocked by browser policy. User must interact first.')
            // Show a subtle hint to the user
            this.showAutoplayHint()
          } else {
            // Other errors
            this.showAudioMessage()
          }
        })
      }
    },
    
    pause() {
      const audio = this.$refs.audioElement
      if (audio) {
        audio.pause()
        this.isPlaying = false
      }
    },
    
    toggleMute() {
      const audio = this.$refs.audioElement
      if (audio) {
        audio.muted = !audio.muted
        this.isMuted = audio.muted
      }
    },
    
    updateVolume() {
      const audio = this.$refs.audioElement
      if (audio) {
        audio.volume = this.volume / 100
      }
    },
    
    onAudioEnded() {
      this.isPlaying = false
      
      if (this.isLooped) {
        // Loop current track
        this.play()
      } else {
        // Play next track
        this.nextTrack()
      }
    },
    
    onTimeUpdate() {
      const audio = this.$refs.audioElement
      if (audio) {
        this.currentTime = audio.currentTime
      }
    },
    
    onLoadedMetadata() {
      const audio = this.$refs.audioElement
      if (audio) {
        this.duration = audio.duration
      }
    },
    
    loadAudio() {
      // Check if audio file exists
      const audio = this.$refs.audioElement
      if (audio) {
        audio.load()
        
        // Add event listeners for better audio handling
        audio.addEventListener('canplay', () => {
          console.log('Audio file loaded successfully! 🎵')
        })
        
        audio.addEventListener('error', (e) => {
          console.error('Error loading audio:', e)
          this.showAudioMessage()
        })
      }
    },
    
    showAudioMessage() {
      // Show a toast or notification that audio couldn't play
      console.log('Audio file not found or cannot be played')
      // You can add a toast notification here
      alert('Audio file not found. Please add merlin-menson-background.mp3 to public/audio/ folder.')
    },
    
    autoPlayMusic() {
      // Wait a bit for the page to fully load
      setTimeout(() => {
        // Try to play music automatically
        this.play()
      }, 2000) // 2 second delay
    },
    
    showAutoplayHint() {
      // Show a subtle hint that user needs to click play
      console.log('💡 Tip: Click the play button to start music (browser autoplay policy)')
      
      // Optionally show a visual hint on the player
      this.showVisualHint = true
      setTimeout(() => {
        this.showVisualHint = false
      }, 3000)
    },
    
    nextTrack() {
      this.currentTrackIndex = (this.currentTrackIndex + 1) % this.playlist.length
      this.loadNewTrack()
    },
    
    previousTrack() {
      this.currentTrackIndex = this.currentTrackIndex === 0 
        ? this.playlist.length - 1 
        : this.currentTrackIndex - 1
      this.loadNewTrack()
    },
    
    loadNewTrack() {
      const wasPlaying = this.isPlaying
      this.isPlaying = false
      
      // Load new audio source
      this.$nextTick(() => {
        if (wasPlaying) {
          this.play()
        }
      })
    },
    
    toggleShuffle() {
      this.isShuffled = !this.isShuffled
      if (this.isShuffled) {
        // Shuffle playlist
        this.shufflePlaylist()
      }
    },
    
    toggleLoop() {
      this.isLooped = !this.isLooped
    },
    
    shufflePlaylist() {
      const shuffled = [...this.playlist]
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }
      this.playlist = shuffled
      this.currentTrackIndex = 0
    },
    
    togglePlayer() {
      this.isPlayerHidden = !this.isPlayerHidden
      console.log(`🎵 Player ${this.isPlayerHidden ? 'hidden' : 'shown'}`)
    }
  }
}
</script>

<style scoped>
.audio-player {
  transition: all 0.3s ease;
}

.audio-player:hover {
  transform: translateY(-2px);
}

/* Custom slider styling */
.slider::-webkit-slider-thumb {
  appearance: none;
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: #f59e0b;
  cursor: pointer;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

.slider::-moz-range-thumb {
  height: 16px;
  width: 16px;
  border-radius: 50%;
  background: #f59e0b;
  cursor: pointer;
  border: none;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

/* Animation for play button */
.audio-player button:active {
  transform: scale(0.95);
}

/* Pulse animation for visual hint */
@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
</style> 