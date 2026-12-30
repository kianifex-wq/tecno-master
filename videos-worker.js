// Solo atiende /my-gym-crush/video/*: entrega los videos por partes (Range), como pide el iPhone. El resto del sitio son archivos fijos.
export default {
  async fetch(req, env) {
    const h = new Headers(req.headers), rango = h.get('range'); h.delete('range'); h.delete('if-range'); if (rango) { h.delete('if-none-match'); h.delete('if-modified-since'); }
    const r = await env.ASSETS.fetch(new Request(req.url, { method: req.method, headers: h }));
    if (r.status !== 200 || !(r.headers.get('content-type') || '').startsWith('video/')) return r;
    const s = new Headers(r.headers); s.set('accept-ranges', 'bytes'); s.set('cache-control', 'public, max-age=86400');
    const m = /^bytes=(\d*)-(\d*)$/.exec(rango || '');
    if (!m || (!m[1] && !m[2]) || req.method !== 'GET') return new Response(r.body, { status: 200, headers: s });
    const b = await r.arrayBuffer(), n = b.byteLength, a = m[1] ? +m[1] : Math.max(0, n - +m[2]), z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
    if (a > z || a >= n) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${n}` } });
    s.set('content-range', `bytes ${a}-${z}/${n}`); s.set('content-length', String(z - a + 1)); s.delete('content-encoding');
    return new Response(b.slice(a, z + 1), { status: 206, headers: s });
  }
};
