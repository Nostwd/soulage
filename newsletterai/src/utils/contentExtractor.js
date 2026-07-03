export const PLATFORMS = {
  youtube:   { label: 'YouTube',   color: '#FF0000' },
  instagram: { label: 'Instagram', color: '#E1306C' },
  linkedin:  { label: 'LinkedIn',  color: '#0A66C2' },
  tiktok:    { label: 'TikTok',    color: '#010101' },
  twitter:   { label: 'X',         color: '#000000' },
  threads:   { label: 'Threads',   color: '#000000' },
  url:       { label: 'URL',       color: '#6b7280' },
  text:      { label: 'Texte',     color: '#1a1917' },
  pdf:       { label: 'PDF',       color: '#DC2626' },
}

export function detectPlatform(url) {
  if (!url) return 'url'
  const u = url.toLowerCase()
  if (/youtube\.com\/watch|youtu\.be\//.test(u)) return 'youtube'
  if (/instagram\.com\/(p|reel|tv|stories)/.test(u)) return 'instagram'
  if (/linkedin\.com\/(posts|pulse|in\/|feed\/update)/.test(u)) return 'linkedin'
  if (/tiktok\.com\/@/.test(u)) return 'tiktok'
  if (/threads\.(net|com)\//.test(u)) return 'threads'
  if (/twitter\.com\/|x\.com\//.test(u)) return 'twitter'
  return 'url'
}

export async function extractFromUrl(url) {
  const jinaUrl = `https://r.jina.ai/${url}`
  const res = await fetch(jinaUrl, {
    headers: { Accept: 'text/plain', 'X-Return-Format': 'text' },
  })
  if (!res.ok) throw new Error(`Erreur ${res.status} lors de l'extraction`)
  const text = await res.text()
  const cleaned = text.trim()

  // Détecte une extraction vide / mur de connexion (fréquent sur Instagram, TikTok) :
  // jina renvoie alors juste l'en-tête + "undefined" et aucun vrai contenu.
  const body = cleaned
    .replace(/^Title:.*$/im, '')
    .replace(/^URL Source:.*$/im, '')
    .replace(/^Markdown Content:\s*/im, '')
    .replace(/\bundefined\b/gi, '')
    .trim()
  if (body.length < 40) {
    const e = new Error('EXTRACTION_EMPTY')
    e.code = 'EXTRACTION_EMPTY'
    throw e
  }

  return cleaned.slice(0, 12000)
}
