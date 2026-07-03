import { useEffect, useState } from 'react'
import Anthropic from '@anthropic-ai/sdk'
import { buildSystemPrompt, buildUserPrompt } from '../../utils/promptBuilder'
import { getTheme, generateNewsletterHTML } from '../../utils/themes'
import NewsletterPreview from '../NewsletterPreview'

export default function Step4Generate({ brand, style, source, onBack, onRestart }) {
  const [status, setStatus] = useState('idle')
  const [newsletter, setNewsletter] = useState(null)
  const [html, setHtml] = useState('')
  const [error, setError] = useState('')

  async function generate() {
    setStatus('loading')
    setError('')
    setNewsletter(null)
    setHtml('')

    try {
      const client = new Anthropic({ apiKey: brand.apiKey, dangerouslyAllowBrowser: true })
      const message = await client.messages.create({
        model: 'claude-sonnet-4-6',
        max_tokens: 2048,
        system: buildSystemPrompt(brand, style),
        messages: [{ role: 'user', content: buildUserPrompt(source) }],
      })

      const raw = message.content[0]?.text || ''
      const jsonStr = raw.replace(/^```json\n?/, '').replace(/\n?```$/, '').trim()
      const parsed = JSON.parse(jsonStr)

      const theme = getTheme(style)
      setNewsletter(parsed)
      setHtml(generateNewsletterHTML(parsed, theme, brand))
      setStatus('done')
    } catch (err) {
      setError(
        err.status === 401
          ? 'Clé API invalide. Vérifiez votre clé dans les paramètres Anthropic.'
          : err instanceof SyntaxError
          ? 'Erreur de format dans la réponse. Relancez la génération.'
          : err.message || 'Une erreur est survenue.'
      )
      setStatus('error')
    }
  }

  useEffect(() => { generate() }, [])

  const theme = getTheme(style)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900 mb-1">
            {status === 'loading' ? 'Rédaction en cours…' : status === 'done' ? 'Votre newsletter' : 'Résultat'}
          </h1>
          <p className="text-sm text-stone-500">
            {status === 'done'
              ? `${style} · ${brand.voiceTone} · ${brand.font}`
              : status === 'loading'
              ? 'Analyse du contenu et mise en forme…'
              : ' '}
          </p>
        </div>
      </div>

      {/* Loading */}
      {status === 'loading' && (
        <div className="card p-12 flex flex-col items-center gap-4 text-center">
          <div className="w-6 h-6 border-2 border-stone-200 border-t-stone-700 rounded-full animate-spin" />
          <div>
            <p className="text-sm font-medium text-stone-700">Rédaction en cours</p>
            <p className="text-xs text-stone-400 mt-1">
              Style {style} · {brand.voiceTone}
            </p>
          </div>
        </div>
      )}

      {/* Error */}
      {status === 'error' && (
        <div className="card p-8 text-center space-y-4">
          <p className="text-sm text-stone-700">{error}</p>
          <button onClick={generate} className="btn-dark mx-auto">
            Réessayer
          </button>
        </div>
      )}

      {/* Result */}
      {status === 'done' && html && (
        <NewsletterPreview html={html} newsletter={newsletter} theme={theme} />
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-2 border-t border-stone-200">
        <button onClick={onBack} disabled={status === 'loading'} className="btn-ghost">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Modifier le contenu
        </button>
        <div className="flex gap-2">
          {status === 'done' && (
            <button onClick={generate} className="btn-ghost">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Regénérer
            </button>
          )}
          <button onClick={onRestart} className="btn-ghost">
            Nouvelle newsletter
          </button>
        </div>
      </div>
    </div>
  )
}
