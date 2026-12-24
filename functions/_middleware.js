// One address for every page. Search engines and visitors on the bare domain or the
// pages.dev address go to www. Preview deployments keep their own address.
const HOST = 'www.primelinkaustralia.com.au';
const ALIASES = new Set(['primelinkaustralia.com.au', 'primelink-australia-website.pages.dev']);

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  // The form endpoint checks its own origin, so it is never redirected.
  if (!ALIASES.has(url.hostname) || url.pathname.startsWith('/api/')) return next();
  url.protocol = 'https:';
  url.hostname = HOST;
  url.port = '';
  return Response.redirect(url.toString(), 301);
}
