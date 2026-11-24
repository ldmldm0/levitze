import https from 'node:https'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const N8N_WEBHOOK_BASE = 'https://b2b-n8n.c4adol.easypanel.host/webhook'

export function n8nBridgePlugin() {
  const bridgeMiddleware = async (req, res, next) => {
    try {
      const urlPath = (req.url || '').replace(/^\/+/, '')
      if (!urlPath) {
        res.statusCode = 400
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ ok: false, error: 'Missing n8n endpoint' }))
        return
      }

      if (req.method === 'OPTIONS') {
        res.statusCode = 204
        res.setHeader('Access-Control-Allow-Origin', '*')
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, Accept')
        res.end()
        return
      }

      const chunks = []
      for await (const chunk of req) {
        chunks.push(chunk)
      }
      const bodyBuffer = Buffer.concat(chunks)

      const targetUrl = new URL(`${N8N_WEBHOOK_BASE}/${urlPath}`)
      const forwardHeaders = {
        Accept: req.headers.accept || 'application/json, text/plain, */*',
        'Content-Type': req.headers['content-type'] || 'application/json',
      }
      if (bodyBuffer.length > 0) {
        forwardHeaders['Content-Length'] = String(bodyBuffer.length)
      }

      const upstreamReq = https.request(
        targetUrl,
        {
          method: req.method || 'POST',
          headers: forwardHeaders,
          timeout: 0,
        },
        (upstreamRes) => {
          if (res.writableEnded) return
          res.statusCode = upstreamRes.statusCode || 502
          const contentType = upstreamRes.headers['content-type']
          if (contentType) {
            res.setHeader('Content-Type', contentType)
          }
          res.setHeader('Access-Control-Allow-Origin', '*')
          res.setHeader('Cache-Control', 'no-store')
          upstreamRes.pipe(res)
        },
      )

      // Disable socket timeout so long-running searches (exploratoria / especifica) are never cut off
      upstreamReq.setTimeout(0)

      upstreamReq.on('error', (err) => {
        if (res.writableEnded) return
        res.statusCode = 502
        res.setHeader('Content-Type', 'application/json')
        res.end(
          JSON.stringify({
            ok: false,
            error: err?.message || 'Error connecting to n8n webhook',
          }),
        )
      })

      req.on('aborted', () => {
        upstreamReq.destroy()
      })

      if (bodyBuffer.length > 0) {
        upstreamReq.write(bodyBuffer)
      }
      upstreamReq.end()
    } catch (error) {
      if (res.writableEnded) return next?.()
      res.statusCode = 502
      res.setHeader('Content-Type', 'application/json')
      res.end(
        JSON.stringify({
          ok: false,
          error: error?.message || 'Proxy bridge failure',
        }),
      )
    }
  }

  return {
    name: 'n8n-bridge-plugin',
    configureServer(server) {
      server.middlewares.use('/api/n8n', bridgeMiddleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use('/api/n8n', bridgeMiddleware)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), n8nBridgePlugin()],
  server: {
    allowedHosts: true,
    cors: true,
  },
  preview: {
    allowedHosts: true,
    cors: true,
  },
})
