// Утилиты для работы с админ-авторизацией

// Проверка авторизации админа
export const isAdminAuthenticated = () => {
  const token = localStorage.getItem('adminToken')
  if (!token) return false
  
  try {
    const decoded = JSON.parse(atob(token))
    const now = Date.now() / 1000
    
    // Проверяем срок действия токена (24 часа)
    if (decoded.exp && decoded.exp < now) {
      localStorage.removeItem('adminToken')
      return false
    }
    
    return true
  } catch (error) {
    localStorage.removeItem('adminToken')
    return false
  }
}

// Создание простого токена (в реальном проекте используйте JWT)
export const createAdminToken = (username) => {
  const payload = {
    username,
    exp: Date.now() / 1000 + (24 * 60 * 60), // 24 часа
    iat: Date.now() / 1000
  }
  
  const token = btoa(JSON.stringify(payload))
  localStorage.setItem('adminToken', token)
  return token
}

// Удаление токена
export const removeAdminToken = () => {
  localStorage.removeItem('adminToken')
}

// Получение информации о текущем админе
export const getCurrentAdmin = () => {
  const token = localStorage.getItem('adminToken')
  if (!token) return null
  
  try {
    const decoded = JSON.parse(atob(token))
    return {
      username: decoded.username,
      expiresAt: new Date(decoded.exp * 1000)
    }
  } catch (error) {
    return null
  }
}

// Проверка срока действия токена
export const isTokenExpired = () => {
  const admin = getCurrentAdmin()
  if (!admin) return true
  
  return admin.expiresAt < new Date()
} 