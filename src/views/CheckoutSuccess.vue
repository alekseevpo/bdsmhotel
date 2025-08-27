<template>
  <div class="min-h-screen bg-bdsm-dark pt-20">
    <div class="max-w-2xl mx-auto px-4 py-12">
      <div class="text-center mb-8">
        <h1 class="text-4xl font-elegant font-bold text-bdsm-gold mb-4">Payment Successful</h1>
        <p class="text-gray-300">Thank you! Your payment has been processed successfully.</p>
      </div>

      <div v-if="loading" class="text-center text-gray-400">Loading details...</div>
      <div v-else-if="error" class="text-center text-red-400">{{ error }}</div>

      <div
        v-else
        class="bg-bdsm-dark/50 backdrop-blur-sm border border-bdsm-gold/20 rounded-xl p-6"
      >
        <div class="space-y-3 text-white">
          <div class="flex justify-between text-sm">
            <span>Session ID</span>
            <span class="font-mono">{{ session.id }}</span>
          </div>
          <div class="flex justify-between">
            <span>Status</span>
            <span class="font-semibold text-bdsm-gold capitalize">{{
              session.payment_status
            }}</span>
          </div>
          <div class="flex justify-between">
            <span>Amount</span>
            <span class="font-semibold text-bdsm-gold"
              >{{ (session.amount_total / 100).toFixed(2) }}
              {{ session.currency?.toUpperCase() }}</span
            >
          </div>
          <div class="flex justify-between">
            <span>Email</span>
            <span>{{ session.customer_email || session.customer_details?.email || '-' }}</span>
          </div>
        </div>

        <div v-if="session.line_items?.length" class="mt-6">
          <h3 class="text-lg font-elegant font-bold text-bdsm-gold mb-3">Items</h3>
          <ul class="space-y-2">
            <li
              v-for="item in session.line_items"
              :key="item.id"
              class="flex items-center justify-between text-sm text-gray-200"
            >
              <span class="truncate mr-4">{{ item.description }}</span>
              <span class="text-gray-400">x{{ item.quantity }}</span>
              <span class="font-semibold text-white"
                >{{ (item.amount_total / 100).toFixed(2) }} {{ item.currency?.toUpperCase() }}</span
              >
            </li>
          </ul>
        </div>

        <div class="mt-8 text-center">
          <router-link to="/" class="btn-primary">Return Home</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CheckoutSuccess',
  data() {
    return {
      loading: true,
      error: '',
      session: null,
    }
  },
  async mounted() {
    try {
      const sessionId = this.$route.query.session_id
      if (!sessionId) {
        this.error = 'Missing session_id in URL'
        return
      }
      const res = await fetch(
        `/api/get-checkout-session?session_id=${encodeURIComponent(sessionId)}`
      )
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to load session')
      this.session = data
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  },
}
</script>
