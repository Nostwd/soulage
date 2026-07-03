import { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function HistoryPage() {
  const { history } = useApp()
  const [preview, setPreview] = useState(null)
  const [copied, setCopied] = useState(null)

  function copyHtml(entry) {
    navigator.clipboard.writeText(entry.html)
    setCopied(entry.id)
    setTimeout(() => setCopied(null), 2000)
  }

  if (history.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-stone-900 mb-1">Historique</h1>
          <p className="text-sm text-stone-500">Vos newsletters générées apparaissent ici.</p>
        </div>
        <div className="card p-12 text-center">
          <svg className="w-8 h-8 text-stone-200 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-stone-400">Aucune newsletter générée pour l'instant.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-stone-900 mb-1">Historique</h1>
        <p className="text-sm text-stone-500">{history.length} newsletter{history.length > 1 ? 's' : ''} générée{history.length > 1 ? 's' : ''}</p>
      </div>

      {/* Preview modal */}
      {preview && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-6" onClick={() => setPreview(null)}>
          <div className="bg-white rounded-2xl overflow-hidden shadow-2xl w-full max-w-2xl max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-200">
              <p className="text-sm font-medium text-stone-800 truncate">{preview.subject}</p>
              <div className="flex items-center gap-2">
                <button onClick={() => copyHtml(preview)} className="btn btn-ghost text-xs py-1.5">
                  {copied === preview.id ? 'Copié' : 'Copier HTML'}
                </button>
                <button onClick={() => setPreview(null)} className="text-stone-400 hover:text-stone-600">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <iframe srcDoc={preview.html} title="Preview" className="flex-1" style={{ border: 'none', minHeight: '500px' }} sandbox="allow-same-origin" />
          </div>
        </div>
      )}

      {/* List */}
      <div className="space-y-3">
        {history.map((entry) => {
          const date = new Date(entry.date)
          const dateStr = date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
          return (
            <div key={entry.id} className="card p-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-stone-800 truncate">{entry.subject}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-stone-400">{dateStr}</span>
                  <span className="text-stone-200">·</span>
                  <span className="text-xs text-stone-400">{entry.style}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={() => setPreview(entry)} className="btn btn-ghost text-xs py-1.5">
                  Aperçu
                </button>
                <button onClick={() => copyHtml(entry)}
                  className={`btn text-xs py-1.5 ${copied === entry.id ? 'btn-dark' : 'btn-ghost'}`}>
                  {copied === entry.id ? 'Copié ✓' : 'HTML'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
