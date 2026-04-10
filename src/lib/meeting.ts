/**
 * Extract a meeting id from a pasted URL, path, or raw id string.
 */
export function parseMeetingId(input: string): string | null {
  const t = input.trim()
  if (!t) return null

  try {
    const href = t.includes("://")
      ? t
      : `https://local.invalid${t.startsWith("/") ? "" : "/"}${t}`
    const u = new URL(href)
    const match = u.pathname.match(/\/meeting\/([^/]+)/)
    if (match?.[1]) return decodeURIComponent(match[1])
  } catch {
    // fall through to raw id
  }

  if (/^[a-zA-Z0-9_-]+$/.test(t)) return t
  return null
}
