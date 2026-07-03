import { useState } from 'react'

export default function NewsletterPreview({ html, newsletter }) {
  const [copied, setCopied] = useState(false)

  function copyHtml() {
    navigator.clipboard.writeText(html)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!html) return null

  return (
    <div className="space-y-3">
      {/* Meta + copy button */}
      <div className="flex items-center justify-between">
        {newsletter && (
          <div className="min-w-0">
            <p className="text-sm font-medium text-stone-800 truncate">{newsletter.subject}</p>
            <p className="text-xs text-stone-400 mt-0.5">{newsletter.keyPoints?.length || 0} points · CTA : {newsletter.cta}</p>
          </div>
        )}
        <button
          onClick={copyHtml}
          className={`btn flex-shrink-0 ml-4 ${copied ? 'btn-dark' : 'btn-ghost'}`}
        >
          {copied ? (
            <>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Copié
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copier le HTML
            </>
          )}
        </button>
      </div>

      {/* Preview */}
      <div className="rounded-xl overflow-hidden border border-stone-200 shadow-sm bg-white">
        <iframe
          srcDoc={html}
          title="Aperçu de la newsletter"
          className="w-full"
          style={{ height: '680px', border: 'none', display: 'block' }}
          sandbox="allow-same-origin"
        />
      </div>
    </div>
  )
}
