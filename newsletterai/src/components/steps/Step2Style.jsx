import { AESTHETIC_STYLES } from '../../utils/themes'

export default function Step2Style({ style, brand, onChange, onNext, onBack }) {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-stone-900 mb-1">Mise en page</h1>
        <p className="text-sm text-stone-500">Le style graphique appliqué à votre newsletter.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {AESTHETIC_STYLES.map((s) => {
          const selected = style === s.name
          return (
            <button
              key={s.id}
              onClick={() => onChange(s.name)}
              className={`text-left rounded-xl border overflow-hidden transition-all duration-150 ${
                selected
                  ? 'border-stone-900 ring-1 ring-stone-900'
                  : 'border-stone-200 hover:border-stone-400'
              }`}
            >
              {/* Preview strip */}
              <div
                className="h-24 p-3 relative flex flex-col gap-1.5 justify-between"
                style={{ background: s.preview.bg }}
              >
                <div className="space-y-1">
                  <div className="h-1.5 w-10 rounded-sm" style={{ background: brand.primaryColor, opacity: 0.7 }} />
                  <div className="h-2.5 w-3/4 rounded-sm" style={{ background: s.preview.text, opacity: 0.85 }} />
                  <div className="h-1.5 w-1/2 rounded-sm" style={{ background: s.preview.text, opacity: 0.3 }} />
                </div>
                <div className="flex gap-1">
                  {[1, 0.6, 0.4].map((op, i) => (
                    <div key={i} className="h-1 rounded-sm flex-1" style={{ background: s.preview.text, opacity: op * 0.2 }} />
                  ))}
                </div>

                {selected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-stone-900 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Label */}
              <div className={`px-3 py-2.5 ${selected ? 'bg-stone-900' : 'bg-white'}`}>
                <p className={`text-sm font-semibold ${selected ? 'text-white' : 'text-stone-800'}`}>{s.name}</p>
                <p className={`text-xs mt-0.5 ${selected ? 'text-stone-400' : 'text-stone-400'}`}>{s.description}</p>
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex justify-between pt-2">
        <button onClick={onBack} className="btn-ghost">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Retour
        </button>
        <button onClick={onNext} className="btn-dark">
          Continuer
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}
