<template>
  <div class="min-h-screen bg-bdsm-dark pt-20">
    <div class="max-w-2xl mx-auto px-4 py-12 text-center">
      <h1 class="text-4xl font-elegant font-bold text-bdsm-gold mb-4">Payment Canceled</h1>
      <p class="text-gray-300 mb-6">
        Your payment was canceled. You may return to booking and try again.
      </p>
      <router-link to="/booking" class="btn-secondary">Back to Booking</router-link>
    </div>
  </div>
</template>

<script>
export default { name: 'CheckoutCancel' }
</script>
