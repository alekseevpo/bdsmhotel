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
export const saveRoomOverrides = overrides => saveJson(OVERRIDES_KEY, overrides)
export const clearRoomOverrides = () => localStorage.removeItem(OVERRIDES_KEY)

// Admin added rooms: full room objects array
const ADDED_ROOMS_KEY = 'adminAddedRooms'
export const loadAddedRooms = () => loadJson(ADDED_ROOMS_KEY, [])
export const saveAddedRooms = rooms => saveJson(ADDED_ROOMS_KEY, rooms)
export const clearAddedRooms = () => localStorage.removeItem(ADDED_ROOMS_KEY)

// Admin deleted rooms: array of room ids
const DELETED_ROOMS_KEY = 'adminDeletedRooms'
export const loadDeletedRooms = () => loadJson(DELETED_ROOMS_KEY, [])
export const saveDeletedRooms = ids => saveJson(DELETED_ROOMS_KEY, ids)
export const clearDeletedRooms = () => localStorage.removeItem(DELETED_ROOMS_KEY)

// Certificate overrides and custom certificates
const CERTIFICATE_OVERRIDES_KEY = 'adminCertificateOverrides'
export const loadCertificateOverrides = () => loadJson(CERTIFICATE_OVERRIDES_KEY, {})
export const saveCertificateOverrides = overrides => saveJson(CERTIFICATE_OVERRIDES_KEY, overrides)
export const clearCertificateOverrides = () => localStorage.removeItem(CERTIFICATE_OVERRIDES_KEY)

const ADDED_CERTIFICATES_KEY = 'adminAddedCertificates'
export const loadAddedCertificates = () => loadJson(ADDED_CERTIFICATES_KEY, [])
export const saveAddedCertificates = certs => saveJson(ADDED_CERTIFICATES_KEY, certs)
export const clearAddedCertificates = () => localStorage.removeItem(ADDED_CERTIFICATES_KEY)

const DELETED_CERTIFICATES_KEY = 'adminDeletedCertificates'
export const loadDeletedCertificates = () => loadJson(DELETED_CERTIFICATES_KEY, [])
export const saveDeletedCertificates = ids => saveJson(DELETED_CERTIFICATES_KEY, ids)
export const clearDeletedCertificates = () => localStorage.removeItem(DELETED_CERTIFICATES_KEY)

// Issued certificates: instances that have been purchased/generated
const ISSUED_CERTIFICATES_KEY = 'issuedCertificates'
export const loadIssuedCertificates = () => loadJson(ISSUED_CERTIFICATES_KEY, [])
export const saveIssuedCertificates = issued => saveJson(ISSUED_CERTIFICATES_KEY, issued)
export const clearIssuedCertificates = () => localStorage.removeItem(ISSUED_CERTIFICATES_KEY)

// Certificate redemptions: tracking when certificates are used
const CERTIFICATE_REDEMPTIONS_KEY = 'certificateRedemptions'
export const loadCertificateRedemptions = () => loadJson(CERTIFICATE_REDEMPTIONS_KEY, [])
export const saveCertificateRedemptions = redemptions => saveJson(CERTIFICATE_REDEMPTIONS_KEY, redemptions)
export const clearCertificateRedemptions = () => localStorage.removeItem(CERTIFICATE_REDEMPTIONS_KEY)

// Generate unique certificate code
export const generateCertificateCode = () => {
  const year = new Date().getFullYear()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  const timestamp = Date.now().toString().slice(-4)
  return `BDSM-${year}-${random}${timestamp}`
}

// Create issued certificate instance
export const createIssuedCertificate = (templateId, templateData, purchaserInfo = {}) => {
  const code = generateCertificateCode()
  const now = new Date()
  const expiresAt = new Date(now.getTime() + (templateData.validityDays * 24 * 60 * 60 * 1000))
  
  return {
    id: `issued_${Date.now()}_${Math.random().toString(36).substring(2)}`,
    code,
    templateId,
    templateData: { ...templateData },
    status: 'active', // active, redeemed, expired
    issuedAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
    purchaserInfo: {
      name: purchaserInfo.name || '',
      email: purchaserInfo.email || '',
      phone: purchaserInfo.phone || '',
      ...purchaserInfo
    },
    redeemedAt: null,
    redeemedBy: null,
    usage: {
      roomBookings: [],
      notes: []
    }
  }
}

// Validate and find certificate by code
export const findCertificateByCode = (code) => {
  const issued = loadIssuedCertificates()
  return issued.find(cert => cert.code === code)
}

// Redeem certificate
export const redeemCertificate = (code, redeemInfo = {}) => {
  const issued = loadIssuedCertificates()
  const certIndex = issued.findIndex(cert => cert.code === code)
  
  if (certIndex === -1) {
    return { success: false, error: 'Certificate not found' }
  }
  
  const cert = issued[certIndex]
  
  if (cert.status === 'redeemed') {
    return { success: false, error: 'Certificate already redeemed' }
  }
  
  if (cert.status === 'expired' || new Date() > new Date(cert.expiresAt)) {
    return { success: false, error: 'Certificate has expired' }
  }
  
  // Update certificate
  cert.status = 'redeemed'
  cert.redeemedAt = new Date().toISOString()
  cert.redeemedBy = redeemInfo.redeemedBy || 'Unknown'
  
  if (redeemInfo.roomBooking) {
    cert.usage.roomBookings.push({
      ...redeemInfo.roomBooking,
      timestamp: new Date().toISOString()
    })
  }
  
  if (redeemInfo.notes) {
    cert.usage.notes.push({
      text: redeemInfo.notes,
      timestamp: new Date().toISOString()
    })
  }
  
  // Save updated list
  saveIssuedCertificates(issued)
  
  // Add to redemptions log
  const redemptions = loadCertificateRedemptions()
  redemptions.push({
    id: `redemption_${Date.now()}`,
    certificateId: cert.id,
    code: cert.code,
    redeemedAt: cert.redeemedAt,
    redeemedBy: cert.redeemedBy,
    redeemInfo
  })
  saveCertificateRedemptions(redemptions)
  
  return { success: true, certificate: cert }
}
