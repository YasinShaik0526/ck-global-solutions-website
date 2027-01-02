import { database, json } from '../lib/enquiry-utils.mjs'

const limits = { name: 100, email: 200, phone: 40, contactMethod: 20, service: 100, product: 100, message: 2000 }

export default async (request) => {
  if (request.method !== 'POST') return json(405, { success: false })
  let body
  try {
    const text = await request.text()
    if (text.length > 10000) return json(413, { success: false })
    body = JSON.parse(text)
  } catch {
    return json(400, { success: false })
  }

  if (!body || typeof body !== 'object' || Array.isArray(body) || body.consent !== true) {
    return json(400, { success: false })
  }
  const fields = {}
  for (const [field, limit] of Object.entries(limits)) {
    if (typeof body[field] !== 'string' || body[field].length > limit) return json(400, { success: false })
    fields[field] = body[field].trim()
  }
  if (!fields.name || !fields.message || !fields.service ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) ||
      !['email', 'phone', 'whatsapp'].includes(fields.contactMethod)) {
    return json(400, { success: false })
  }
  if (body.website) return json(400, { success: false })

  try {
    await database('enquiries', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({
        name: fields.name, email: fields.email, phone: fields.phone,
        contact_method: fields.contactMethod, service: fields.service,
        product: fields.product, message: fields.message,
      }),
    })
    return json(201, { success: true })
  } catch (error) {
    console.error('Could not save enquiry', error)
    return json(503, { success: false })
  }
}

export const config = { path: '/api/enquiry', rateLimit: { windowLimit: 5, windowSize: 60 } }
