import { catalogResponse } from '../server/catalog.js';
export default function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const { status, body } = catalogResponse(new URL(req.url, 'https://localhost').searchParams);
  res.setHeader('Cache-Control', 'public, max-age=300');
  return req.method === 'HEAD' ? res.status(status).end() : res.status(status).json(body);
}
