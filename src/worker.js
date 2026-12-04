/**
 * Entry Worker for urdaibayc.com (hub).
 *
 * - Redirects www.urdaibayc.com -> https://urdaibayc.com (301)
 * - Redirects /about -> https://me.urdaibayc.com/ (302)
 * - Reserves /.well-known/matrix/* for Phase 5 when MATRIX_HOMESERVER is set
 * - Serves static assets from ./public via ASSETS
 */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isLocal =
      url.hostname === 'localhost' ||
      url.hostname === '127.0.0.1' ||
      url.hostname === '[::1]';

    if (env.WWW_HOST && env.APEX_HOST && url.hostname === env.WWW_HOST) {
      url.protocol = 'https:';
      url.hostname = env.APEX_HOST;
      return Response.redirect(url.toString(), 301);
    }

    const cfVisitor = request.headers.get('cf-visitor') || '';
    if (!isLocal && url.protocol === 'http:' && cfVisitor.includes('"http"')) {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === '/about' || url.pathname === '/about/') {
      const target = env.PERSONAL_URL || 'https://me.urdaibayc.com/';
      return Response.redirect(target, 302);
    }

    if (env.MATRIX_HOMESERVER) {
      if (url.pathname === '/.well-known/matrix/server') {
        return Response.json(
          { 'm.server': `${env.MATRIX_HOMESERVER}:443` },
          { headers: { 'Access-Control-Allow-Origin': '*' } }
        );
      }
      if (url.pathname === '/.well-known/matrix/client') {
        return Response.json(
          { 'm.homeserver': { base_url: `https://${env.MATRIX_HOMESERVER}` } },
          { headers: { 'Access-Control-Allow-Origin': '*' } }
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
