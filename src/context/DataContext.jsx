import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import {
  fetchMisDatos,
  gestionEmpresas,
  launchEspecifica,
  launchExploratoria,
  ocultarResultados,
} from '../services/api.js'
import {
  filterValidEmpresas,
  parseCantidadMeta,
  parseEstadoBusqueda,
} from '../utils/parsers.js'
import { LIVE_SEARCH_STORAGE_KEY } from '../utils/session.js'
import { useAuth } from './AuthContext.jsx'
import { useLanguage } from './LanguageContext.jsx'
import { useToast } from './ToastContext.jsx'

const POLL_INTERVAL_MS = 15 * 1000 // 15 seconds
const MAX_POLL_DURATION_MS = 120 * 60 * 1000 // 120 minutes / 2 hours

const DEFAULT_TRACK = (type) => ({
  type,
  status: 'idle', // 'idle' | 'running' | 'completed' | 'error'
  startedAt: null,
  finishedAt: null,
  baselineCredits: null,
  baselineCount: 0,
  targetMeta: null,
  foundCount: 0,
  estadoRaw: '',
  errorMessage: null,
})

const DataContext = createContext(null)

function extractCredits(resData, fallbackCredits = null) {
  if (!resData || typeof resData !== 'object') return fallbackCredits
  const candidates = [
    resData.saldo_creditos,
    resData.creditos,
    resData.usuario?.saldo_creditos,
    resData.usuario?.creditos,
    resData.data?.saldo_creditos,
    resData.data?.creditos,
  ]
  for (const val of candidates) {
    if (val !== undefined && val !== null && val !== '' && !Number.isNaN(Number(val))) {
      return Number(val)
    }
  }
  return fallbackCredits
}

function extractArray(resData, keys) {
  if (Array.isArray(resData)) return resData
  if (!resData || typeof resData !== 'object') return []
  for (const key of keys) {
    if (Array.isArray(resData[key])) return resData[key]
    if (resData.data && typeof resData.data === 'object' && Array.isArray(resData.data[key])) {
      return resData.data[key]
    }
  }
  return []
}

function extractEstadoBusqueda(resData) {
  if (!resData || typeof resData !== 'object') return ''
  const raw =
    resData.estado_busqueda ??
    resData.data?.estado_busqueda ??
    resData.estado ??
    resData.status_busqueda ??
    ''
  return String(raw || '').trim()
}

function loadPersistedSearches(idCliente) {
  if (!idCliente) {
    return {
      exploratoria: DEFAULT_TRACK('exploratoria'),
      especifica: DEFAULT_TRACK('especifica'),
    }
  }
  try {
    const raw = window.sessionStorage.getItem(LIVE_SEARCH_STORAGE_KEY)
    if (!raw) {
      return {
        exploratoria: DEFAULT_TRACK('exploratoria'),
        especifica: DEFAULT_TRACK('especifica'),
      }
    }
    const parsed = JSON.parse(raw)
    if (!parsed || parsed.id_cliente !== idCliente) {
      return {
        exploratoria: DEFAULT_TRACK('exploratoria'),
        especifica: DEFAULT_TRACK('especifica'),
      }
    }
    return {
      exploratoria: { ...DEFAULT_TRACK('exploratoria'), ...(parsed.exploratoria || {}) },
      especifica: { ...DEFAULT_TRACK('especifica'), ...(parsed.especifica || {}) },
    }
  } catch {
    return {
      exploratoria: DEFAULT_TRACK('exploratoria'),
      especifica: DEFAULT_TRACK('especifica'),
    }
  }
}

