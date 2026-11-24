import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getStoredSession, isAdminRole } from '../utils/session.js'

export default function ProtectedRoute({ requireAdmin = false, children }) {
  const { isAuthenticated, isAdmin } = useAuth()
  const freshSession = getStoredSession()

  // Strictly block /dashboard and /admin if sessionStorage session is absent or 30-min TTL expired
  if (!isAuthenticated || !freshSession) {
    return <Navigate to="/login" replace />
  }

  const effectiveAdmin = isAdmin || isAdminRole(freshSession.usuario)
  if (requireAdmin && !effectiveAdmin) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}
