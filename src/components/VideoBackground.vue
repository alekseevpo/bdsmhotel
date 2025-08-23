<template>
  <div class="video-background fixed inset-0 z-0 overflow-hidden">
    <!-- Video Element -->
    <video
      ref="videoElement"
      class="absolute inset-0 w-full h-full object-cover"
      :src="videoSrc"
      autoplay
      muted
      loop
      playsinline
      preload="metadata"
      @loadeddata="onVideoLoaded"
      @error="onVideoError"
    ></video>
    
    <!-- Fallback Image (показывается если видео не загрузилось) -->
    <div 
      v-if="!videoLoaded && !videoError"
      class="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
      :style="{ backgroundImage: `url(${fallbackImage})` }"
    ></div>
    
    <!-- Error Fallback -->
    <div 
      v-if="videoError"
      class="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
      :style="{ backgroundImage: `url(${fallbackImage})` }"
    >
      <div class="absolute inset-0 bg-black/50 flex items-center justify-center">
        <div class="text-white text-center">
          <div class="text-2xl mb-2">🎬</div>
          <div class="text-sm opacity-80">Background video unavailable</div>
        </div>
      </div>
    </div>
    
    <!-- Overlay для лучшей читаемости текста -->
    <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
    
    <!-- Дополнительный overlay для контента -->
    <div class="absolute inset-0 bg-black/20"></div>
    
    <!-- Loading Indicator -->
    <div 
      v-if="!videoLoaded && !videoError"
      class="absolute inset-0 flex items-center justify-center"
    >
      <div class="text-white/60 text-center">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-bdsm-gold mx-auto mb-2"></div>
        <div class="text-sm">Loading atmosphere...</div>
      </div>
    </div>
    

  </div>
</template>

<script>
export default {
  name: 'VideoBackground',
  data() {
    return {
      videoSrc: '/video/bdsm-hotel-background.mp4',
      fallbackImage: '/images/leyre-background.jpg',
      videoLoaded: false,
      videoError: false,
      isVideoEnabled: true, // Можно отключить через админку
      videoOpacity: 0.8, // Прозрачность видео
      showControls: false // Показать/скрыть элементы управления
    }
  },
  computed: {
    shouldShowVideo() {
      return this.isVideoEnabled && !this.videoError
    },
    
    overlayOpacity() {
      // Динамическая прозрачность overlay в зависимости от состояния
      if (!this.isVideoEnabled) return 0.8
      if (this.videoError) return 0.6
      return 0.7
    }
  },
  mounted() {
    this.loadVideoSettings()
    this.initializeVideo()
  },
  methods: {
    initializeVideo() {
      const video = this.$refs.videoElement
      if (video) {
        // Попытка загрузить видео
        video.load()
        
        // Обработка событий
        video.addEventListener('canplay', this.onVideoLoaded)
        video.addEventListener('error', this.onVideoError)
        
        // Автозапуск видео
        this.playVideo()
      }
    },
    
    onVideoLoaded() {
      this.videoLoaded = true
      console.log('🎬 Background video loaded successfully!')
    },
    
    onVideoError(error) {
      this.videoError = true
      console.error('Video loading error:', error)
    },
    
    async playVideo() {
      const video = this.$refs.videoElement
      if (video) {
        try {
          await video.play()
        } catch (error) {
          console.log('Autoplay blocked:', error)
          // Показываем fallback изображение
          this.videoError = true
        }
      }
    },
    
    toggleVideo(enabled = null) {
      if (enabled !== null) {
        this.isVideoEnabled = enabled
      } else {
        this.isVideoEnabled = !this.isVideoEnabled
      }
      
      if (this.isVideoEnabled) {
        // Включаем видео
        this.videoError = false
        this.$nextTick(() => {
          this.playVideo()
        })
      } else {
        // Отключаем видео
        const video = this.$refs.videoElement
        if (video) {
          video.pause()
        }
      }
      
      // Сохраняем настройку в localStorage
      localStorage.setItem('bdsm-hotel-video-enabled', this.isVideoEnabled)
      
      console.log(`🎬 Video ${this.isVideoEnabled ? 'enabled' : 'disabled'}`)
    },
    
    loadVideoSettings() {
      // Загружаем настройки видео из localStorage
      const savedSetting = localStorage.getItem('bdsm-hotel-video-enabled')
      if (savedSetting !== null) {
        this.isVideoEnabled = savedSetting === 'true'
      }
      
      // Показываем кнопку управления для админов (можно настроить)
      this.showControls = true
    }
  }
}
</script>

<style scoped>
.video-background {
  pointer-events: none; /* Видео не блокирует клики */
}

/* Оптимизация для мобильных устройств */
@media (max-width: 768px) {
  .video-background video {
    object-position: center center;
  }
}

/* Оптимизация для планшетов */
@media (min-width: 769px) and (max-width: 1024px) {
  .video-background video {
    object-position: center center;
  }
}

/* Плавная анимация появления */
.video-background video {
  opacity: 0;
  animation: fadeIn 1s ease-in-out forwards;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Улучшенный overlay для лучшей читаемости */
.video-background::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(0, 0, 0, 0.15) 0%,
    rgba(0, 0, 0, 0.1) 50%,
    rgba(0, 0, 0, 0.2) 100%
  );
  pointer-events: none;
}

/* Дополнительный overlay для контента */
.video-background::before {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.05);
  pointer-events: none;
}
</style> 