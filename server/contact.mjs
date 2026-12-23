// Only imported by the development/preview server and Netlify Functions.
import nodemailer from 'nodemailer'

const mailbox = 'joychoudhury123dhn@gmail.com'
export const maxBytes = 16_384
const windows = new Map()
const minutes = 10 * 60_000

// A small per-instance burst limit. The host's firewall can enforce global limits.
function allow(ip) {
  const now = Date.now()
  if (windows.size > 500) {
    for (const [key, value] of windows) if (value.until <= now) windows.delete(key)
  }
  const existing = windows.get(ip)
  if (!existing || existing.until <= now) {
    if (!existing && windows.size >= 2000) return false
    windows.set(ip, { count: 1, until: now + minutes })
    return true
  }
  return ++existing.count <= 5
}

function reply(status) {
  return Response.json(
    { sent: status === 200 },
    { status, headers: { 'Cache-Control': 'no-store' } },
  )
}

async function gmail(options, password) {
  const client = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: mailbox, pass: password },
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 10000,
    disableFileAccess: true,
    disableUrlAccess: true,
  })
  return client.sendMail(options)
}

// The recipient and From address stay fixed. A visitor can only set Reply-To.
export async function handleContact(request, ip, password, send = gmail) {
  if (request.method !== 'POST') return reply(405)
  if (request.headers.get('sec-fetch-site') === 'cross-site') return reply(403)
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json')
    return reply(415)
  if (Number(request.headers.get('content-length')) > maxBytes) return reply(413)

  let data
  try {
    const text = await request.text()
    if (Buffer.byteLength(text) > maxBytes) return reply(413)
    data = JSON.parse(text)
  } catch {
    return reply(400)
  }
  if (!data || typeof data !== 'object' || data.website) return reply(400)
  const value = (key) => (typeof data[key] === 'string' ? data[key].trim() : '')
  const name = value('name'),
    email = value('email'),
    message = value('message')
  if (
    !name ||
    name.length > 80 ||
    /[\r\n\0]/.test(name) ||
    email.length > 254 ||
    !/^[\w.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
    message.length < 1 ||
    message.length > 2500
  )
    return reply(400)
  const pass = password?.replace(/\s/g, '')
  if (!pass || pass.length !== 16) return reply(503)
  if (!allow(ip)) return reply(429)
  const mail = {
    from: { name: 'Jayanto’s portfolio', address: mailbox },
    to: mailbox,
    replyTo: email,
    subject: 'Portfolio enquiry from ' + name,
    text: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message,
  }
  try {
    const result = await send(mail, pass)
    return reply(result.accepted?.includes(mailbox) ? 200 : 502)
  } catch {
    // Do not expose visitor content, credentials or SMTP diagnostics in logs.
    return reply(502)
  }
}
