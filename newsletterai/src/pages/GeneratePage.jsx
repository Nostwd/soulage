import { useRef, useState } from 'react'
import { apiFetch } from '../utils/api'
import { useApp } from '../context/AppContext'
import { detectPlatform, extractFromUrl } from '../utils/contentExtractor'
import { extractTextFromPDF } from '../utils/pdfReader'
import { buildSystemPrompt, buildUserPrompt } from '../utils/promptBuilder'
import { getTheme, generateNewsletterHTML, AESTHETIC_STYLES, handleFor } from '../utils/themes'
import NewsletterPreview from '../components/NewsletterPreview'
import Mascot from '../components/Mascot'

const VOICE_TONES = [
  { id: 'ami proche',  label: 'Proche'       },
  { id: 'mentor',      label: 'Mentor'       },
  { id: 'expert',      label: 'Expert'       },
  { id: 'provocateur', label: 'Franc-tireur' },
]

// Source type icons as inline SVG
const SOURCE_ICONS = {
  text: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  url: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  ),
  pdf: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  youtube: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  instagram: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  twitter: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  threads: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.781 3.631 2.695 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291 1.07-.062 2.073-.014 3.02.142-.126-.742-.375-1.332-.74-1.752-.5-.575-1.272-.868-2.297-.876h-.027c-.824 0-1.942.227-2.656 1.288L7.844 7.926c.953-1.418 2.502-2.198 4.368-2.198h.04c3.124.02 4.985 1.953 5.169 5.326.105.045.207.092.307.141 1.4.659 2.426 1.658 2.967 2.89.752 1.719.836 4.218-1.275 6.286C15.776 22.83 13.654 23.98 12.186 24z"/>
    </svg>
  ),
}

const SOURCE_TYPES = [
  { id: 'text',      label: 'Texte' },
  { id: 'url',       label: 'URL' },
  { id: 'pdf',       label: 'PDF' },
  { id: 'youtube',   label: 'YouTube' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'linkedin',  label: 'LinkedIn' },
  { id: 'twitter',   label: 'X' },
  { id: 'threads',   label: 'Threads' },
]

// Plateformes à mur de connexion → l'extraction texte est peu fiable :
// on propose une capture d'écran lue par Claude (vision).
const VISION_PLATFORMS = ['instagram', 'tiktok', 'twitter', 'threads']

const LENGTH_OPTIONS = [
  { id: 'court', label: 'Court' },
  { id: 'moyen', label: 'Moyen' },
  { id: 'long',  label: 'Long' },
]

const FORMAT_OPTIONS = [
  { id: 'édito perso',     label: 'Édito perso' },
  { id: 'résumé',          label: 'Résumé' },
  { id: 'revue de presse', label: 'Revue de presse' },
]

