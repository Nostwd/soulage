import { useRef, useState, useEffect } from 'react'
import { POPULAR_FONTS } from '../../utils/themes'

const VOICE_TONES = [
  { id: 'ami proche',   label: 'Proche',      desc: 'Conversationnel, chaleureux, direct' },
  { id: 'mentor',       label: 'Mentor',       desc: 'Inspirant, nuancé, expérientiel' },
  { id: 'expert',       label: 'Expert',       desc: 'Structuré, précis, référence' },
  { id: 'provocateur',  label: 'Franc-tireur', desc: 'Tranchant, opinionné, mémorable' },
]

function loadGoogleFont(name) {
  const id = `gf-${name.replace(/\s+/g, '-').toLowerCase()}`
  if (document.getElementById(id)) return
  const link = document.createElement('link')
  link.id = id
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(name)}:wght@400;600;700&display=swap`
  document.head.appendChild(link)
}

export default function Step1Brand({ brand, onChange, onNext }) {
  const logoRef = useRef(null)
  const [fontSearch, setFontSearch] = useState('')
  const [fontOpen, setFontOpen] = useState(false)

  useEffect(() => { loadGoogleFont(brand.font) }, [brand.font])

  const filtered = POPULAR_FONTS.filter((f) =>
    f.toLowerCase().includes(fontSearch.toLowerCase())
  )

  function pickFont(f) {
    loadGoogleFont(f)
    onChange({ font: f })
    setFontSearch('')
    setFontOpen(false)
  }

  function handleLogo(e) {
    const file = e.target.files[0]
    if (file) onChange({ logoUrl: URL.createObjectURL(file) })
  }

  const canProceed = brand.apiKey.trim().length > 10

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-stone-900 mb-1">Votre identité</h1>
        <p className="text-sm text-stone-500">Ces informations guident le ton et le style de votre newsletter.</p>
      </div>

      {/* API Key */}
      <div className="card p-5 space-y-3">
        <div className="flex items-center justify-between">
          <label className="label mb-0">Clé API Anthropic</label>
          <a
            href="https://console.anthropic.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-stone-400 hover:text-stone-600 underline underline-offset-2"
          >
            Obtenir une clé
          </a>
        </div>
        <input
          type="password"
          className="field"
          placeholder="sk-ant-api03-…"
          value={brand.apiKey}
          onChange={(e) => onChange({ apiKey: e.target.value })}
        />
        <p className="text-xs text-stone-400">
          La clé reste dans votre navigateur. Elle n'est jamais transmise à nos serveurs.
        </p>
      </div>

      {/* Visual identity */}
      <div className="card p-5 space-y-5">
        <p className="label">Identité visuelle</p>

        {/* Logo */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => logoRef.current?.click()}
            className="w-16 h-16 rounded-lg border border-stone-200 bg-stone-50 hover:bg-stone-100 flex items-center justify-center overflow-hidden transition-colors flex-shrink-0"
          >
            {brand.logoUrl
              ? <img src={brand.logoUrl} alt="logo" className="w-full h-full object-contain p-1" />
              : <svg className="w-5 h-5 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            }
          </button>
          <input ref={logoRef} type="file" accept="image/*" className="hidden" onChange={handleLogo} />
          <div className="text-sm text-stone-500">
            <p className="font-medium text-stone-700 mb-0.5">Logo</p>
            <p className="text-xs">PNG ou SVG recommandé</p>
            {brand.logoUrl && (
              <button className="text-xs text-red-400 hover:text-red-600 mt-1" onClick={() => onChange({ logoUrl: null })}>
                Supprimer
              </button>
            )}
          </div>
        </div>

        {/* Colors */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { key: 'primaryColor', label: 'Couleur principale' },
            { key: 'secondaryColor', label: 'Couleur secondaire' },
          ].map(({ key, label }) => (
            <div key={key} className="space-y-1.5">
              <p className="label">{label}</p>
              <label className="flex items-center gap-3 border border-stone-200 rounded-lg px-3 py-2 bg-white hover:border-stone-300 cursor-pointer transition-colors">
                <input
                  type="color"
                  value={brand[key]}
                  onChange={(e) => onChange({ [key]: e.target.value })}
                  className="w-7 h-7 rounded cursor-pointer"
                />
                <span className="text-xs font-mono text-stone-500">{brand[key]}</span>
              </label>
            </div>
          ))}
        </div>

        {/* Font */}
        <div className="space-y-1.5 relative">
          <p className="label">Police de caractères</p>
          <div className="relative">
            <input
              type="text"
              className="field pr-8"
              placeholder="Rechercher une police…"
              value={fontSearch || brand.font}
              onFocus={() => { setFontSearch(''); setFontOpen(true) }}
              onChange={(e) => { setFontSearch(e.target.value); setFontOpen(true) }}
            />
            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-300 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {fontOpen && (
            <>
              <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-stone-200 rounded-lg shadow-lg overflow-hidden max-h-48 overflow-y-auto scrollbar-thin">
                {filtered.map((f) => (
                  <button
                    key={f}
                    onMouseEnter={() => loadGoogleFont(f)}
                    onClick={() => pickFont(f)}
                    style={{ fontFamily: `'${f}', sans-serif` }}
                    className={`w-full px-3.5 py-2 text-sm text-left flex items-center justify-between hover:bg-stone-50 transition-colors ${f === brand.font ? 'text-stone-900 font-medium' : 'text-stone-600'}`}
                  >
                    {f}
                    {f === brand.font && <span className="text-stone-400 text-xs">✓</span>}
                  </button>
                ))}
              </div>
              <div className="fixed inset-0 z-10" onClick={() => setFontOpen(false)} />
            </>
          )}

          <p className="text-xs text-stone-400 mt-1.5" style={{ fontFamily: `'${brand.font}', sans-serif` }}>
            Aperçu — {brand.font} : The quick brown fox jumps over the lazy dog
          </p>
        </div>
      </div>

      {/* Voice tone */}
      <div className="card p-5 space-y-3">
        <p className="label">Registre éditorial</p>
        <div className="grid grid-cols-2 gap-2">
          {VOICE_TONES.map((t) => (
            <button
              key={t.id}
              onClick={() => onChange({ voiceTone: t.id })}
              className={`p-3.5 rounded-lg border text-left transition-all duration-150 ${
                brand.voiceTone === t.id
                  ? 'border-stone-900 bg-stone-900 text-white'
                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50'
              }`}
            >
              <p className="text-sm font-semibold mb-0.5">{t.label}</p>
              <p className={`text-xs leading-relaxed ${brand.voiceTone === t.id ? 'text-stone-300' : 'text-stone-400'}`}>
                {t.desc}
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button onClick={onNext} disabled={!canProceed} className="btn-dark">
          Continuer
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  )
}
