import type { Connect, Plugin } from 'vite'
import { handleContact, maxBytes } from './contact.mjs'

// Use the same mail handler locally and in production.
export function localContact(password: string | undefined): Plugin {
  const register = ({ middlewares }: { middlewares: Connect.Server }) => {
    middlewares.use('/api/contact', async (req, res) => {
      try {
        const chunks: Buffer[] = []
        let bytes = 0
        for await (const chunk of req) {
          bytes += chunk.length
          if (bytes > maxBytes) {
            res.writeHead(413, { 'Content-Type': 'application/json' }).end('{"sent":false}')
            return
          }
          chunks.push(chunk)
        }
        const headers = new Headers()
        for (const k of ['content-type', 'content-length', 'sec-fetch-site']) {
          const v = req.headers[k]
          if (typeof v === 'string') headers.set(k, v)
        }
        const request = new Request('http://localhost/api/contact', {
          method: req.method,
          headers,
          body: req.method === 'POST' ? Buffer.concat(chunks) : undefined,
        })
        const result = await handleContact(request, req.socket.remoteAddress, password)
        res.writeHead(result.status, Object.fromEntries(result.headers)).end(await result.text())
      } catch {
        res.writeHead(500, { 'Content-Type': 'application/json' }).end('{"sent":false}')
      }
    })
  }
  return { name: 'local-contact', configureServer: register, configurePreviewServer: register }
}
