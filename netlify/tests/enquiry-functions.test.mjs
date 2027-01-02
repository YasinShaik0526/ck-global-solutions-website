import { afterEach, test } from 'node:test'
import assert from 'node:assert/strict'
import submit from '../functions/enquiry.mjs'
import deliver from '../functions/enquiry-delivery.mjs'
import health from '../functions/enquiry-health.mjs'

const originalFetch = globalThis.fetch
const env = {
  SUPABASE_URL: 'https://database.example',
  SUPABASE_SERVICE_ROLE_KEY: 'test-key',
  RESEND_API_KEY: 'test-key',
  ENQUIRY_FROM_EMAIL: 'sender@example.com',
  ENQUIRY_TO_EMAIL: 'recipient@example.com',
  ENQUIRY_HEALTH_TOKEN: 'test-token',
}
globalThis.Netlify = { env: { get: (name) => env[name] } }
afterEach(() => { globalThis.fetch = originalFetch })

const enquiry = { name: 'Test User', email: 'test@example.com', phone: '', contactMethod: 'email', service: 'general', product: '', message: 'Hello', consent: true, website: '' }
const request = (body) => new Request('https://example.com/api/enquiry', { method: 'POST', body: JSON.stringify(body) })

test('submission confirms receipt only after durable storage succeeds', async () => {
  let stored
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://database.example/rest/v1/enquiries')
    stored = JSON.parse(options.body)
    return new Response(null, { status: 201 })
  }
  const response = await submit(request(enquiry))
  assert.equal(response.status, 201)
  assert.equal(stored.message, 'Hello')
  assert.equal(stored.contact_method, 'email')

  globalThis.fetch = async () => new Response(null, { status: 503 })
  assert.equal((await submit(request(enquiry))).status, 503)
})

test('submission rejects missing consent, invalid fields, and honeypot input', async () => {
  globalThis.fetch = async () => { throw new Error('Invalid input must not reach storage') }
  for (const body of [
    { ...enquiry, consent: false },
    { ...enquiry, email: 'invalid' },
    { ...enquiry, message: 'x'.repeat(2001) },
    { ...enquiry, website: 'spam' },
  ]) assert.equal((await submit(request(body))).status, 400)
})

test('delivery marks accepted emails sent and schedules rejected emails for retry', async () => {
  for (const status of [200, 503]) {
    const calls = []
    globalThis.fetch = async (url, options) => {
      calls.push({ url, options })
      if (url.endsWith('/rpc/claim_enquiry')) return Response.json([{ ...enquiry, contact_method: 'email', id: 'id-1', lease_id: 'lease-1' }])
      if (url === 'https://api.resend.com/emails') return new Response('{}', { status })
      if (url.endsWith('/rpc/finish_enquiry_attempt')) return new Response(null, { status: 204 })
      throw new Error(`Unexpected request: ${url}`)
    }
    await deliver()
    const finish = JSON.parse(calls.at(-1).options.body)
    assert.deepEqual(finish, { enquiry_id: 'id-1', lease_id: 'lease-1', sent: status === 200 })
    assert.equal(calls[1].options.headers['Idempotency-Key'], 'enquiry/id-1')
  }
})

test('health endpoint requires authentication and reports pending failures', async () => {
  assert.equal((await health(new Request('https://example.com'))).status, 401)
  const authorized = () => new Request('https://example.com', { headers: { Authorization: 'Bearer test-token' } })
  globalThis.fetch = async () => Response.json(false)
  assert.equal((await health(authorized())).status, 503)
  globalThis.fetch = async () => Response.json(true)
  assert.equal((await health(authorized())).status, 200)
})
