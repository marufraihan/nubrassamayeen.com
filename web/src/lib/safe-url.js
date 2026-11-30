// Links typed into the CMS are put straight into the page. A link such as "javascript:..."
// would run code when clicked, so only allow kinds of link that cannot:
// web links, email, phone, and paths on this site.
const ALLOWED = ['https:', 'http:', 'mailto:', 'tel:']

export function safeUrl(url) {
  if (typeof url !== 'string') return undefined
  const u = url.trim()
  if (!u) return undefined
  if (/^(\/(?!\/)|#)/.test(u)) return u // "/about", "#pricing"
  try {
    if (ALLOWED.includes(new URL(u).protocol)) return u
  } catch {}
  return undefined
}
