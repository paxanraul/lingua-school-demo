import { consult } from '../../server/rag.js'

export const config = {
  path: '/api/chat',
  rateLimit: { windowLimit: 12, windowSize: 60, aggregateBy: ['ip'] },
}
export default async function handle(request) {
  const key = process.env.DEEPSEEK_API_KEY
  const reply = (value, status = 200) =>
    Response.json(value, { status, headers: { 'Cache-Control': 'no-store' } })
  if (request.method === 'GET') return reply({ enabled: Boolean(key) })
  if (request.method !== 'POST') return reply({}, 405)
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({}, 415)
  if (Number(request.headers.get('content-length')) > 4096) return reply({}, 413)
  const body = await request.json().catch(() => null)
  if (typeof body?.question !== 'string' || !body.question.trim() || body.question.length > 400)
    return reply({}, 400)
  try {
    return reply(await consult(body.question.trim(), key))
  } catch (error) {
    if (!key) return reply({}, 503)
    console.warn(/^Provider \d+$/.test(error.message) ? error.message : 'Chat unavailable')
    return reply({}, 502)
  }
}
