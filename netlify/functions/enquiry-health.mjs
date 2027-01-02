import { database, json } from '../lib/enquiry-utils.mjs'

export default async (request) => {
  if (request.method !== 'GET') return json(405, { ok: false })
  const token = Netlify.env.get('ENQUIRY_HEALTH_TOKEN')
  if (!token) {
    console.error('Enquiry monitoring is not configured')
    return json(503, { ok: false })
  }
  if (request.headers.get('authorization') !== `Bearer ${token}`) return json(401, { ok: false })
  if (!Netlify.env.get('RESEND_API_KEY') || !Netlify.env.get('ENQUIRY_FROM_EMAIL') || !Netlify.env.get('ENQUIRY_TO_EMAIL')) {
    console.error('Enquiry email delivery is not configured')
    return json(503, { ok: false })
  }
  try {
    const response = await database('rpc/enquiry_health', { method: 'POST', body: '{}' })
    const healthy = await response.json()
    return json(healthy ? 200 : 503, { ok: healthy })
  } catch (error) {
    console.error('Enquiry health check failed', error)
    return json(503, { ok: false })
  }
}
