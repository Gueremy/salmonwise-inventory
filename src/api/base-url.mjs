/** A public API origin, never credentials. Explicit loopback supports local E2E. */
export function resolveApiBase(raw, production = false) {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (!value) {
    if (production) throw new Error('Configura VITE_API_BASE_URL antes de compilar la demo.');
    return 'http://localhost:8000';
  }
  let url;
  try { url = new URL(value); } catch { throw new Error('VITE_API_BASE_URL debe ser una URL absoluta.'); }
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
    throw new Error('La API requiere HTTPS; HTTP solo se permite en loopback para desarrollo y pruebas.');
  }
  if (url.username || url.password || url.search || url.hash || url.pathname.replace(/\/$/, '')) {
    throw new Error('VITE_API_BASE_URL debe contener solo el origen, sin claves, ruta, consulta ni fragmento.');
  }
  return url.origin;
}
