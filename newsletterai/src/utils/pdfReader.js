import * as pdfjs from 'pdfjs-dist'

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url,
).toString()

export async function extractTextFromPDF(file) {
  const arrayBuffer = await file.arrayBuffer()
  const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise

  const textPages = []
  for (let i = 1; i <= Math.min(pdf.numPages, 20); i++) {
    const page = await pdf.getPage(i)
    const content = await page.getTextContent()
    const pageText = content.items.map((item) => item.str).join(' ')
    textPages.push(pageText)
  }

  return textPages.join('\n\n').trim()
}

export async function fetchUrlContent(url) {
  const proxyUrl = `https://corsproxy.io/?url=${encodeURIComponent(url)}`
  const response = await fetch(proxyUrl)
  if (!response.ok) throw new Error(`Erreur lors de la récupération de l'URL`)
  const html = await response.text()

  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')

  // Remove script/style tags
  doc.querySelectorAll('script, style, nav, footer, header, aside').forEach((el) => el.remove())

  const text = doc.body?.innerText || doc.body?.textContent || ''
  return text.replace(/\s+/g, ' ').trim().slice(0, 8000)
}
