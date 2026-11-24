export const SESSION_STORAGE_KEY = 'prospekta_session_v1'
export const LIVE_SEARCH_STORAGE_KEY = 'prospekta_live_searches_v1'
export const SESSION_DURATION_MS = 30 * 60 * 1000 // 30 minutes

export function normalizeIdCliente(email) {
  return String(email || '').trim().toLowerCase()
}

export function getUserRole(usuario) {
  const raw = usuario?.rol ?? usuario?.role ?? usuario?.perfil ?? 'cliente'
  return String(raw).trim().toLowerCase() || 'cliente'
}

export function isAdminRole(usuario) {
  const role = getUserRole(usuario)
  return role === 'admin' || role === 'superadmin'
}

let memorySessionFallback = null

export function getStoredSession() {
  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY)
    if (!raw) {
      if (memorySessionFallback && Date.now() < Number(memorySessionFallback.expiresAt)) {
        return memorySessionFallback
      }
      return null
    }
    const parsed = JSON.parse(raw)
    if (!parsed || !parsed.id_cliente || !parsed.expiresAt) {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY)
      return null
    }
    if (Date.now() >= Number(parsed.expiresAt)) {
      clearSession()
      return null
    }
    return parsed
  } catch {
    if (memorySessionFallback && Date.now() < Number(memorySessionFallback.expiresAt)) {
      return memorySessionFallback
    }
    clearSession()
    return null
  }
}

export function saveSession(usuario, fallbackEmail = '') {
  const normalizedEmail = normalizeIdCliente(usuario?.email || usuario?.id_cliente || fallbackEmail)
  if (!normalizedEmail) return null

  const normalizedUsuario = {
    ...(usuario || {}),
    email: normalizedEmail,
    id_cliente: normalizedEmail,
    rol: getUserRole(usuario),
  }

  const sessionObj = {
    id_cliente: normalizedEmail,
    email: normalizedEmail,
    usuario: normalizedUsuario,
    expiresAt: Date.now() + SESSION_DURATION_MS,
  }

  memorySessionFallback = sessionObj
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionObj))
  } catch {
    // Restricted storage fallback stays in memory
  }
  return sessionObj
}

export function updateStoredUsuario(partialUsuario) {
  const current = getStoredSession()
  if (!current) return null
  const mergedUsuario = {
    ...current.usuario,
    ...(partialUsuario || {}),
    email: current.email,
    id_cliente: current.id_cliente,
  }
  const updated = {
    ...current,
    usuario: mergedUsuario,
    expiresAt: Date.now() + SESSION_DURATION_MS,
  }
  memorySessionFallback = updated
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Restricted storage fallback stays in memory
  }
  return updated
}

export function touchSession() {
  const current = getStoredSession()
  if (!current) return null
  const updated = {
    ...current,
    expiresAt: Date.now() + SESSION_DURATION_MS,
  }
  memorySessionFallback = updated
  try {
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(updated))
  } catch {
    // Restricted storage fallback stays in memory
  }
  return updated
}

export function clearSession() {
  memorySessionFallback = null
  try {
    window.sessionStorage.removeItem(SESSION_STORAGE_KEY)
    window.sessionStorage.removeItem(LIVE_SEARCH_STORAGE_KEY)
  } catch {
    // Ignore storage access errors
  }
}