export default function GeneratePage() {
  const { settings, updateSettings, addToHistory, setPage, templates, addTemplate, removeTemplate } = useApp()
  const fileRef = useRef(null)
  const shotRef = useRef(null)

  const [sourceType, setSourceType] = useState('text')
  const [urlInput, setUrlInput] = useState('')
  const [textContent, setTextContent] = useState('')
  const [extractedContent, setExtractedContent] = useState('')
  const [pdfName, setPdfName] = useState('')
  const [screenshot, setScreenshot] = useState(null) // { data, mediaType, preview }

  const [style, setStyle] = useState(settings.aestheticStyle || 'Clean Minimal')
  const [tone, setTone] = useState(settings.voiceTone || 'ami proche')
  const [length, setLength] = useState('moyen')
  const [format, setFormat] = useState('édito perso')

  const [status, setStatus] = useState('idle') // idle | extracting | generating | done | error
  const [newsletter, setNewsletter] = useState(null)
  const [html, setHtml] = useState('')
  const [error, setError] = useState('')


  function handleUrlChange(val) {
    setUrlInput(val)
    const platform = detectPlatform(val)
    if (platform !== 'url' && ['youtube', 'instagram', 'linkedin', 'tiktok', 'twitter'].includes(platform)) {
      setSourceType(platform)
    } else if (val.startsWith('http')) {
      setSourceType('url')
    }
    setExtractedContent('')
  }

  async function handlePdf(e) {
    const file = e.target.files[0]
    if (!file) return
    setStatus('extracting')
    setError('')
    try {
      const text = await extractTextFromPDF(file)
      setPdfName(file.name)
      setExtractedContent(text)
      setStatus('idle')
    } catch {
      setError('Impossible de lire ce PDF.')
      setStatus('idle')
    }
  }

  function handleScreenshot(e) {
    const file = e.target.files[0]
    if (!file) return
    if (!file.type.startsWith('image/')) { setError('Choisis un fichier image (capture d’écran).'); return }
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = String(reader.result)
      const b64 = dataUrl.split(',')[1] || ''
      const mediaType = (dataUrl.match(/^data:(.*?);/)?.[1]) || file.type || 'image/png'
      setScreenshot({ data: b64, mediaType, preview: dataUrl })
      setError('')
    }
    reader.readAsDataURL(file)
  }

  async function handleExtractUrl() {
    if (!urlInput.trim()) return
    setStatus('extracting')
    setError('')
    setExtractedContent('')
    try {
      const text = await extractFromUrl(urlInput.trim())
      setExtractedContent(text)
      setStatus('idle')
    } catch (err) {
      if (err.code === 'EXTRACTION_EMPTY') {
        if (sourceType === 'instagram' || sourceType === 'tiktok') {
          const platform = sourceType === 'instagram' ? 'Instagram' : 'TikTok'
          setError(`${platform} bloque l'extraction automatique des posts (mur de connexion). Copie la légende du post et colle-la dans l'onglet « Texte ».`)
        } else {
          setError("Aucun contenu lisible trouvé sur cette page. Copie le texte et colle-le dans l'onglet « Texte ».")
        }
      } else {
        setError("Extraction impossible. Certains sites bloquent l'accès. Copie le texte manuellement dans l'onglet « Texte ».")
      }
      setStatus('idle')
    }
  }

  async function generate({ variation = false } = {}) {
    const content = sourceType === 'text' ? textContent : extractedContent
    const hasShot = !!screenshot
    if (!content.trim() && !hasShot) {
      setError('Ajoute du contenu (ou une capture d’écran) avant de générer.')
      return
    }

    setStatus('generating')
    setError('')
    setNewsletter(null)
    setHtml('')

    try {
      const data = await apiFetch('/api/generate', {
        method: 'POST',
        body: JSON.stringify({
          systemPrompt: buildSystemPrompt(settings, { style, tone, length, format }),
          userPrompt: buildUserPrompt({ type: sourceType, content }, { variation, hasImage: hasShot }),
          ...(hasShot ? { image: { mediaType: screenshot.mediaType, data: screenshot.data } } : {}),
        }),
      })

      const raw = data.content || ''
      const jsonStr = raw.replace(/^```json\n?/, '').replace(/\n?```$/, '').trim()
      const parsed = JSON.parse(jsonStr)

      const theme = getTheme(style)
      const brand = {
        primaryColor: settings.primaryColor,
        secondaryColor: settings.secondaryColor,
        font: settings.font,
        logoUrl: settings.logoUrl,
      }
      const source = {
        type: sourceType,
        url: sourceType === 'text' || sourceType === 'pdf' ? '' : urlInput.trim(),
        excerpt: content.slice(0, 320),
        handle: handleFor(sourceType, settings),
      }
      const generatedHtml = generateNewsletterHTML(parsed, theme, brand, settings, source)

      setNewsletter(parsed)
      setHtml(generatedHtml)
      setStatus('done')

      addToHistory({
        id: Date.now(),
        date: new Date().toISOString(),
        subject: parsed.subject,
        style,
        html: generatedHtml,
      })
    } catch (err) {
      setError(
        err instanceof SyntaxError ? 'Erreur de format. Relancez la génération.'
          : err.message || 'Une erreur est survenue.'
      )
      setStatus('idle')
    }
  }

  function reset() {
    setStatus('idle')
    setNewsletter(null)
    setHtml('')
    setError('')
    setTextContent('')
    setExtractedContent('')
    setUrlInput('')
    setPdfName('')
    setScreenshot(null)
    setSourceType('text')
  }

  function applyTemplate(id) {
    const tpl = templates.find((t) => String(t.id) === String(id))
    if (!tpl) return
    setStyle(tpl.style)
    setTone(tpl.tone)
    setLength(tpl.length)
    setFormat(tpl.format)
    if (tpl.sections) {
      updateSettings({ sections: tpl.sections, defaultCTA: tpl.defaultCTA ?? settings.defaultCTA })
    }
  }

  function saveTemplate() {
    const name = window.prompt('Nom du template (ex. « Digest hebdo », « Édito long »)')
    if (!name || !name.trim()) return
    addTemplate({ name: name.trim(), style, tone, length, format, sections: settings.sections, defaultCTA: settings.defaultCTA })
  }

  const isLoading = status === 'extracting' || status === 'generating'
  const sourceContent = sourceType === 'text' ? textContent : extractedContent
  const canGenerate = (sourceContent.trim().length > 10 || !!screenshot) && !isLoading

  // La mascotte réagit au statut
  const mascotMood = status === 'generating' || status === 'extracting' ? 'think'
    : status === 'done' ? 'wow'
    : 'happy'
  const headerCopy = status === 'generating' ? { title: 'Je rédige…', sub: 'Soulage écrit ta newsletter, deux secondes.' }
    : status === 'extracting' ? { title: 'Je lis ta source…', sub: 'J’en extrais l’essentiel.' }
    : status === 'done' ? { title: 'Et voilà !', sub: 'Ta newsletter est prête. Relis, ajuste, exporte.' }
    : { title: 'Nouvelle newsletter', sub: 'Choisis une source, ajuste le style et rédige.' }


  return (
    <div className="max-w-2xl mx-auto px-6 py-8 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Mascot mood={mascotMood} className="w-12 h-12 flex-shrink-0 transition-transform" />
          <div>
            <h1 className="text-2xl font-semibold text-stone-900">{headerCopy.title}</h1>
            <p className="text-sm text-stone-500 mt-0.5">{headerCopy.sub}</p>
          </div>
        </div>
        {status === 'done' && (
          <button onClick={reset} className="btn btn-ghost text-sm">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Nouvelle
          </button>
        )}
      </div>


      {status !== 'done' && (
        <>
          {/* Source type icons */}
          <div className="card p-4 space-y-4">
            <p className="label">Source</p>
            <div className="grid grid-cols-4 gap-2">
              {SOURCE_TYPES.map((s) => (
                <button
                  key={s.id}
                  onClick={() => { setSourceType(s.id); setExtractedContent(''); setUrlInput(''); setScreenshot(null); setError('') }}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all ${
                    sourceType === s.id
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-white text-stone-500 hover:border-stone-400 hover:text-stone-700'
                  }`}
                >
                  {SOURCE_ICONS[s.id] || SOURCE_ICONS.url}
                  <span className="text-xs font-medium">{s.label}</span>
                </button>
              ))}
            </div>

            {/* Input area */}
            <div className="space-y-2">
              {sourceType === 'text' && (
                <textarea
                  className="field resize-none min-h-36"
                  placeholder="Décrivez votre sujet, collez un article, des notes ou des idées en vrac…"
                  value={textContent}
                  onChange={e => setTextContent(e.target.value)}
                />
              )}

              {['url', 'youtube', 'instagram', 'linkedin', 'tiktok', 'twitter', 'threads'].includes(sourceType) && (
                <>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      className="field"
                      placeholder={
                        sourceType === 'youtube' ? 'https://youtube.com/watch?v=…'
                        : sourceType === 'instagram' ? 'https://instagram.com/p/…'
                        : sourceType === 'linkedin' ? 'https://linkedin.com/posts/…'
                        : sourceType === 'twitter' ? 'https://x.com/…'
                        : sourceType === 'threads' ? 'https://threads.com/@…'
                        : 'https://…'
                      }
                      value={urlInput}
                      onChange={e => handleUrlChange(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleExtractUrl()}
                    />
                    <button
                      onClick={handleExtractUrl}
                      disabled={!urlInput.trim() || status === 'extracting'}
                      className="btn btn-dark whitespace-nowrap flex-shrink-0"
                    >
                      {status === 'extracting'
                        ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        : 'Extraire'}
                    </button>
                  </div>

                  {/* Capture d'écran (vision) — pour les réseaux à mur de connexion */}
                  {VISION_PLATFORMS.includes(sourceType) && (
                    <div className="space-y-2 pt-1">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 border-t border-stone-100" />
                        <span className="text-[11px] uppercase tracking-wide text-stone-400 font-medium">ou, plus fiable</span>
                        <div className="flex-1 border-t border-stone-100" />
                      </div>
                      {screenshot ? (
                        <div className="flex items-center gap-3 border border-stone-200 rounded-xl p-2.5">
                          <img src={screenshot.preview} alt="Capture du post" className="w-12 h-12 rounded-lg object-cover border border-stone-200" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-stone-700">Capture ajoutée</p>
                            <p className="text-xs text-stone-400">Soulage lira le post directement depuis l’image</p>
                          </div>
                          <button onClick={() => setScreenshot(null)} className="text-stone-400 hover:text-stone-700 p-1" title="Retirer">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => shotRef.current?.click()}
                          className="w-full border border-stone-200 border-dashed rounded-xl px-4 py-5 text-center hover:bg-stone-50 hover:border-stone-300 transition-colors"
                        >
                          <p className="text-sm font-medium text-stone-600">📸 Ajoute une capture d’écran du post</p>
                          <p className="text-xs text-stone-400 mt-0.5">Recommandé — fonctionne même sans légende</p>
                        </button>
                      )}
                      <input ref={shotRef} type="file" accept="image/*" className="hidden" onChange={handleScreenshot} />
                    </div>
                  )}

                  {extractedContent && (
                    <div className="flex items-center gap-2 text-xs text-stone-500 bg-stone-50 border border-stone-200 rounded-lg px-3 py-2">
                      <svg className="w-3.5 h-3.5 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {extractedContent.length.toLocaleString()} caractères extraits
                    </div>
                  )}
                </>
              )}

              {sourceType === 'pdf' && (
                <>
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="w-full border border-stone-200 border-dashed rounded-xl px-4 py-6 text-center hover:bg-stone-50 hover:border-stone-300 transition-colors"
                  >
                    {status === 'extracting' ? (
                      <div className="space-y-2">
                        <div className="w-5 h-5 border-2 border-stone-300 border-t-stone-600 rounded-full animate-spin mx-auto" />
                        <p className="text-sm text-stone-500">Lecture…</p>
                      </div>
                    ) : pdfName ? (
                      <div>
                        <p className="text-sm font-medium text-stone-700">{pdfName}</p>
                        <p className="text-xs text-stone-400 mt-1">{extractedContent.length.toLocaleString()} caractères · Cliquer pour changer</p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm text-stone-500">Sélectionner un fichier PDF</p>
                        <p className="text-xs text-stone-400 mt-0.5">20 pages max</p>
                      </div>
                    )}
                  </button>
                  <input ref={fileRef} type="file" accept=".pdf" className="hidden" onChange={handlePdf} />
                </>
              )}
            </div>
          </div>

          {/* Style + Tone + Length + Format overrides */}
          <div className="card p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="label">Options</p>
              <button onClick={saveTemplate} className="btn btn-ghost text-xs py-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h7l5 5v9a2 2 0 01-2 2H7a2 2 0 01-2-2V5z M9 3v4h6 M9 21v-6h6v6" />
                </svg>
                Enregistrer le template
              </button>
            </div>

            {/* Saved templates */}
            {templates.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-xs text-stone-500">Templates enregistrés</p>
                <div className="flex flex-wrap gap-2">
                  {templates.map(t => (
                    <span key={t.id} className="inline-flex items-center gap-1.5 pl-3 pr-1.5 py-1 rounded-full border border-stone-200 bg-white text-xs text-stone-600">
                      <button onClick={() => applyTemplate(t.id)} className="font-medium hover:text-stone-900">{t.name}</button>
                      <button onClick={() => removeTemplate(t.id)} className="w-4 h-4 flex items-center justify-center rounded-full text-stone-300 hover:text-red-500 hover:bg-red-50" title="Supprimer">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <p className="text-xs text-stone-500">Style</p>
                <select
                  className="field text-sm"
                  value={style}
                  onChange={e => setStyle(e.target.value)}
                >
                  {AESTHETIC_STYLES.map(s => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs text-stone-500">Ton</p>
                <select
                  className="field text-sm"
                  value={tone}
                  onChange={e => setTone(e.target.value)}
                >
                  {VOICE_TONES.map(t => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs text-stone-500">Longueur</p>
                <select
                  className="field text-sm"
                  value={length}
                  onChange={e => setLength(e.target.value)}
                >
                  {LENGTH_OPTIONS.map(l => (
                    <option key={l.id} value={l.id}>{l.label}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs text-stone-500">Type</p>
                <select
                  className="field text-sm"
                  value={format}
                  onChange={e => setFormat(e.target.value)}
                >
                  {FORMAT_OPTIONS.map(f => (
                    <option key={f.id} value={f.id}>{f.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">{error}</p>
          )}

          {/* Generate CTA */}
          <div className="flex justify-end">
            <button
              onClick={() => generate()}
              disabled={!canGenerate}
              className="btn btn-dark"
            >
              {status === 'generating' ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Rédaction…
                </>
              ) : (
                <>
                  Rédiger la newsletter
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </>
      )}

      {/* Result */}
      {status === 'done' && html && (
        <>
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>{style} · {tone} · {length} · {format}</span>
            <div className="flex items-center gap-1.5">
              <button onClick={() => generate()} className="btn btn-ghost py-1.5 text-xs" title="Relancer avec les mêmes réglages">
                Regénérer
              </button>
              <button onClick={() => generate({ variation: true })} className="btn btn-ghost py-1.5 text-xs" title="Relancer avec un angle différent">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Une autre version
              </button>
            </div>
          </div>
          <NewsletterPreview html={html} newsletter={newsletter} />
        </>
      )}
    </div>
  )
}
