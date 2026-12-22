import { getShelf } from '../src/utils/collection';

const allowedHosts = new Set([
  'www.russ.fm',
  'russ.fm',
  'www.russ.foo',
  'russ.foo',
  'www.russ.cloud',
  'russ.cloud',
]);
const cors = { 'Access-Control-Allow-Origin': '*' };

export async function proxy(requestUrl: URL): Promise<Response> {
  const url = requestUrl.searchParams.get('url');
  if (!url || !URL.canParse(url))
    return Response.json({ error: 'Missing or invalid url' }, { status: 400, headers: cors });
  const target = new URL(url);
  if (target.protocol !== 'https:' || !allowedHosts.has(target.hostname)) {
    return Response.json({ error: 'Domain not allowed' }, { status: 403, headers: cors });
  }

  try {
    const upstream = await fetch(target, { headers: { 'User-Agent': 'Russ Social Proxy/1.0' } });
    if (!upstream.ok) throw new Error(`HTTP ${upstream.status}`);
    if (requestUrl.searchParams.get('view') === 'shelf') {
      const shelf = getShelf(await upstream.json());
      return Response.json(shelf, { headers: { ...cors, 'Cache-Control': 'public, max-age=300' } });
    }
    return new Response(upstream.body, {
      headers: {
        ...cors,
        'Content-Type': upstream.headers.get('content-type') || 'application/octet-stream',
      },
    });
  } catch (error) {
    console.error('Proxy error:', error);
    return Response.json({ error: 'Failed to fetch data' }, { status: 502, headers: cors });
  }
}
