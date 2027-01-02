export function config() {
  const url = Netlify.env.get('SUPABASE_URL')
  const key = Netlify.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!url || !key) throw new Error('Supabase enquiry storage is not configured')
  return { url: url.replace(/\/$/, ''), key }
}

export async function database(path, options = {}) {
  const { url, key } = config()
  const response = await fetch(`${url}/rest/v1/${path}`, {
    ...options,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...options.headers,
    },
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Enquiry database request failed (${response.status})`)
  return response
}

export function json(status, body) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}
