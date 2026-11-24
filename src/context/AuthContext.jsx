import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { authLogin } from '../services/api.js'
import {
  clearSession,
  getStoredSession,
  getUserRole,
  isAdminRole,
  normalizeIdCliente,
  saveSession,
  touchSession,
  updateStoredUsuario,
} from '../utils/session.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => getStoredSession())

  const logout = useCallback(() => {
    clearSession()
    setSession(null)
  }, [])

  const validateAndSyncSession = useCallback(() => {
    const active = getStoredSession()
    if (!active) {
      setSession((prev) => (prev ? null : prev))
      return null
    }
    return active
  }, [])

  // Enforce 30-minute expiry continuously & across focus/visibility events
  useEffect(() => {
    const checkExpiry = () => {
      const valid = getStoredSession()
      if (!valid && session) {
        setSession(null)
      }
    }
    const intervalId = window.setInterval(checkExpiry, 10000)
    window.addEventListener('focus', checkExpiry)
    document.addEventListener('visibilitychange', checkExpiry)

    return () => {
      window.clearInterval(intervalId)
      window.removeEventListener('focus', checkExpiry)
      document.removeEventListener('visibilitychange', checkExpiry)
    }
  }, [session])

  const login = useCallback(async (email, password) => {
    const normalizedEmail = normalizeIdCliente(email)
    const response = await authLogin(normalizedEmail, password)

    if (!response.ok || !response.data?.ok || !response.data?.usuario) {
      return {
        ok: false,
        error:
          response.error ||
          response.data?.error ||
          response.data?.mensaje ||
          null,
      }
    }

    const usuario = response.data.usuario
    const stored = saveSession(usuario, normalizedEmail)
    if (!stored) {
      return { ok: false, error: 'Missing usuario email' }
    }

    setSession(stored)
    return {
      ok: true,
      session: stored,
      role: getUserRole(stored.usuario),
      isAdmin: isAdminRole(stored.usuario),
    }
  }, [])

  const renewSession = useCallback(() => {
    const updated = touchSession()
    if (updated) {
      setSession(updated)
    } else {
      setSession(null)
    }
    return updated
  }, [])

  const mergeUsuario = useCallback((partial) => {
    const updated = updateStoredUsuario(partial)
    if (updated) {
      setSession(updated)
    }
  }, [])

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: Boolean(session),
        idCliente: session?.id_cliente || null,
        email: session?.email || null,
        usuario: session?.usuario || null,
        role: getUserRole(session?.usuario),
        isAdmin: isAdminRole(session?.usuario),
        login,
        logout,
        renewSession,
        mergeUsuario,
        validateAndSyncSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
