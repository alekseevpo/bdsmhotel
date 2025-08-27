<template>
  <section class="py-20 px-4 bg-gradient-to-r from-bdsm-dark via-bdsm-purple/10 to-bdsm-dark">
    <div class="max-w-4xl mx-auto">
      <h2 class="section-title text-center">Frequently Asked Questions</h2>
      <p class="text-xl text-white text-center mb-16 max-w-3xl mx-auto">
        Get answers to the most common questions about our services and policies.
      </p>

      <div class="space-y-4">
        <div v-for="(faq, index) in faqs" :key="index" class="card">
          <button
            class="flex items-center justify-between w-full p-4 text-left bg-bdsm-dark/50 hover:bg-bdsm-dark/70 transition-colors duration-300 rounded-lg"
            @click="toggleItem(index)"
          >
            <h3 class="text-xl font-semibold text-white pr-4">{{ faq.question }}</h3>
            <svg
              class="w-6 h-6 text-bdsm-gold transition-transform duration-300 flex-shrink-0"
              :class="{ 'rotate-180': openFAQs.includes(index) }"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </button>

          <div v-show="openFAQs.includes(index)" class="mt-4 pt-4 border-t border-bdsm-gold/20">
            <p class="text-gray-300 leading-relaxed">{{ faq.answer }}</p>
          </div>
        </div>
      </div>

      <!-- Contact Support -->
      <div class="text-center mt-12">
        <p class="text-gray-300 mb-6">Still have questions? Our support team is here to help.</p>
        <router-link to="/contact" class="btn-secondary"> Contact Support </router-link>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'FAQ',
  data() {
    return {
      openFAQs: [0], // First FAQ is open by default
      faqs: [
        {
          question: 'What is your privacy policy?',
          answer:
            'We take your privacy extremely seriously. All guest information is kept strictly confidential. We never share personal details with third parties, and our staff is trained in discretion. Your identity and preferences remain completely private.',
        },
        {
          question: 'How do I make a reservation?',
          answer:
            'You can book a room through our website, by calling our reservation line, or by visiting us in person. We recommend booking in advance, especially for weekend stays. A valid ID and credit card are required for all reservations.',
        },
        {
          question: 'What are your check-in and check-out times?',
          answer:
            'Check-in is available from 2:00 PM onwards, and check-out is until 11:00 AM. Early check-in and late check-out can be arranged based on availability for an additional fee. Please contact us in advance for special arrangements.',
        },
        {
          question: 'Do you offer hourly rates?',
          answer:
            'Yes, we offer flexible booking options including hourly rates (minimum 2 hours), half-day, and full-day packages. Hourly rates start from €50 per hour depending on the room type and time of day.',
        },
        {
          question: 'What safety measures do you have in place?',
          answer:
            'All our rooms are equipped with emergency call buttons, and our staff is available 24/7. We have strict cleaning protocols between guests, and all equipment is regularly inspected and sanitized. Your safety and comfort are our top priorities.',
        },
        {
          question: 'Can I bring my own equipment?',
          answer:
            "Yes, you're welcome to bring your own equipment. However, we provide high-quality, sanitized equipment in all rooms. If you have specific requirements, please let us know in advance so we can accommodate your needs.",
        },
        {
          question: 'What is your cancellation policy?',
          answer:
            'Cancellations made 24 hours or more before your scheduled arrival are fully refundable. Cancellations within 24 hours may incur a 50% charge. No-shows will be charged the full reservation amount. We understand emergencies happen, so please contact us as soon as possible.',
        },
        {
          question: 'Do you offer couples packages?',
          answer:
            'Absolutely! We have special packages designed for couples, including romantic add-ons like champagne service, rose petals, and extended stay discounts. Our rooms are designed to accommodate both solo guests and couples comfortably.',
        },
        {
          question: 'Is parking available?',
          answer:
            'Yes, we offer free, secure parking for all guests. The parking area is well-lit and monitored for your safety. Valet parking is also available for an additional fee.',
        },
        {
          question: 'What payment methods do you accept?',
          answer:
            'We accept all major credit cards, cash, and bank transfers. For security reasons, we require a credit card on file for all reservations, even if paying with cash. All transactions are processed securely and discreetly.',
        },
      ],
    }
  },
  methods: {
    toggleFAQ(index) {
      if (this.openFAQs.includes(index)) {
        this.openFAQs = this.openFAQs.filter(i => i !== index)
      } else {
        this.openFAQs.push(index)
      }
    },
  },
}
</script>
