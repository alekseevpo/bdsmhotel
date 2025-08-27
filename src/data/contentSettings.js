// Content Settings for the website
export const contentSettings = {
  // Why Choose Us section
  whyChooseUs: {
    title: 'Why Choose Us',
    subtitle: 'Discover what makes us the leading choice for luxury BDSM experiences',
    features: [
      {
        id: 1,
        icon: '🔒',
        title: 'Absolute Privacy',
        description:
          'Your identity and preferences remain completely confidential. We prioritize discretion above all else.',
        isActive: true,
        order: 1,
      },
      {
        id: 2,
        icon: '⭐',
        title: 'Luxury Experience',
        description:
          'Premium amenities, custom-designed rooms, and professional service for the most discerning guests.',
        isActive: true,
        order: 2,
      },
      {
        id: 3,
        icon: '🧼',
        title: 'Safe & Sanitized',
        description:
          'All equipment and rooms are thoroughly cleaned and sanitized between guests for your safety.',
        isActive: true,
        order: 3,
      },
    ],
  },

  // Hero section
  hero: {
    title: 'Luxury BDSM Hotel',
    subtitle:
      'Your ultimate destination for luxury, privacy, and unforgettable experiences. Where fantasies become reality in the most elegant and discreet setting.',
    isActive: true,
  },

  // Stats section
  stats: {
    title: 'Our Numbers',
    subtitle: 'Trusted by thousands of satisfied guests worldwide',
    isActive: true,
  },

  // Reviews section
  reviews: {
    title: 'Guest Reviews',
    subtitle:
      "Don't just take our word for it. Here's what our valued guests have to say about their experiences.",
    isActive: true,
  },

  // CTA section
  cta: {
    title: 'Ready for Your Fantasy?',
    subtitle:
      'Book your room now and experience luxury like never before. Your desires await in our exclusive, private sanctuary.',
    isActive: true,
  },
}

// Default content settings
export const defaultContentSettings = {
  whyChooseUs: {
    title: 'Why Choose Us',
    subtitle: 'Discover what makes us the leading choice for luxury BDSM experiences',
    features: [
      {
        id: 1,
        icon: '🔒',
        title: 'Absolute Privacy',
        description:
          'Your identity and preferences remain completely confidential. We prioritize discretion above all else.',
        isActive: true,
        order: 1,
      },
      {
        id: 2,
        icon: '⭐',
        title: 'Luxury Experience',
        description:
          'Premium amenities, custom-designed rooms, and professional service for the most discerning guests.',
        isActive: true,
        order: 2,
      },
      {
        id: 3,
        icon: '🧼',
        title: 'Safe & Sanitized',
        description:
          'All equipment and rooms are thoroughly cleaned and sanitized between guests for your safety.',
        isActive: true,
        order: 3,
      },
    ],
  },
  hero: {
    title: 'Luxury BDSM Hotel',
    subtitle:
      'Your ultimate destination for luxury, privacy, and unforgettable experiences. Where fantasies become reality in the most elegant and discreet setting.',
    isActive: true,
  },
  stats: {
    title: 'Our Numbers',
    subtitle: 'Trusted by thousands of satisfied guests worldwide',
    isActive: true,
  },
  reviews: {
    title: 'Guest Reviews',
    subtitle:
      "Don't just take our word for it. Here's what our valued guests have to say about their experiences.",
    isActive: true,
  },
  cta: {
    title: 'Ready for Your Fantasy?',
    subtitle:
      'Book your room now and experience luxury like never before. Your desires await in our exclusive, private sanctuary.',
    isActive: true,
  },
}

// Available icons for features
export const availableIcons = [
  '🔒',
  '⭐',
  '🧼',
  '💎',
  '🌟',
  '🎯',
  '💫',
  '✨',
  '🔥',
  '💖',
  '💪',
  '🎭',
  '🎪',
  '🎨',
  '🎵',
  '🎬',
  '🎭',
  '🎪',
  '🎨',
  '🎵',
  '🎬',
  '🎭',
  '🎪',
  '🎨',
]

// Save content settings to localStorage
export const saveContentSettings = settings => {
  try {
    localStorage.setItem('contentSettings', JSON.stringify(settings))
    return true
  } catch (error) {
    console.error('Error saving content settings:', error)
    return false
  }
}

// Load content settings from localStorage
export const loadContentSettings = () => {
  try {
    const saved = localStorage.getItem('contentSettings')
    if (saved) {
      return JSON.parse(saved)
    }
    return defaultContentSettings
  } catch (error) {
    console.error('Error loading content settings:', error)
    return defaultContentSettings
  }
}

// Reset content settings to default
export const resetContentSettings = () => {
  try {
    localStorage.removeItem('contentSettings')
    return true
  } catch (error) {
    console.error('Error resetting content settings:', error)
    return false
  }
}
