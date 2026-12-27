// The pilot code for the auto voice. It is kept in this browser, and sent to the
// voice function as a cookie. A link that ends in #code=... fills it in. The part
// after # is not sent to any server.
export const isCode = (code) => /^[\w-]{6,64}$/.test(code);

export function savedCode() {
  try { return localStorage.pilotCode ?? ''; } catch { return ''; }
}

export function useCode(code) {
  try { localStorage.pilotCode = code; } catch { /* only for this visit */ }
  document.cookie = `pilot=${code}; path=/api; max-age=${code ? 2592000 : 0}; samesite=strict${location.protocol === 'https:' ? '; secure' : ''}`;
}

const [, linked] = /^#code=([\w-]+)$/.exec(location.hash) ?? [];
if (linked) {
  if (isCode(linked)) useCode(linked);
  history.replaceState(null, '', location.pathname + location.search); // not in screenshots or bookmarks
} else if (savedCode()) useCode(savedCode()); // the cookie ends after 30 days
