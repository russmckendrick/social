// Vite's static preview can return the SPA shell for a missing proxy route.
export async function fetchWithProxyFallback(url: string, signal?: AbortSignal, view?: 'shelf') {
  const params = new URLSearchParams({ url });
  if (view) {
    params.set('view', view);
    // Older shelf responses omitted membership metadata and cannot be filtered locally.
    params.set('v', '2');
  }
  const proxy = await fetch(`/api/proxy?${params}`, { signal }).catch(() => null);
  if (proxy?.ok && !proxy.headers.get('content-type')?.includes('text/html')) return proxy;
  signal?.throwIfAborted();
  return fetch(url, { signal });
}
