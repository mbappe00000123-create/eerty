import { getStore } from '@netlify/blobs';
export default async (request, context) => {
  const store = getStore('elite-european-efootball-s04');
  if (request.method === 'GET') {
    const data = await store.get('tournament', { type: 'json' });
    return Response.json(data ?? {}, { headers: { 'Cache-Control': 'no-store' } });
  }
  if (request.method === 'POST') {
    const data = await request.json();
    if (!data || !Array.isArray(data.clubs) || !Array.isArray(data.fixtures)) return new Response('Invalid tournament payload', { status: 400 });
    await store.setJSON('tournament', data);
    return Response.json({ ok: true });
  }
  return new Response('Method not allowed', { status: 405 });
};
export const config = { path: '/.netlify/functions/data' };