export function DataProvider({ children }) {
  const { idCliente, email, usuario, isAuthenticated, mergeUsuario } = useAuth()
  const { toast } = useToast()
  const { t } = useLanguage()

  const [saldoCreditos, setSaldoCreditos] = useState(() =>
    extractCredits(usuario, 0),
  )
  const [historialExploratorio, setHistorialExploratorio] = useState([])
  const [resultadosLista, setResultadosLista] = useState([])
  const [estadoBusqueda, setEstadoBusqueda] = useState('')
  const [empresas, setEmpresas] = useState([])
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [lastUpdatedAt, setLastUpdatedAt] = useState(null)

  const [searches, setSearches] = useState(() => loadPersistedSearches(idCliente))
  const [nowTick, setNowTick] = useState(() => Date.now())

  const searchesRef = useRef(searches)
  useEffect(() => {
    searchesRef.current = searches
  }, [searches])

  const dataSnapshotRef = useRef({
    saldoCreditos,
    historialExploratorio,
    resultadosLista,
    estadoBusqueda,
  })
  useEffect(() => {
    dataSnapshotRef.current = {
      saldoCreditos,
      historialExploratorio,
      resultadosLista,
      estadoBusqueda,
    }
  }, [saldoCreditos, historialExploratorio, resultadosLista, estadoBusqueda])

  // Persist searches per session (clears when session ends)
  useEffect(() => {
    if (!idCliente) return
    try {
      window.sessionStorage.setItem(
        LIVE_SEARCH_STORAGE_KEY,
        JSON.stringify({
          id_cliente: idCliente,
          exploratoria: searches.exploratoria,
          especifica: searches.especifica,
        }),
      )
    } catch {
      // Ignore storage failures
    }
  }, [idCliente, searches])

  const prevClientRef = useRef(idCliente)
  useEffect(() => {
    if (prevClientRef.current === idCliente && isAuthenticated) return
    prevClientRef.current = idCliente
    if (!isAuthenticated || !idCliente) {
      setHistorialExploratorio([])
      setResultadosLista([])
      setEmpresas([])
      setEstadoBusqueda('')
      setSaldoCreditos(0)
      setSearches({
        exploratoria: DEFAULT_TRACK('exploratoria'),
        especifica: DEFAULT_TRACK('especifica'),
      })
      return
    }
    setSaldoCreditos(extractCredits(usuario, 0))
    setSearches(loadPersistedSearches(idCliente))
  }, [isAuthenticated, idCliente, usuario])

  const applyMisDatosPayload = useCallback(
    (resData) => {
      if (!resData || typeof resData !== 'object') return null

      const nextCredits = extractCredits(resData, dataSnapshotRef.current.saldoCreditos)
      const nextExploratory = extractArray(resData, [
        'historial_exploratorio',
        'exploratoria',
        'resultados_exploratoria',
      ])
      const nextSpecific = extractArray(resData, [
        'resultados_lista',
        'resultados_especifica',
        'especifica',
        'resultados',
      ])
      const nextEstado = extractEstadoBusqueda(resData)

      setSaldoCreditos(nextCredits)
      setHistorialExploratorio(nextExploratory)
      setResultadosLista(nextSpecific)
      setEstadoBusqueda(nextEstado)
      setLastUpdatedAt(Date.now())

      if (nextCredits !== null && nextCredits !== undefined) {
        mergeUsuario({ saldo_creditos: nextCredits })
      }

      return {
        nextCredits,
        nextExploratory,
        nextSpecific,
        nextEstado,
      }
    },
    [mergeUsuario],
  )

  const applyEmpresasPayload = useCallback((resData) => {
    const rawEmpresas = extractArray(resData, ['empresas', 'data', 'lista', 'items'])
    const valid = filterValidEmpresas(rawEmpresas)
    setEmpresas(valid)
    return valid
  }, [])

  const refreshEmpresas = useCallback(async () => {
    if (!idCliente) return []
    const res = await gestionEmpresas(
      { accion: 'listar', id_cliente: idCliente },
      { tolerateTransient: true },
    )
    if (res.ok && res.data) {
      return applyEmpresasPayload(res.data)
    }
    return []
  }, [idCliente, applyEmpresasPayload])

  const evaluateLivePollingProgress = useCallback(
    (misDataSnap) => {
      if (!misDataSnap) return
      const { nextCredits, nextExploratory, nextSpecific, nextEstado } = misDataSnap
      const parsedEstado = parseEstadoBusqueda(nextEstado)
      const now = Date.now()

      const currentTracks = searchesRef.current
      const bothRunning =
        currentTracks.exploratoria.status === 'running' &&
        currentTracks.especifica.status === 'running'

      const nextSearches = { ...currentTracks }
      let completedAny = false
      let completedSpecific = false

      for (const key of ['exploratoria', 'especifica']) {
        const track = currentTracks[key]
        if (track.status !== 'running') continue

        const elapsedMs = track.startedAt ? now - track.startedAt : 0
        const currentListLen = key === 'exploratoria' ? nextExploratory.length : nextSpecific.length
        const deltaFound = Math.max(0, currentListLen - (track.baselineCount || 0))

        const updatedFound =
          parsedEstado.phase === 'procesando' && parsedEstado.found !== null
            ? parsedEstado.found
            : deltaFound

        const updatedMeta =
          parsedEstado.phase === 'procesando' && parsedEstado.meta
            ? parsedEstado.meta
            : track.targetMeta

        const creditsChanged =
          track.baselineCredits !== null &&
          nextCredits !== null &&
          Number(nextCredits) !== Number(track.baselineCredits)

        const completedByEstado = parsedEstado.phase === 'completado' && elapsedMs >= 15000

        const shouldComplete = bothRunning
          ? completedByEstado || (creditsChanged && deltaFound > 0)
          : completedByEstado || creditsChanged

        if (shouldComplete) {
          nextSearches[key] = {
            ...track,
            status: 'completed',
            finishedAt: now,
            foundCount: updatedFound,
            targetMeta: updatedMeta,
            estadoRaw: nextEstado,
            errorMessage: null,
          }
          completedAny = true
          if (key === 'especifica') completedSpecific = true
        } else if (elapsedMs >= MAX_POLL_DURATION_MS) {
          // Stop polling gracefully after 120 minutes limit
          nextSearches[key] = {
            ...track,
            status: 'completed',
            finishedAt: now,
            foundCount: updatedFound,
            targetMeta: updatedMeta,
            estadoRaw: nextEstado,
          }
        } else {
          nextSearches[key] = {
            ...track,
            foundCount: updatedFound,
            targetMeta: updatedMeta,
            estadoRaw: nextEstado,
          }
        }
      }

      searchesRef.current = nextSearches
      setSearches(nextSearches)
      if (completedAny) {
        toast.success(t('activity.completedMsg'))
        if (completedSpecific) {
          refreshEmpresas()
        }
      }
    },
    [toast, t, refreshEmpresas],
  )

  const handleStrictExecutionError = useCallback(
    (errorMsg, trackType = null) => {
      const exactMsg = String(errorMsg || 'Error en ejecución')
      const now = Date.now()
      setSearches((prev) => {
        const next = { ...prev }
        const targets = trackType ? [trackType] : ['exploratoria', 'especifica']
        for (const key of targets) {
          if (trackType || prev[key].status === 'running') {
            next[key] = {
              ...prev[key],
              status: 'error',
              finishedAt: now,
              errorMessage: exactMsg,
            }
          }
        }
        searchesRef.current = next
        return next
      })
      toast.error(exactMsg)
    },
    [toast],
  )

  const refreshAllData = useCallback(async () => {
    if (!idCliente) return
    setIsRefreshing(true)
    const specificRunning = searchesRef.current.especifica.status === 'running'
    try {
      const [misRes, empRes] = await Promise.all([
        fetchMisDatos(idCliente, email, { tolerateTransient: true }),
        gestionEmpresas(
          { accion: 'listar', id_cliente: idCliente },
          { tolerateTransient: true },
        ),
      ])

      if (empRes.ok && empRes.data) {
        applyEmpresasPayload(empRes.data)
      }

      if (misRes.isExecutionError) {
        handleStrictExecutionError(misRes.error)
      } else if (misRes.ok && misRes.data) {
        const snap = applyMisDatosPayload(misRes.data)
        if (
          searchesRef.current.exploratoria.status === 'running' ||
          searchesRef.current.especifica.status === 'running' ||
          specificRunning
        ) {
          evaluateLivePollingProgress(snap)
        }
      }
    } finally {
      setIsRefreshing(false)
    }
  }, [
    idCliente,
    email,
    applyEmpresasPayload,
    applyMisDatosPayload,
    evaluateLivePollingProgress,
    handleStrictExecutionError,
  ])

  const pollLiveActivity = useCallback(async () => {
    if (!idCliente) return
    const current = searchesRef.current
    const expRunning = current.exploratoria.status === 'running'
    const specRunning = current.especifica.status === 'running'
    if (!expRunning && !specRunning) return

    setIsRefreshing(true)
    try {
      const requests = [fetchMisDatos(idCliente, email, { tolerateTransient: true })]
      if (specRunning) {
        requests.push(
          gestionEmpresas(
            { accion: 'listar', id_cliente: idCliente },
            { tolerateTransient: true },
          ),
        )
      }

      const [misRes, empRes] = await Promise.all(requests)

      if (empRes && empRes.ok && empRes.data) {
        applyEmpresasPayload(empRes.data)
      }

      if (misRes.isExecutionError) {
        handleStrictExecutionError(misRes.error)
        return
      }

      // Transient errors (502, 504, Failed to fetch, AbortError) do NOT stop polling or trigger errors
      if (misRes.isTransientError || !misRes.ok || !misRes.data) {
        return
      }

      const snap = applyMisDatosPayload(misRes.data)
      evaluateLivePollingProgress(snap)
    } finally {
      setIsRefreshing(false)
    }
  }, [
    idCliente,
    email,
    applyEmpresasPayload,
    applyMisDatosPayload,
    evaluateLivePollingProgress,
    handleStrictExecutionError,
  ])

  // Initial load & F5 reload whenever authenticated session becomes active
  useEffect(() => {
    if (!isAuthenticated || !idCliente) return
    refreshAllData()
  }, [isAuthenticated, idCliente, refreshAllData])

  const hasRunningSearch =
    searches.exploratoria.status === 'running' || searches.especifica.status === 'running'

  // 1-second stopwatch tick while any search is running
  useEffect(() => {
    if (!hasRunningSearch) return
    setNowTick(Date.now())
    const timer = window.setInterval(() => {
      setNowTick(Date.now())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [hasRunningSearch])

  // 15-second automatic polling loop up to 120 minutes
  useEffect(() => {
    if (!hasRunningSearch || !idCliente) return
    const pollTimer = window.setInterval(() => {
      pollLiveActivity()
    }, POLL_INTERVAL_MS)
    return () => window.clearInterval(pollTimer)
  }, [hasRunningSearch, idCliente, pollLiveActivity])

  const startExploratorySearch = useCallback(
    async (formValues) => {
      if (!idCliente || searchesRef.current.exploratoria.status === 'running') return

      const startedAt = Date.now()
      const baselineCredits = dataSnapshotRef.current.saldoCreditos
      const baselineCount = dataSnapshotRef.current.historialExploratorio.length
      const targetMeta = parseCantidadMeta(formValues.cantidad_resultados)

      const nextState = {
        ...searchesRef.current,
        exploratoria: {
          type: 'exploratoria',
          status: 'running',
          startedAt,
          finishedAt: null,
          baselineCredits,
          baselineCount,
          targetMeta,
          foundCount: 0,
          estadoRaw: targetMeta ? `procesando:${targetMeta}` : 'procesando',
          errorMessage: null,
        },
      }
      searchesRef.current = nextState
      setSearches(nextState)

      const payload = {
        ...formValues,
        id_cliente: idCliente,
        email: email || idCliente,
      }

      const res = await launchExploratoria(payload)

      if (res.isExecutionError) {
        handleStrictExecutionError(res.error, 'exploratoria')
        return
      }

      // Keep running in background if 502/504/Failed to fetch/AbortError or { ok: true, status: "processing" }
      if (res.background || res.isTransientError || res.status === 'processing') {
        return
      }

      // If n8n returned immediately with HTTP 200 (not processing), verify via mis-datos poll
      await pollLiveActivity()
    },
    [idCliente, email, handleStrictExecutionError, pollLiveActivity],
  )

  const startSpecificSearch = useCallback(
    async (formValues) => {
      if (!idCliente || searchesRef.current.especifica.status === 'running') return

      const startedAt = Date.now()
      const baselineCredits = dataSnapshotRef.current.saldoCreditos
      const baselineCount = dataSnapshotRef.current.resultadosLista.length

      const nextState = {
        ...searchesRef.current,
        especifica: {
          type: 'especifica',
          status: 'running',
          startedAt,
          finishedAt: null,
          baselineCredits,
          baselineCount,
          targetMeta: empresas.length > 0 ? empresas.length : null,
          foundCount: 0,
          estadoRaw: 'procesando',
          errorMessage: null,
        },
      }
      searchesRef.current = nextState
      setSearches(nextState)

      const payload = {
        ...formValues,
        id_cliente: idCliente,
        email: email || idCliente,
        empresas,
      }

      const res = await launchEspecifica(payload)

      if (res.isExecutionError) {
        handleStrictExecutionError(res.error, 'especifica')
        return
      }

      if (res.background || res.isTransientError || res.status === 'processing') {
        return
      }

      await pollLiveActivity()
    },
    [idCliente, email, empresas, handleStrictExecutionError, pollLiveActivity],
  )

  const dismissSearchTrack = useCallback((trackType) => {
    setSearches((prev) => {
      const next = {
        ...prev,
        [trackType]: DEFAULT_TRACK(trackType),
      }
      searchesRef.current = next
      return next
    })
  }, [])

  const addCompanies = useCallback(
    async (companiesList, onProgress = null) => {
      if (!idCliente || !Array.isArray(companiesList) || companiesList.length === 0) {
        return { ok: false, added: 0 }
      }

      let added = 0
      for (let i = 0; i < companiesList.length; i++) {
        const c = companiesList[i]
        if (onProgress) onProgress(i + 1, companiesList.length)
        const res = await gestionEmpresas({
          accion: 'agregar',
          id_cliente: idCliente,
          nombre_empresa: c.nombre_empresa || '',
          sitio_web: c.sitio_web || '',
          sector: c.sector || '',
          pais: c.pais || '',
        })
        if (res.ok) {
          added += 1
        }
      }

      await refreshEmpresas()
      return { ok: added > 0, added }
    },
    [idCliente, refreshEmpresas],
  )

  const deleteCompany = useCallback(
    async (rawId) => {
      if (!idCliente || rawId === undefined || rawId === null) return false
      const numericId = Number(rawId)
      const idToSend = !Number.isNaN(numericId) && numericId > 0 ? numericId : rawId
      const res = await gestionEmpresas({
        accion: 'eliminar',
        id: idToSend,
        id_cliente: idCliente,
      })
      await refreshEmpresas()
      return res.ok
    },
    [idCliente, refreshEmpresas],
  )

  const hideResults = useCallback(
    async (ids, origen = 'exploratoria') => {
      if (!idCliente || !Array.isArray(ids) || ids.length === 0) return false
      const res = await ocultarResultados({
        id_cliente: idCliente,
        email: email || idCliente,
        ids,
        id: ids.length === 1 ? ids[0] : undefined,
        tipo: origen,
      })
      if (res.ok) {
        // Optimistically remove hidden records and refresh mis-datos
        const idSet = new Set(ids.map((x) => String(x)))
        if (origen === 'exploratoria') {
          setHistorialExploratorio((prev) =>
            prev.filter((row) => !idSet.has(String(row.id ?? row.id_resultado ?? row.id_contacto))),
          )
        } else {
          setResultadosLista((prev) =>
            prev.filter((row) => !idSet.has(String(row.id ?? row.id_resultado ?? row.id_contacto))),
          )
        }
        await refreshAllData()
        return true
      }
      return false
    },
    [idCliente, email, refreshAllData],
  )

  return (
    <DataContext.Provider
      value={{
        saldoCreditos,
        historialExploratorio,
        resultadosLista,
        estadoBusqueda,
        empresas,
        isRefreshing,
        lastUpdatedAt,
        searches,
        hasRunningSearch,
        nowTick,
        refreshAllData,
        refreshEmpresas,
        pollLiveActivity,
        startExploratorySearch,
        startSpecificSearch,
        dismissSearchTrack,
        addCompanies,
        deleteCompany,
        hideResults,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}
