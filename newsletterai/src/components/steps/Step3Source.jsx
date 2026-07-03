import { useRef, useState } from 'react'
import { extractTextFromPDF, fetchUrlContent } from '../../utils/pdfReader'

const SOURCE_TYPES = [
  { id: 'text', label: 'Texte',    desc: 'Sujet, notes, brouillon' },
  { id: 'url',  label: 'URL',      desc: 'Article ou page web' },
  { id: 'pdf',  label: 'PDF',      desc: 'Document à résumer' },
]

export default function Step3Source({ source, onChange, onNext, onBack }) {
  const fileRef = useRef(null)
  const [loadingPdf, setLoadingPdf] = useState(false)
  const [loadingUrl, setLoadingUrl] = useState(false)
  const [pdfName, setPdfName] = useState('')
  const [urlInput, setUrlInput] = useState('')
  const [error, setError] = useState('')

  async function handlePdf(e) {
    const file = e.target.files[0]
    if (!file) return
    setError('')
    setLoadingPdf(true)
    try {
      const text = await extractTextFromPDF(file)
      setPdfName(file.name)
      onChange({ type: 'pdf', content: text })
    } catch {
      setError("Impossible de lire ce fichier. Vérifiez qu'il s'agit d'un PDF valide.")
    } finally {
      setLoadingPdf(false)
    }
  }

  async function handleUrl() {
    if (!urlInput.trim()) return
    setError('')
    setLoadingUrl(true)
    try {
      const text = await fetchUrlContent(urlInput.trim())
      onChange({ type: 'url', content: text })
    } catch {
      setError("Impossible de récupérer cette page. Certains sites bloquent l'extraction. Copiez le texte manuellement.")
    } finally {
      setLoadingUrl(false)
    }
  }

  const canProceed = source.content.trim().length > 20

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-stone-900 mb-1">Votre contenu</h1>
        <p className="text-sm text-stone-500">Le sujet ou la matière première de votre newsletter.</p>
      </div>

      {/* Source type tabs */}
      <div className="card p-1 flex gap-1">
        {SOURCE_TYPES.map((t) => (
          <button
            key={t.id}
            onClick={() => onChange({ type: t.id, content: '' })}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
              source.type === t.id
                ? 'bg-stone-900 text-white'
                : 'text-stone-500 hover:text-stone-700 hover:bg-stone-50'
            }`}
          >
            {t.label}
            <span className={`block text-xs font-normal mt-0.5 ${source.type === t.id ? 'text-stone-400' : 'text-stone-400'}`}>
              {t.desc}
            </span>
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="card p-5 space-y-3">
        {source.type === 'text' && (
          <>
            <label className="label">Sujet ou contenu</label>
            <textarea
              className="field min-h-44 resize-none"
              placeholder="Décrivez votre sujet, collez un article, des notes ou des idées en vrac. Plus vous êtes précis, plus le résultat sera pertinent."
              value={source.content}
              onChange={(e) => onChange({ content: e.target.value })}
            />
            <p className="text-xs text-stone-400 text-right">{source.content.length} caractères</p>
          </>
        )}

        {source.type === 'url' && (
          <>
            <label className="label">Adresse de la page</label>
            <div className="flex gap-2">
              <input
                type="url"
                className="field"
                placeholder="https://…"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleUrl()}
              />
              <button
                onClick={handleUrl}
                disabled={loadingUrl || !urlInput.trim()}
                className="btn-dark whitespace-nowrap flex-shrink-0"
              >
                {loadingUrl
                  ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : 'Extraire'}
              </button>
            </div>
            {source.content && (
              <div className="flex items-start gap-2 text-xs text-stone-500 bg-stone-50 rounded-lg px-3 py-2.5 border border-stone-200">
                <svg className="w-3.5 h-3.5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {source.content.length} caractères extraits
              </div>
            )}
            <p className="text-xs text-stone-400">Extraction via proxy CORS — certains sites peuvent bloquer l'accès.</p>
          </>
        )}

        {source.type === 'pdf' && (
          <>
            <label className="label">Fichier PDF</label>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full border border-stone-200 border-dashed rounded-lg px-4 py-8 text-center hover:bg-stone-50 hover:border-stone-300 transition-colors"
            >
              {loadingPdf ? (
                <div className="space-y-2">
                  <div className="w-5 h-5 border-2 border-stone-300 border-t-stone-600 rounded-full animate-spin mx-auto" />
                  <p className="text-sm text-stone-500">Lecture en cours…</p>
                </div>
              ) : pdfName ? (
                <div>
                  <p className="text-sm font-medium text-stone-700">{pdfName}</p>
                  <p className="text-xs text-stone-400 mt-1">{source.content.length} caractères extraits · Cliquer pour changer</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-stone-500">Cliquer pour sélectionner un fichier</p>
                  <p className="text-xs text-stone-400 mt-1">PDF uniquement · 20 pages max</p>
                </div>
              )}
            </button>
            <input ref={fileRef} type="file" accept=".pdf" className="hidden" onChange={handlePdf} />
          </>
        )}

        {error && (
          <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
            {error}
          </p>
        )}
      </div>

      <div className="flex justify-between pt-2">
        <button onClick={onBack} className="btn-ghost">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Retour
        </button>
        <button onClick={onNext} disabled={!canProceed} className="btn-dark">
          Rédiger la newsletter
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}
