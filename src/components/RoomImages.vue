<template>
  <div class="room-image-container">
    <svg
      :class="['room-svg', `room-${roomId}`]"
      viewBox="0 0 400 300"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Background -->
      <defs>
        <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: #1a1a2e; stop-opacity: 1" />
          <stop offset="100%" style="stop-color: #16213e; stop-opacity: 1" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <!-- Room background -->
      <rect width="400" height="300" fill="url(#bgGradient)" />

      <!-- Room specific content -->
      <g v-if="roomId === 'fetish-room'">
        <!-- Variants -->
        <template v-if="variant === 'equipment'">
          <rect
            x="40"
            y="80"
            width="320"
            height="180"
            rx="10"
            fill="#2d3748"
            stroke="#e2e8f0"
            stroke-width="2"
          />
          <rect x="70" y="140" width="100" height="100" fill="#4a5568" rx="5" />
          <rect x="230" y="140" width="100" height="100" fill="#4a5568" rx="5" />
          <circle cx="200" cy="120" r="12" fill="#e53e3e" filter="url(#glow)" />
          <line x1="200" y1="150" x2="200" y2="210" stroke="#e2e8f0" stroke-width="3" />
        </template>
        <template v-else-if="variant === 'lighting'">
          <rect
            x="50"
            y="80"
            width="300"
            height="180"
            rx="10"
            fill="#2d3748"
            stroke="#e2e8f0"
            stroke-width="2"
          />
          <circle cx="120" cy="110" r="20" fill="#e53e3e" opacity="0.5" />
          <circle cx="280" cy="110" r="20" fill="#805ad5" opacity="0.5" />
          <circle cx="200" cy="90" r="15" fill="#d69e2e" opacity="0.5" />
        </template>
        <template v-else>
          <!-- Default -->
          <rect
            x="50"
            y="80"
            width="300"
            height="180"
            rx="10"
            fill="#2d3748"
            stroke="#e2e8f0"
            stroke-width="2"
          />
          <circle cx="200" cy="120" r="15" fill="#e53e3e" filter="url(#glow)" />
          <rect x="80" y="140" width="80" height="100" fill="#4a5568" rx="5" />
          <rect x="240" y="140" width="80" height="100" fill="#4a5568" rx="5" />
          <line x1="200" y1="160" x2="200" y2="200" stroke="#e2e8f0" stroke-width="3" />
        </template>
      </g>

      <g v-else-if="roomId === 'midnight'">
        <rect
          x="50"
          y="80"
          width="300"
          height="180"
          rx="10"
          fill="#2d3748"
          stroke="#e2e8f0"
          stroke-width="2"
        />
        <circle cx="200" cy="120" r="15" fill="#805ad5" filter="url(#glow)" />
        <rect x="80" y="140" width="80" height="100" fill="#4a5568" rx="5" />
        <rect x="240" y="140" width="80" height="100" fill="#4a5568" rx="5" />
        <line x1="200" y1="160" x2="200" y2="200" stroke="#e2e8f0" stroke-width="3" />
        <circle v-if="variant === 'dungeon'" cx="150" cy="180" r="8" fill="#e53e3e" />
        <circle v-if="variant === 'dungeon'" cx="250" cy="180" r="8" fill="#e53e3e" />
        <path
          v-if="variant === 'dungeon'"
          d="M 120 220 Q 200 200 280 220"
          stroke="#e2e8f0"
          stroke-width="2"
          fill="none"
        />
      </g>

      <g v-else-if="roomId === 'fantasy-tale'">
        <rect
          x="50"
          y="80"
          width="300"
          height="180"
          rx="10"
          fill="#2d3748"
          stroke="#e2e8f0"
          stroke-width="2"
        />
        <circle cx="200" cy="120" r="15" fill="#d69e2e" filter="url(#glow)" />
        <rect x="80" y="140" width="80" height="100" fill="#4a5568" rx="5" />
        <rect x="240" y="140" width="80" height="100" fill="#4a5568" rx="5" />
        <line x1="200" y1="160" x2="200" y2="200" stroke="#e2e8f0" stroke-width="3" />
        <rect
          v-if="variant === 'suspension'"
          x="180"
          y="160"
          width="40"
          height="40"
          fill="#805ad5"
          rx="5"
        />
        <circle v-if="variant === 'suspension'" cx="200" cy="180" r="3" fill="#e2e8f0" />
      </g>

      <g v-else-if="roomId === 'last-wish'">
        <rect
          x="50"
          y="80"
          width="300"
          height="180"
          rx="10"
          fill="#2d3748"
          stroke="#e2e8f0"
          stroke-width="2"
        />
        <circle cx="200" cy="120" r="15" fill="#38b2ac" filter="url(#glow)" />
        <rect x="80" y="140" width="80" height="100" fill="#4a5568" rx="5" />
        <rect x="240" y="140" width="80" height="100" fill="#4a5568" rx="5" />
        <line x1="200" y1="160" x2="200" y2="200" stroke="#e2e8f0" stroke-width="3" />
      </g>

      <!-- Ambient lighting effects -->
      <circle cx="100" cy="60" r="20" fill="#e53e3e" opacity="0.3" />
      <circle cx="300" cy="60" r="20" fill="#805ad5" opacity="0.3" />
      <circle cx="200" cy="40" r="15" fill="#d69e2e" opacity="0.3" />
    </svg>
  </div>
</template>

<script>
export default {
  name: 'RoomImages',
  props: {
    roomId: {
      type: String,
      required: true,
    },
    variant: {
      type: String,
      required: false,
      default: 'main',
    },
  },
}
</script>

<style scoped>
.room-image-container {
  width: 100%;
  height: 300px;
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.room-svg {
  width: 100%;
  height: 100%;
  transition: all 0.3s ease;
}

.room-svg:hover {
  transform: scale(1.02);
  filter: brightness(1.1);
}

/* Room-specific hover effects */
.room-fetish-room:hover {
  filter: brightness(1.1) drop-shadow(0 0 10px #e53e3e);
}

.room-midnight:hover {
  filter: brightness(1.1) drop-shadow(0 0 10px #805ad5);
}

.room-fantasy-tale:hover {
  filter: brightness(1.1) drop-shadow(0 0 10px #d69e2e);
}

.room-last-wish:hover {
  filter: brightness(1.1) drop-shadow(0 0 10px #38b2ac);
}

.room-luxury-desire:hover {
  filter: brightness(1.1) drop-shadow(0 0 10px #f56565);
}
</style>
