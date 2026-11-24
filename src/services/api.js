import { touchSession } from '../utils/session.js'

export const N8N_PRODUCTION_URLS = {
  'auth-login': 'https://b2b-n8n.c4adol.easypanel.host/webhook/auth-login',
  'mis-datos': 'https://b2b-n8n.c4adol.easypanel.host/webhook/mis-datos',
  exploratoria: 'https://b2b-n8n.c4adol.easypanel.host/webhook/exploratoria',
  especifica: 'https://b2b-n8n.c4adol.easypanel.host/webhook/especifica',
  'gestion-empresas': 'https://b2b-n8n.c4adol.easypanel.host/webhook/gestion-empresas',
  'ocultar-resultados': 'https://b2b-n8n.c4adol.easypanel.host/webhook/ocultar-resultados',
  'contacto-leads': 'https://b2b-n8n.c4adol.easypanel.host/webhook/contacto-leads',
  'admin-gestion': 'https://b2b-n8n.c4adol.easypanel.host/webhook/admin-gestion',
}

const LONG_RUNNING_ENDPOINTS = new Set(['exploratoria', 'especifica'])

function resolveEndpoint(endpointOrUrl) {
  if (N8N_PRODUCTION_URLS[endpointOrUrl]) {
    return {
      endpoint: endpointOrUrl,
      directUrl: N8N_PRODUCTION_URLS[endpointOrUrl],
      proxyUrl: `/api/n8n/${endpointOrUrl}`,
    }
  }
  const matchedEntry = Object.entries(N8N_PRODUCTION_URLS).find(([, url]) => url === endpointOrUrl)
  if (matchedEntry) {
    return {
      endpoint: matchedEntry[0],
      directUrl: matchedEntry[1],
      proxyUrl: `/api/n8n/${matchedEntry[0]}`,
    }
  }
  const cleanEndpoint = String(endpointOrUrl || '').replace(/^\/+|\/+$/g, '')
  return {
    endpoint: cleanEndpoint,
    directUrl: `https://b2b-n8n.c4adol.easypanel.host/webhook/${cleanEndpoint}`,
    proxyUrl: `/api/n8n/${cleanEndpoint}`,
  }
}

async function safeParseResponse(response) {
  const rawText = await response.text()
  if (!rawText) return {}
  try {
    return JSON.parse(rawText)
  } catch {
    return { rawText }
  }
}

function isNetworkOrAbortError(err) {
  if (!err) return false
  const name = String(err.name || '')
  const msg = String(err.message || '')
  return (
    name === 'AbortError' ||
    name === 'TypeError' ||
    /failed to fetch|networkerror|load failed|fetch|aborted/i.test(msg)
  )
}

function isGatewayErrorStatus(status) {
  return status === 502 || status === 504
}

function isStrictExecutionFailure(status, data) {
  if (isGatewayErrorStatus(status)) return false
  if (status !== 400 && status !== 500) return false
  return Boolean(data && data.ok === false && (data.error || data.mensaje))
}

/**
 * POST to n8n production webhook with automatic fallback to Vite proxy /api/n8n/<endpoint>
 * when browser CORS / iframe restrictions block direct calls.
 *
 * - Never applies short timeouts on `exploratoria` or `especifica`.
 * - Eliminates false errors on 502, 504, Failed to fetch, AbortError, and `{ ok: true, status: "processing" }`.
 * - Marks execution error only on HTTP 400/500 (excluding 502/504) with `{ ok: false, error/mensaje }`.
 */
