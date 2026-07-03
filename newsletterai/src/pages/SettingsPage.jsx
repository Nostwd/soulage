import { useState, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { POPULAR_FONTS, AESTHETIC_STYLES } from '../utils/themes'

const VOICE_TONES = [
  { id: 'ami proche',  label: 'Proche'       },
  { id: 'mentor',      label: 'Mentor'       },
  { id: 'expert',      label: 'Expert'       },
  { id: 'provocateur', label: 'Franc-tireur' },
]

const SOCIAL_FIELDS = [
  { key: 'youtube',   label: 'YouTube',    placeholder: 'https://youtube.com/@votre-chaine' },
  { key: 'instagram', label: 'Instagram',  placeholder: 'https://instagram.com/votre-compte' },
  { key: 'linkedin',  label: 'LinkedIn',   placeholder: 'https://linkedin.com/in/votre-profil' },
  { key: 'tiktok',    label: 'TikTok',     placeholder: 'https://tiktok.com/@votre-compte' },
  { key: 'twitter',   label: 'X / Twitter', placeholder: 'https://x.com/votre-compte' },
  { key: 'website',   label: 'Site web',   placeholder: 'https://votre-site.fr' },
]

const TABS = ['Identité', 'Réseaux', 'Newsletter', 'Export']

function loadGoogleFont(name) {
  const id = `gf-${name.replace(/\s+/g, '-').toLowerCase()}`
  if (document.getElementById(id)) return
  const link = document.createElement('link')
  link.id = id; link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(name)}:wght@400;600;700&display=swap`
  document.head.appendChild(link)
}

export default function SettingsPage() {
  const { settings, updateSettings } = useApp()
  const [tab, setTab] = useState(0)
  const [saved, setSaved] = useState(false)
  const [fontSearch, setFontSearch] = useState('')
  const [fontOpen, setFontOpen] = useState(false)
  const logoRef = useRef(null)

  const filteredFonts = POPULAR_FONTS.filter(f =>
    f.toLowerCase().includes(fontSearch.toLowerCase())
  )

  function save() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function handleLogo(e) {
    const file = e.target.files[0]
    if (file) updateSettings({ logoUrl: URL.createObjectURL(file) })
  }

  function pickFont(f) {
    loadGoogleFont(f)
    updateSettings({ font: f })
    setFontSearch('')
    setFontOpen(false)
  }

  function toggleSection(key) {
    updateSettings({ sections: { ...settings.sections, [key]: !settings.sections[key] } })
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-stone-900 mb-1">Paramètres</h1>
        <p className="text-sm text-stone-500">Ces préférences s'appliquent à toutes vos newsletters.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-200 mb-6 -mx-1 px-1 gap-1">
        {TABS.map((t, i) => (
          <button
            key={t}
            onClick={() => setTab(i)}
            className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
              tab === i ? 'border-stone-900 text-stone-900' : 'border-transparent text-stone-500 hover:text-stone-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ---- TAB 0 : Identité ---- */}
      {tab === 0 && (
        <div className="space-y-5">
          {/* Creator info */}
          <div className="card p-5 space-y-4">
            <p className="label">Profil créateur</p>

            <div className="flex items-center gap-4">
              <button
                onClick={() => logoRef.current?.click()}
                className="w-16 h-16 rounded-full border border-stone-200 bg-stone-50 hover:bg-stone-100 flex items-center justify-center overflow-hidden transition-colors flex-shrink-0"
              >
                {settings.logoUrl
                  ? <img src={settings.logoUrl} alt="" className="w-full h-full object-cover" />
                  : <svg className="w-5 h-5 text-stone-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                }
              </button>
              <input ref={logoRef} type="file" accept="image/*" className="hidden" onChange={handleLogo} />
              <div className="flex-1 space-y-2">
                <input className="field" placeholder="Votre nom ou nom de marque"
                  value={settings.creatorName}
                  onChange={e => updateSettings({ creatorName: e.target.value })} />
                <div className="relative">
                  <textarea className="field resize-none" rows={2}
                    placeholder="Bio courte (140 caractères)"
                    maxLength={140}
                    value={settings.bio}
                    onChange={e => updateSettings({ bio: e.target.value })} />
                  <span className="absolute bottom-2 right-3 text-xs text-stone-300">
                    {settings.bio.length}/140
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="card p-5 space-y-4">
            <p className="label">Identité visuelle</p>

            <div className="grid grid-cols-2 gap-3">
              {[{ key: 'primaryColor', label: 'Couleur principale' }, { key: 'secondaryColor', label: 'Couleur secondaire' }].map(({ key, label }) => (
                <div key={key} className="space-y-1.5">
                  <p className="label">{label}</p>
                  <label className="flex items-center gap-3 border border-stone-200 rounded-lg px-3 py-2 bg-white hover:border-stone-300 cursor-pointer transition-colors">
                    <input type="color" value={settings[key]}
                      onChange={e => updateSettings({ [key]: e.target.value })}
                      className="w-7 h-7 rounded cursor-pointer" />
                    <span className="text-xs font-mono text-stone-500">{settings[key]}</span>
                  </label>
                </div>
              ))}
            </div>

            {/* Font */}
            <div className="space-y-1.5 relative">
              <p className="label">Police</p>
              <div className="relative">
                <input type="text" className="field pr-8"
                  placeholder="Rechercher…"
                  value={fontSearch || settings.font}
                  onFocus={() => { setFontSearch(''); setFontOpen(true) }}
                  onChange={e => { setFontSearch(e.target.value); setFontOpen(true) }}
                />
                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-300 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              {fontOpen && (
                <>
                  <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-stone-200 rounded-lg shadow-lg overflow-hidden max-h-44 overflow-y-auto scrollbar-thin">
                    {filteredFonts.map(f => (
                      <button key={f} onMouseEnter={() => loadGoogleFont(f)} onClick={() => pickFont(f)}
                        style={{ fontFamily: `'${f}', sans-serif` }}
                        className={`w-full px-3.5 py-2 text-sm text-left flex items-center justify-between hover:bg-stone-50 ${f === settings.font ? 'text-stone-900 font-medium' : 'text-stone-600'}`}>
                        {f} {f === settings.font && <span className="text-stone-400 text-xs">✓</span>}
                      </button>
                    ))}
                  </div>
                  <div className="fixed inset-0 z-10" onClick={() => setFontOpen(false)} />
                </>
              )}
              <p className="text-xs text-stone-400 mt-1" style={{ fontFamily: `'${settings.font}', sans-serif` }}>
                Aperçu — {settings.font}
              </p>
            </div>
          </div>

          {/* Defaults */}
          <div className="card p-5 space-y-4">
            <p className="label">Valeurs par défaut</p>

            <div className="space-y-2">
              <p className="label">Ton de voix</p>
              <div className="grid grid-cols-2 gap-2">
                {VOICE_TONES.map(t => (
                  <button key={t.id} onClick={() => updateSettings({ voiceTone: t.id })}
                    className={`p-3 rounded-lg border text-sm font-medium text-left transition-all ${settings.voiceTone === t.id ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'}`}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="label">Style aesthetic</p>
              <div className="grid grid-cols-3 gap-2">
                {AESTHETIC_STYLES.map(s => (
                  <button key={s.id} onClick={() => updateSettings({ aestheticStyle: s.name })}
                    className={`p-2.5 rounded-lg border text-xs font-medium text-left transition-all ${settings.aestheticStyle === s.name ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-50'}`}>
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---- TAB 1 : Réseaux ---- */}
      {tab === 1 && (
        <div className="card p-5 space-y-4">
          <p className="label">Réseaux sociaux</p>
          <p className="text-xs text-stone-400 -mt-2">Ces liens apparaissent dans le footer de vos newsletters.</p>
          {SOCIAL_FIELDS.map(({ key, label, placeholder }) => (
            <div key={key} className="space-y-1">
              <label className="text-xs font-medium text-stone-600">{label}</label>
              <input className="field" placeholder={placeholder}
                value={settings[key] || ''}
                onChange={e => updateSettings({ [key]: e.target.value })} />
            </div>
          ))}
        </div>
      )}

      {/* ---- TAB 2 : Newsletter ---- */}
      {tab === 2 && (
        <div className="space-y-5">
          <div className="card p-5 space-y-3">
            <p className="label">Sections activées</p>
            {[
              { key: 'intro',       label: 'Introduction' },
              { key: 'keyPoints',   label: 'Points clés' },
              { key: 'opinion',     label: 'Mon avis' },
              { key: 'quote',       label: 'Citation' },
              { key: 'cta',         label: 'Bouton CTA' },
              { key: 'socialFooter', label: 'Footer réseaux sociaux' },
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center justify-between py-2 border-b border-stone-100 last:border-0 cursor-pointer">
                <span className="text-sm text-stone-700">{label}</span>
                <button
                  onClick={() => toggleSection(key)}
                  className={`w-10 h-5.5 rounded-full transition-colors relative flex-shrink-0 ${settings.sections[key] ? 'bg-stone-900' : 'bg-stone-200'}`}
                  style={{ minWidth: '40px', height: '22px' }}
                >
                  <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${settings.sections[key] ? 'translate-x-[18px]' : 'translate-x-0'}`} />
                </button>
              </label>
            ))}
          </div>

          <div className="card p-5 space-y-4">
            <div className="space-y-1.5">
              <label className="label">Texte du CTA par défaut</label>
              <input className="field" placeholder="Lire la suite →"
                value={settings.defaultCTA}
                onChange={e => updateSettings({ defaultCTA: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="label">Signature</label>
              <textarea className="field resize-none" rows={3}
                placeholder="À la semaine prochaine,&#10;[Prénom]"
                value={settings.signature}
                onChange={e => updateSettings({ signature: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <label className="label">Accroche d'intro préférée (optionnel)</label>
              <input className="field"
                placeholder="Ex: Si tu n'as que 2 minutes, lis ça."
                value={settings.introHook}
                onChange={e => updateSettings({ introHook: e.target.value })} />
            </div>
          </div>
        </div>
      )}

      {/* ---- TAB 3 : Export ---- */}
      {tab === 3 && (
        <div className="card p-5 space-y-5">
          <div className="space-y-2">
            <p className="label">Format d'export par défaut</p>
            <div className="flex gap-2">
              {[{ v: 'html', l: 'HTML' }, { v: 'text', l: 'Texte brut' }, { v: 'markdown', l: 'Markdown' }].map(({ v, l }) => (
                <button key={v}
                  onClick={() => updateSettings({ defaultFormat: v })}
                  className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${settings.defaultFormat === v ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-200 text-stone-600 hover:bg-stone-50'}`}>
                  {l}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center justify-between py-2 cursor-pointer">
            <div>
              <p className="text-sm font-medium text-stone-800">Inclure les images</p>
              <p className="text-xs text-stone-400">En-têtes et éléments visuels dans l'export</p>
            </div>
            <button
              onClick={() => updateSettings({ includeImages: !settings.includeImages })}
              className={`w-10 rounded-full transition-colors relative flex-shrink-0 ${settings.includeImages ? 'bg-stone-900' : 'bg-stone-200'}`}
              style={{ minWidth: '40px', height: '22px' }}
            >
              <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${settings.includeImages ? 'translate-x-[18px]' : 'translate-x-0'}`} />
            </button>
          </label>
        </div>
      )}

      {/* Save */}
      <div className="mt-6 flex justify-end">
        <button onClick={save} className={`btn ${saved ? 'btn-ghost' : 'btn-dark'}`}>
          {saved ? (
            <>
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Enregistré
            </>
          ) : 'Enregistrer'}
        </button>
      </div>
    </div>
  )
}
