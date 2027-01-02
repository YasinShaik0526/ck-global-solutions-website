import { database } from '../lib/enquiry-utils.mjs'

export default async () => {
  const apiKey = Netlify.env.get('RESEND_API_KEY')
  const from = Netlify.env.get('ENQUIRY_FROM_EMAIL')
  const to = Netlify.env.get('ENQUIRY_TO_EMAIL')
  if (!apiKey || !from || !to) throw new Error('Enquiry email delivery is not configured')

  const claimed = await database('rpc/claim_enquiry', { method: 'POST', body: '{}' })
  const [enquiry] = await claimed.json()
  if (!enquiry) return

  let deliveryError
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `enquiry/${enquiry.id}`,
      },
      body: JSON.stringify({
        from, to: [to], reply_to: enquiry.email,
        subject: `New website enquiry: ${enquiry.service}`.replace(/[\r\n]/g, ' '),
        text: `Name: ${enquiry.name}\nEmail: ${enquiry.email}\nPhone: ${enquiry.phone}\nPreferred contact: ${enquiry.contact_method}\nService: ${enquiry.service}\nProduct: ${enquiry.product}\n\n${enquiry.message}`,
      }),
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) throw new Error(`Email provider rejected enquiry (${response.status})`)
  } catch (error) {
    deliveryError = error
  }

  if (deliveryError) console.error('Enquiry email attempt failed', deliveryError)
  await database('rpc/finish_enquiry_attempt', {
    method: 'POST',
    body: JSON.stringify({ enquiry_id: enquiry.id, lease_id: enquiry.lease_id, sent: !deliveryError }),
  })
}

export const config = { schedule: '* * * * *' }
