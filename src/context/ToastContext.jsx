import { createContext, useCallback, useContext, useState } from 'react'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const addToast = useCallback(
    (message, type = 'info', durationMs = 5500) => {
      if (!message) return
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
      setToasts((prev) => [...prev, { id, message: String(message), type }])
      if (durationMs > 0) {
        window.setTimeout(() => {
          setToasts((prev) => prev.filter((item) => item.id !== id))
        }, durationMs)
      }
      return id
    },
    [],
  )

  const toast = {
    info: (msg, ms = 5000) => addToast(msg, 'info', ms),
    success: (msg, ms = 5000) => addToast(msg, 'success', ms),
    warning: (msg, ms = 6500) => addToast(msg, 'warning', ms),
    error: (msg, ms = 9000) => addToast(msg, 'error', ms),
  }

  return (
    <ToastContext.Provider value={{ toast, addToast, removeToast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-[90] flex max-w-md flex-col gap-2.5 pointer-events-none"
      >
        {toasts.map((item) => {
          const styles =
            item.type === 'error'
              ? 'border-rose-500/50 bg-rose-950/95 text-rose-100 shadow-rose-950/50'
              : item.type === 'success'
                ? 'border-emerald-500/50 bg-emerald-950/95 text-emerald-100 shadow-emerald-950/50'
                : item.type === 'warning'
                  ? 'border-amber-500/50 bg-amber-950/95 text-amber-100 shadow-amber-950/50'
                  : 'border-sky-500/40 bg-slate-900/95 text-slate-100 shadow-slate-950/60'

          const Icon =
            item.type === 'error'
              ? AlertCircle
              : item.type === 'success'
                ? CheckCircle2
                : Info

          const iconColor =
            item.type === 'error'
              ? 'text-rose-400'
              : item.type === 'success'
                ? 'text-emerald-400'
                : item.type === 'warning'
                  ? 'text-amber-400'
                  : 'text-sky-400'

          return (
            <div
              key={item.id}
              role="alert"
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-xl backdrop-blur-md transition-all ${styles}`}
            >
              <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} />
              <div className="flex-1 leading-snug break-words">{item.message}</div>
              <button
                type="button"
                onClick={() => removeToast(item.id)}
                className="rounded-md p-0.5 text-slate-400 hover:bg-white/10 hover:text-white transition"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
