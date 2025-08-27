<template>
  <nav class="breadcrumb-nav" aria-label="Breadcrumb">
    <ol class="flex items-center space-x-2 text-sm">
      <li v-for="(item, index) in breadcrumbs" :key="index" class="flex items-center">
        <router-link
          v-if="item.path && index < breadcrumbs.length - 1"
          :to="item.path"
          class="text-gray-400 hover:text-bdsm-gold transition-colors duration-200"
        >
          {{ item.name }}
        </router-link>
        <span v-else class="text-bdsm-gold font-medium">{{ item.name }}</span>

        <svg
          v-if="index < breadcrumbs.length - 1"
          class="w-4 h-4 mx-2 text-gray-600"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fill-rule="evenodd"
            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
            clip-rule="evenodd"
          />
        </svg>
      </li>
    </ol>
  </nav>
</template>

<script>
export default {
  name: 'Breadcrumb',
  props: {
    items: {
      type: Array,
      required: true,
      default: () => [],
    },
  },
  computed: {
    breadcrumbs() {
      // Always start with Home
      const base = [{ name: 'Home', path: '/' }]
      return [...base, ...this.items]
    },
  },
}
</script>

<style scoped>
.breadcrumb-nav {
  @apply py-4 px-6 bg-bdsm-dark/50 backdrop-blur-sm border-b border-bdsm-gold/20 rounded-lg;
}

.breadcrumb-nav ol {
  @apply list-none m-0 p-0;
}

.breadcrumb-nav li {
  @apply list-none;
}
</style>
