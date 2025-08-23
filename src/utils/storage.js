// Simple JSON storage helpers
export const loadJson = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export const saveJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // ignore
  }
}

// Admin room overrides: { [roomId]: { pricePerNight?, pricePerHour? } }
const OVERRIDES_KEY = 'adminRoomOverrides'

export const loadRoomOverrides = () => loadJson(OVERRIDES_KEY, {})
export const saveRoomOverrides = (overrides) => saveJson(OVERRIDES_KEY, overrides)
export const clearRoomOverrides = () => localStorage.removeItem(OVERRIDES_KEY)

// Admin added rooms: full room objects array
const ADDED_ROOMS_KEY = 'adminAddedRooms'
export const loadAddedRooms = () => loadJson(ADDED_ROOMS_KEY, [])
export const saveAddedRooms = (rooms) => saveJson(ADDED_ROOMS_KEY, rooms)
export const clearAddedRooms = () => localStorage.removeItem(ADDED_ROOMS_KEY)

// Admin deleted rooms: array of room ids
const DELETED_ROOMS_KEY = 'adminDeletedRooms'
export const loadDeletedRooms = () => loadJson(DELETED_ROOMS_KEY, [])
export const saveDeletedRooms = (ids) => saveJson(DELETED_ROOMS_KEY, ids)
export const clearDeletedRooms = () => localStorage.removeItem(DELETED_ROOMS_KEY) 