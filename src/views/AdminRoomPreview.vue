<template>
  <div class="min-h-screen bg-bdsm-dark pt-20">
    <div class="max-w-7xl mx-auto px-4 py-8">
      <div class="flex items-center justify-between mb-6">
        <h1 class="text-3xl font-elegant font-bold text-bdsm-gold">Room Preview — Admin</h1>
        <div class="flex items-center gap-3">
          <router-link to="/admin/dashboard" class="btn-secondary">← Back to Dashboard</router-link>
          <router-link :to="`/room/${room?.id}`" class="btn-primary">View Public Page</router-link>
        </div>
      </div>

      <div v-if="!room" class="text-gray-400">Room not found.</div>
      <div v-else class="grid lg:grid-cols-2 gap-10 items-start">
        <!-- Gallery -->
        <div>
          <div class="rounded-xl overflow-hidden border border-bdsm-gold/30 mb-4">
            <img :src="activeImage" :alt="`${room.name} photo`" class="w-full h-96 object-cover" />
          </div>
          <div class="grid grid-cols-4 gap-2">
            <img
              v-for="(img, i) in galleryImages"
              :key="i"
              :src="img"
              :alt="`${room.name} ${i + 1}`"
              class="h-16 w-full object-cover rounded cursor-pointer border border-transparent hover:border-bdsm-gold/50"
              loading="lazy"
              @click="current = i"
            />
          </div>
        </div>

        <!-- Details -->
        <div>
          <h2 class="text-4xl font-elegant font-bold text-bdsm-gold mb-2">{{ room.name }}</h2>
          <div class="flex items-center gap-3 mb-4">
            <span :class="`badge badge-${room.level}`">{{ room.level }}</span>
            <span class="text-gray-400">•</span>
            <span class="text-white">€{{ room.pricePerNight }} / night</span>
            <span class="text-gray-400">•</span>
            <span class="text-white">€{{ room.pricePerHour }} / hour</span>
          </div>

          <p class="text-gray-300 leading-relaxed mb-6">
            {{ bdsmDescription }}
          </p>

          <div class="space-y-4 mb-6">
            <div class="text-white">
              <span class="text-gray-400">Size:</span> {{ room.size }} m²
            </div>
            <div class="text-white">
              <span class="text-gray-400">Max guests:</span> {{ room.maxGuests }}
            </div>
            <div class="text-white"><span class="text-gray-400">Floor:</span> {{ room.floor }}</div>
            <div class="text-white">
              <span class="text-gray-400">Room number:</span> {{ room.roomNumber }}
            </div>
          </div>

          <div class="mb-6">
            <h3 class="text-xl font-semibold text-white mb-2">Core Equipment</h3>
            <ul class="list-disc pl-6 text-gray-300 space-y-1">
              <li v-for="f in coreEquipment" :key="f">{{ f }}</li>
            </ul>
          </div>

          <div class="p-4 bg-bdsm-gold/10 rounded-lg border border-bdsm-gold/30">
            <div class="text-sm text-gray-300">
              Хотите сделать идеальный и экстравагантрый подарок? Подарите сертификат сейчас!
              <span class="text-bdsm-gold font-semibold"
                >Покупая сертификат вы получите памятную NFT.</span
              >
            </div>
            <router-link to="/certificates" class="btn-primary mt-3 inline-block"
              >К сертификатам</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getRoomById, rooms as baseRooms } from '../data/rooms.js'
import { loadAddedRooms, loadDeletedRooms, loadRoomOverrides } from '../utils/storage.js'

export default {
  name: 'AdminRoomPreview',
  data() {
    return {
      room: null,
      current: 0,
    }
  },
  computed: {
    galleryImages() {
      if (!this.room) return []
      return this.room.galleryImages && this.room.galleryImages.length > 0
        ? this.room.galleryImages
        : [this.room.image]
    },
    activeImage() {
      return this.galleryImages[this.current]
    },
    coreEquipment() {
      // heuristic list for display
      const defaults = [
        'Крест святого Андрея',
        'Флоггеры и кропы',
        'Наручники и манжеты',
        'Пэделы и порки-банч',
        'Спредер-бар',
        'Рестрейнт-система',
      ]
      // try to infer from features/amenities
      return defaults
    },
    bdsmDescription() {
      if (!this.room) return ''
      // Curated BDSM-themed description using safe terminology
      const base = `Эта локация создана для изысканной дисциплины и чувственной игры властью. Пространство сочетает комфорт и функциональность: устойчивые точки фиксации, зона для флоггинга и порок, регулируемый свет и саундскейпы для правильного сеттинга. Безопасность прежде всего: быстрые релизы на манжетах, дезинфекция оборудования и продуманный афтеркер с мягким светом и теплым душем.`
      return base
    },
  },
  mounted() {
    const id = String(this.$route.params.id || '').toLowerCase()
    const deleted = new Set(loadDeletedRooms() || [])
    const overrides = loadRoomOverrides() || {}
    const inAdded = (loadAddedRooms() || []).find(r => String(r.id || '').toLowerCase() === id)
    const inBaseRaw =
      getRoomById(id) || baseRooms.find(r => String(r.id || '').toLowerCase() === id)
    const inBase =
      inBaseRaw && !deleted.has(inBaseRaw.id)
        ? {
            ...inBaseRaw,
            pricePerNight: overrides[inBaseRaw.id]?.pricePerNight ?? inBaseRaw.pricePerNight,
            pricePerHour: overrides[inBaseRaw.id]?.pricePerHour ?? inBaseRaw.pricePerHour,
            image: overrides[inBaseRaw.id]?.image ?? inBaseRaw.image,
            shortDescription:
              overrides[inBaseRaw.id]?.shortDescription ?? inBaseRaw.shortDescription,
            features: overrides[inBaseRaw.id]?.features ?? inBaseRaw.features,
            discount: overrides[inBaseRaw.id]?.discount ?? inBaseRaw.discount,
            isSpecialOffer: overrides[inBaseRaw.id]?.isSpecialOffer ?? inBaseRaw.isSpecialOffer,
            level: overrides[inBaseRaw.id]?.level ?? inBaseRaw.level,
            category: overrides[inBaseRaw.id]?.category ?? inBaseRaw.category,
          }
        : null
    this.room = inAdded || inBase
  },
}
</script>

<style scoped>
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
.badge-luxury {
  @apply bg-orange-500 text-white;
}
.badge-ultimate {
  @apply bg-red-500 text-white;
}
</style>
