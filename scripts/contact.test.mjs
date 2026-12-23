import test from 'node:test'
import assert from 'node:assert/strict'
import nodemailer from 'nodemailer'
import { handleContact } from '../server/contact.mjs'
import contact, { config } from '../netlify/functions/contact.mjs'

const sample = {
  name: 'Recruiter',
  email: 'test@example.com',
  message: 'An interview for a cloud support role.',
}
const key = 'a'.repeat(16)
const mailbox = 'joychoudhury123dhn@gmail.com'
function request(data = sample, headers = {}) {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body: typeof data === 'string' ? data : JSON.stringify(data),
  })
}
async function check(response, status) {
  assert.equal(response.status, status)
  assert.deepEqual(await response.json(), { sent: status === 200 })
}
test('Form creates the right Gmail message and Reply-To without sending externally', async () => {
  const mailer = nodemailer.createTransport({ streamTransport: true, buffer: true })
  let received
  const result = await handleContact(
    request({ ...sample, to: 'other@example.com' }),
    'test-ip',
    'aaaa aaaa aaaa aaaa',
    async (mail, pass) => {
      assert.equal(pass, key)
      received = await mailer.sendMail(mail)
      return { accepted: received.envelope.to }
    },
  )
  await check(result, 200)
  assert.deepEqual(received.envelope, { from: mailbox, to: [mailbox] })
  const message = received.message.toString()
  assert.match(message, /Reply-To: test@example.com/)
  assert.match(message, /Subject: Portfolio enquiry from Recruiter/)
  assert(message.includes(sample.message))
})
test('SMTP rejection and connection failure both return failure', async () => {
  for (const send of [
    async () => ({ accepted: [] }),
    async () => {
      throw new Error('SMTP unavailable')
    },
  ]) {
    await check(await handleContact(request(), 'rejected', key, send), 502)
  }
})
test('Function uses the documented path and fails closed when unconfigured', async () => {
  const previous = process.env.GMAIL_APP_PASSWORD
  try {
    delete process.env.GMAIL_APP_PASSWORD
    assert.equal(config.path, '/api/contact')
    await check(await contact(request(), { ip: 'local' }), 503)
  } finally {
    if (previous !== undefined) process.env.GMAIL_APP_PASSWORD = previous
  }
})
test('Checks body size, origin, method, honeypot and required fields', async () => {
  const items = [
    [new Request('http://localhost/api/contact'), 405],
    [request(sample, { 'sec-fetch-site': 'cross-site' }), 403],
    [request(sample, { 'content-type': 'text/plain' }), 415],
    [request('z'.repeat(17000)), 413],
    [request('invalid json'), 400],
    ...[
      { name: '  ' },
      { email: 'a@b' },
      { name: 'name\nother' },
      { message: '  ' },
      { website: 'spam' },
      { message: 'a'.repeat(2501) },
    ].map((change) => [request({ ...sample, ...change }), 400]),
  ]
  for (const [req, code] of items) await check(await handleContact(req, 'bad', undefined), code)
})
test('Sixth submission from the same address is throttled', async () => {
  const send = async () => ({ accepted: [mailbox] })
  for (let i = 0; i < 6; i++)
    await check(await handleContact(request(), 'burst', key, send), i < 5 ? 200 : 429)
  await check(await handleContact(request(), 'new-ip', key, send), 200)
})
