export const stats = [
  {
    id: 1,
    value: 5000,
    suffix: '+',
    label: 'Happy Guests',
    description: 'Satisfied customers who have experienced our luxury services',
    icon: 'guest',
    color: 'gold',
    isActive: true,
    order: 1,
  },
  {
    id: 2,
    value: 98,
    suffix: '%',
    label: 'Satisfaction Rate',
    description: 'Guests who rate their experience as excellent or very good',
    icon: 'satisfaction',
    color: 'purple',
    isActive: true,
    order: 2,
  },
  {
    id: 3,
    value: 5,
    suffix: '',
    label: 'Luxury Rooms',
    description: 'Uniquely designed spaces for every preference and experience level',
    icon: 'room',
    color: 'burgundy',
    isActive: true,
    order: 3,
  },
  {
    id: 4,
    value: 365,
    suffix: '',
    label: 'Days Open',
    description: 'Available year-round for your convenience and pleasure',
    icon: 'calendar',
    color: 'red',
    isActive: true,
    order: 4,
  },
]

export const additionalStats = [
  {
    id: 'support',
    value: '24/7',
    label: 'Support Available',
    color: 'green',
    isActive: true,
    order: 1,
  },
  {
    id: 'discretion',
    value: '100%',
    label: 'Discretion Guaranteed',
    color: 'blue',
    isActive: true,
    order: 2,
  },
  {
    id: 'rating',
    value: '5★',
    label: 'Guest Rating',
    color: 'gold',
    isActive: true,
    order: 3,
  },
]

// Storage keys
const STATS_STORAGE_KEY = 'bdsmhotel_stats'
const ADDITIONAL_STATS_STORAGE_KEY = 'bdsmhotel_additional_stats'

// Load stats from localStorage or use defaults
const loadStatsFromStorage = () => {
  try {
    const stored = localStorage.getItem(STATS_STORAGE_KEY)
    return stored ? JSON.parse(stored) : stats
  } catch (e) {
    console.error('Error loading stats from storage:', e)
    return stats
  }
}

const loadAdditionalStatsFromStorage = () => {
  try {
    const stored = localStorage.getItem(ADDITIONAL_STATS_STORAGE_KEY)
    return stored ? JSON.parse(stored) : additionalStats
  } catch (e) {
    console.error('Error loading additional stats from storage:', e)
    return additionalStats
  }
}

// Save stats to localStorage
export const saveStatsToStorage = newStats => {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(newStats))
  } catch (e) {
    console.error('Error saving stats to storage:', e)
  }
}

export const saveAdditionalStatsToStorage = newStats => {
  try {
    localStorage.setItem(ADDITIONAL_STATS_STORAGE_KEY, JSON.stringify(newStats))
  } catch (e) {
    console.error('Error saving additional stats to storage:', e)
  }
}

// Get current stats (from localStorage if available)
export const getCurrentStats = () => {
  return loadStatsFromStorage()
}

export const getCurrentAdditionalStats = () => {
  return loadAdditionalStatsFromStorage()
}

export const getActiveStats = () => {
  const currentStats = getCurrentStats()
  return currentStats.filter(stat => stat.isActive).sort((a, b) => a.order - b.order)
}

export const getActiveAdditionalStats = () => {
  const currentStats = getCurrentAdditionalStats()
  return currentStats.filter(stat => stat.isActive).sort((a, b) => a.order - b.order)
}

export const getStatById = id => {
  const currentStats = getCurrentStats()
  return currentStats.find(stat => stat.id === id)
}

export const getAdditionalStatById = id => {
  const currentStats = getCurrentAdditionalStats()
  return currentStats.find(stat => stat.id === id)
}

// Update functions that save to storage
export const updateStat = (id, updates) => {
  const currentStats = getCurrentStats()
  const statIndex = currentStats.findIndex(s => s.id === id)
  if (statIndex !== -1) {
    currentStats[statIndex] = { ...currentStats[statIndex], ...updates }
    saveStatsToStorage(currentStats)
    return true
  }
  return false
}

export const updateAdditionalStat = (id, updates) => {
  const currentStats = getCurrentAdditionalStats()
  const statIndex = currentStats.findIndex(s => s.id === id)
  if (statIndex !== -1) {
    currentStats[statIndex] = { ...currentStats[statIndex], ...updates }
    saveAdditionalStatsToStorage(currentStats)
    return true
  }
  return false
}

// Reset to defaults
export const resetStatsToDefaults = () => {
  saveStatsToStorage(stats)
  saveAdditionalStatsToStorage(additionalStats)
}