export async function postToN8n(endpointOrUrl, payload = {}, options = {}) {
  const { endpoint, directUrl, proxyUrl } = resolveEndpoint(endpointOrUrl)
  const isLongRunning = LONG_RUNNING_ENDPOINTS.has(endpoint) || Boolean(options.longRunning)
  const skipSessionTouch = Boolean(options.skipSessionTouch) || endpoint === 'auth-login' || endpoint === 'contacto-leads'

  const fetchConfig = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
    // No AbortController / short timeout on exploratoria or especifica
    ...(options.signal && !isLongRunning ? { signal: options.signal } : {}),
  }

  let response
  let usedProxy = false

  try {
    response = await fetch(directUrl, fetchConfig)
  } catch (directError) {
    // Fallback to Vite proxy middleware /api/n8n/<endpoint> on CORS/iframe/network error
    if (isNetworkOrAbortError(directError)) {
      usedProxy = true
      try {
        response = await fetch(proxyUrl, fetchConfig)
      } catch (proxyError) {
        if (isLongRunning) {
          return {
            ok: true,
            status: 'processing',
            background: true,
            isTransientError: true,
            data: { ok: true, status: 'processing' },
          }
        }
        return {
          ok: false,
          status: 0,
          isTransientError: isNetworkOrAbortError(proxyError),
          isExecutionError: false,
          error: proxyError?.message || 'Failed to fetch',
          data: null,
        }
      }
    } else {
      throw directError
    }
  }

  const status = response.status
  const data = await safeParseResponse(response)

  // Gateway timeouts (502 / 504) are treated as background processing on searches, and non-fatal transient on polling
  if (isGatewayErrorStatus(status)) {
    if (isLongRunning) {
      return {
        ok: true,
        status: 'processing',
        httpStatus: status,
        background: true,
        isTransientError: true,
        usedProxy,
        data: { ok: true, status: 'processing', ...data },
      }
    }
    return {
      ok: false,
      httpStatus: status,
      isTransientError: true,
      isExecutionError: false,
      usedProxy,
      error: data?.error || data?.mensaje || `Gateway ${status}`,
      data,
    }
  }

  // Strict execution failure: HTTP 400 or 500 (not 502/504) with { ok: false, error/mensaje }
  if (isStrictExecutionFailure(status, data)) {
    return {
      ok: false,
      httpStatus: status,
      isExecutionError: true,
      isTransientError: false,
      usedProxy,
      error: String(data.error || data.mensaje),
      data,
    }
  }

  // Other HTTP non-OK responses (e.g., 401, 403, 404, 422, or 400/500 without {ok:false})
  if (!response.ok) {
    return {
      ok: false,
      httpStatus: status,
      isExecutionError: (status === 400 || status === 500) && data?.ok === false,
      isTransientError: status >= 502 && status <= 504,
      usedProxy,
      error: data?.error || data?.mensaje || `HTTP ${status}`,
      data,
    }
  }

  // HTTP 200..299
  if (data && data.ok === false) {
    return {
      ok: false,
      httpStatus: status,
      isExecutionError: false,
      isTransientError: false,
      usedProxy,
      error: data.error || data.mensaje || 'Operación rechazada por el servidor',
      data,
    }
  }

  if (!skipSessionTouch) {
    touchSession()
  }

  const isProcessing =
    isLongRunning &&
    data &&
    (data.status === 'processing' || data.estado === 'procesando' || data.processing === true)

  return {
    ok: true,
    httpStatus: status,
    status: isProcessing ? 'processing' : data?.status || 'ok',
    background: isProcessing,
    usedProxy,
    data,
  }
}

export function authLogin(email, password) {
  return postToN8n(
    'auth-login',
    {
      email: String(email || '').trim().toLowerCase(),
      password,
    },
    { skipSessionTouch: true },
  )
}

export function fetchMisDatos(id_cliente, email, options = {}) {
  return postToN8n(
    'mis-datos',
    {
      id_cliente,
      email: email || id_cliente,
    },
    options,
  )
}

export function launchExploratoria(payload) {
  return postToN8n('exploratoria', payload, {
    longRunning: true,
    tolerateTransient: true,
  })
}

export function launchEspecifica(payload) {
  return postToN8n('especifica', payload, {
    longRunning: true,
    tolerateTransient: true,
  })
}

export function gestionEmpresas(payload, options = {}) {
  return postToN8n('gestion-empresas', payload, options)
}

export function ocultarResultados(payload) {
  return postToN8n('ocultar-resultados', payload)
}

export function enviarContactoLead(payload) {
  return postToN8n('contacto-leads', payload, { skipSessionTouch: true })
}

export function adminGestion(payload) {
  return postToN8n('admin-gestion', payload)
}
