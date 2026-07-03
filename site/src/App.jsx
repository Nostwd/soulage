import { useRef, useLayoutEffect, useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Mascot from './components/Mascot'

gsap.registerPlugin(ScrollTrigger, SplitText)

const APP_URL = 'http://localhost:5173'

/* ────────────────────────── ICONS ────────────────────────── */
const IconArrow = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
  </svg>
)
const IconCheck = () => (
  <svg className="w-4 h-4 text-gold flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)
const IconX = () => (
  <svg className="w-4 h-4 text-cream/30 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
)
const FeatIcon = ({ d }) => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

const SOURCE_ICONS = {
  YouTube: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>
    </svg>
  ),
  Instagram: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  ),
  LinkedIn: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  PDF: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="9" y1="13" x2="15" y2="13"/>
      <line x1="9" y1="17" x2="15" y2="17"/>
    </svg>
  ),
  Articles: (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v4H4zM4 12h10M4 16h7"/>
    </svg>
  ),
  'Texte libre': (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
  ),
}

/* ────────────────────────── THEME TOGGLE ────────────────────────── */
function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme')) || 'dark'
  )
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    try { localStorage.setItem('soulage-theme', next) } catch { /* ignore */ }
  }
  return (
    <button
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
      className="w-9 h-9 rounded-full flex items-center justify-center text-cream/65 hover:text-cream border-2 border-hair/12 hover:border-gold/40 transition-colors"
    >
      {theme === 'dark' ? (
        <svg className="w-[17px] h-[17px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg className="w-[17px] h-[17px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  )
}

/* ────────────────────────── NAV ────────────────────────── */
function Nav() {
  const navRef = useRef(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, { y: -30, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 })
    }, navRef)
    return () => ctx.revert()
  }, [])

  return (
    <header
      ref={navRef}
      className="fixed top-0 inset-x-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgb(var(--bg-rgb) / 0.93)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgb(var(--fg-rgb) / 0.08)' : '1px solid transparent',
      }}
    >
      <div className="wrap flex items-center justify-between transition-all duration-300" style={{ height: scrolled ? 60 : 72 }}>
        <a href="/" className="flex items-center gap-2.5">
          <Mascot mood="happy" className="w-8 h-8" />
          <span className="font-display text-cream text-xl tracking-tight">Soulage</span>
        </a>
        <nav className="hidden md:flex items-center gap-0">
          {[['#produit','Produit'],['#fonctionnement','Comment ça marche'],['#temoignages','Témoignages'],['#tarifs','Tarifs']].map(([h,l]) => (
            <a key={h} href={h} className="text-sm text-cream/60 hover:text-cream px-4 py-2 transition-colors font-sans">
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href={APP_URL} className="text-sm text-cream/60 hover:text-cream transition-colors font-sans hidden md:block">Connexion</a>
          <ThemeToggle />
          <a href={APP_URL} className="btn-yellow text-sm !px-6 !py-2.5">Essayer gratuitement</a>
        </div>
      </div>
    </header>
  )
}

/* ────────────────────────── HERO ────────────────────────── */
const HEADLINES = [
  "Ta newsletter prête en 2 minutes.",
  "T'as encore repoussé ta newsletter à demain ?",
  "Ton audience te suit pour toi. Pas pour un template.",
  "Écris moins. Publie plus. Reste toi.",
]

function Hero() {
  const containerRef = useRef(null)
  const subRef       = useRef(null)
  const ctaRef       = useRef(null)
  const statsRef     = useRef(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex(p => (p + 1) % HEADLINES.length), 3800)
    return () => clearInterval(timer)
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from(subRef.current,   { y: 30, opacity: 0, duration: 0.7, delay: 0.5 })
        .from(ctaRef.current,   { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
        .from(statsRef.current, { y: 16, opacity: 0, duration: 0.5 }, '-=0.2')
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={containerRef} className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden">
      {/* Right panel — subtle yellow tint */}
      <div className="absolute inset-y-0 right-0 w-[42%] pointer-events-none hidden xl:block"
           style={{ background: 'rgba(246,195,36,0.035)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-px hidden xl:block"
           style={{ background: 'rgba(246,195,36,0.1)' }} />

      <div className="wrap relative z-10 w-full">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-10 h-0.5 bg-yellow" />
          <span className="font-mono text-xs text-gold uppercase tracking-[0.2em]">Génération newsletter IA</span>
        </motion.div>

        {/* Huge headline — left-aligned, Juturu Black */}
        <div className="mb-8 overflow-hidden" id="produit" style={{ minHeight: 'clamp(220px, 28vw, 380px)' }}>
          <AnimatePresence mode="wait">
            <motion.h1
              key={index}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-cream"
              style={{
                fontFamily: 'Juturu', fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 0.92,
                fontSize: 'clamp(52px, 7.5vw, 108px)',
              }}
            >
              {HEADLINES[index]}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Dot indicators */}
        <div className="flex gap-2 mb-14">
          {HEADLINES.map((_, i) => (
            <motion.div
              key={i}
              animate={{ width: i === index ? 32 : 8, background: i === index ? '#F6C324' : 'rgba(255,255,240,0.18)' }}
              transition={{ duration: 0.3 }}
              className="h-1 rounded-full cursor-pointer"
              onClick={() => setIndex(i)}
            />
          ))}
        </div>

        {/* Bottom grid: desc+CTA / stats */}
        <div className="grid md:grid-cols-[1fr_auto] gap-10 items-end max-w-5xl">
          <div>
            <p ref={subRef} className="font-sans text-cream/72 text-lg leading-relaxed mb-8 max-w-xl">
              Soulage transforme tes vidéos YouTube, posts et articles en newsletters
              qui te ressemblent vraiment.{' '}
              <span className="text-cream font-semibold">Pas un template. Toi.</span>
            </p>
            <div ref={ctaRef} className="flex flex-wrap gap-3 items-center">
              <a href={APP_URL} className="btn-yellow-lg">
                Créer ma newsletter <IconArrow />
              </a>
              <a href="#fonctionnement" className="btn-ghost-lg">Voir la démo</a>
            </div>
            <p className="font-mono text-xs text-cream/38 mt-5 tracking-wide">Gratuit · Sans carte bancaire · 2 minutes</p>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-3 gap-8 md:border-l border-hair/10 md:pl-10 pb-1">
            {[['2 min','par newsletter'],['120+','créateurs'],['6','sources']].map(([n,l]) => (
              <div key={n}>
                <div className="text-gold" style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(28px,3vw,42px)', letterSpacing:'-0.03em', lineHeight:1 }}>{n}</div>
                <p className="font-mono text-[10px] text-cream/50 mt-1.5 uppercase tracking-wider leading-tight">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mascot — right side, large */}
      <div className="absolute right-10 bottom-14 hidden xl:block pointer-events-none">
        <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}>
          <Mascot mood="happy" className="w-52 h-52 opacity-75" />
        </motion.div>
      </div>
    </section>
  )
}

/* ────────────────────────── SOURCES MARQUEE ────────────────────────── */
function SourcesMarquee() {
  const pills = Object.entries(SOURCE_ICONS)
  const loop = [...pills, ...pills]

  return (
    <section className="py-10 section-divider overflow-hidden">
      <p className="font-mono text-[11px] text-cream/42 tracking-[0.22em] uppercase text-center mb-8">
        Compatible avec toutes tes sources
      </p>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 z-10 pointer-events-none"
             style={{ background: 'linear-gradient(to right, var(--bg), transparent)' }} />
        <div className="absolute inset-y-0 right-0 w-24 z-10 pointer-events-none"
             style={{ background: 'linear-gradient(to left, var(--bg), transparent)' }} />
        <div className="marquee-track flex gap-3 w-max">
          {loop.map(([name, icon], i) => (
            <div key={`${name}-${i}`} className="card px-5 py-2.5 flex items-center gap-2.5 flex-shrink-0" style={{ borderRadius:999 }}>
              <span className="text-gold/70">{icon}</span>
              <span className="font-sans text-sm font-medium text-cream/70 whitespace-nowrap">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────── BEFORE / AFTER ────────────────────────── */
function BeforeAfter() {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ba-card', {
        y: 40, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 78%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const before = [
    "3 heures le dimanche soir pour un seul email",
    "La page blanche à chaque édition",
    "Un ton qui sonne faux, recopié d'un template",
    "Des semaines sautées, une audience qui décroche",
  ]
  const after = [
    "2 minutes : colle ta source, récupère ta newsletter",
    "Ton contenu existant devient ta matière première",
    "Ton registre, tes expressions, ta personnalité",
    "Une régularité qui fidélise vraiment",
  ]

  return (
    <section ref={ref} className="py-28 section-divider">
      <div className="wrap">
        {/* Big headline */}
        <div className="mb-16 max-w-4xl">
          <div className="chip mb-7 inline-flex">Le problème</div>
          <h2
            className="text-cream leading-[0.92] tracking-tight"
            style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(44px,6vw,88px)', letterSpacing:'-0.03em' }}
          >
            Écrire une newsletter<br />
            ne devrait pas{' '}
            <span className="text-gold">te coûter</span><br />
            ton dimanche.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 max-w-4xl">
          {/* Sans Soulage */}
          <div className="ba-card card p-8">
            <p className="font-mono text-xs text-cream/45 uppercase tracking-[0.18em] mb-8">Sans Soulage</p>
            <ul className="space-y-5">
              {before.map(item => (
                <li key={item} className="flex items-start gap-3 font-sans text-base text-cream/68 leading-relaxed">
                  <span className="mt-0.5 flex-shrink-0"><IconX /></span> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Avec Soulage */}
          <div className="ba-card card-yellow p-8">
            <p className="font-mono text-xs text-gold/60 uppercase tracking-[0.18em] mb-8">Avec Soulage</p>
            <ul className="space-y-5">
              {after.map(item => (
                <li key={item} className="flex items-start gap-3 font-sans text-base text-cream/78 leading-relaxed">
                  <span className="mt-0.5 flex-shrink-0"><IconCheck /></span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────── HOW IT WORKS ────────────────────────── */
function HowItWorks() {
  const ref = useRef(null)
  const titleRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitText(titleRef.current, { type: 'lines', linesClass: 'overflow-hidden' })
      gsap.from(split.lines, {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: titleRef.current, start: 'top 80%' },
      })
      gsap.from('.step-card', {
        y: 40, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.step-card', start: 'top 88%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      n: '01',
      iconD: 'M13.234 20.252 21 12.3M16 6H3v12a2 2 0 0 0 2 2h9M16 6V4a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v2M16 6h4',
      title: 'Colle ta source',
      desc: 'URL, YouTube, Instagram, LinkedIn, PDF ou texte libre. Soulage lit et comprend ton contenu en quelques secondes.',
    },
    {
      n: '02',
      iconD: 'M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4-6.2-4.6-6.2 4.6 2.4-7.4L2 9.4h7.6z',
      title: 'Choisis ton style',
      desc: "Ton de voix, esthétique, couleurs et police. Le résultat est 100 % à ton image, pas celui d'un template générique.",
    },
    {
      n: '03',
      iconD: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
      title: 'Exporte et envoie',
      desc: 'HTML prêt à coller dans Brevo, Mailchimp ou ConvertKit. Objet, intro, points clés et CTA inclus.',
    },
  ]

  return (
    <section ref={ref} id="fonctionnement" className="py-28 section-divider">
      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="chip mb-7">Comment ça marche</div>
            <h2
              ref={titleRef}
              className="text-cream leading-[0.92] tracking-tight"
              style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(44px,6vw,86px)', letterSpacing:'-0.03em' }}
            >
              Trois étapes.<br />
              <span className="text-gold">C'est tout.</span>
            </h2>
          </div>
          <p className="font-sans text-cream/65 text-lg leading-relaxed max-w-sm">
            Pas de formation, pas de prompt complexe.<br />Colle, clique, récupère.
          </p>
        </div>

        {/* Steps — stacked list with big ghost numbers */}
        <div className="divide-y" style={{ borderColor: 'rgb(var(--fg-rgb) / 0.07)' }}>
          {steps.map((s, i) => (
            <div
              key={s.n}
              className="step-card group py-10 grid items-center gap-8 md:gap-14"
              style={{ gridTemplateColumns: '80px 1fr auto' }}
            >
              {/* Giant ghost number */}
              <span
                className="select-none leading-none group-hover:text-cream/14 transition-colors duration-300"
                style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(64px,7vw,92px)', letterSpacing:'-0.04em', color:'rgba(255,255,240,0.07)' }}
              >
                {s.n}
              </span>

              <div>
                <h3
                  className="text-cream mb-3 tracking-tight"
                  style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(26px,3vw,38px)', letterSpacing:'-0.02em', lineHeight:1 }}
                >
                  {s.title}
                </h3>
                <p className="font-sans text-cream/65 text-base leading-relaxed max-w-lg">{s.desc}</p>
              </div>

              {/* Icon */}
              <div className="hidden md:flex w-14 h-14 rounded-2xl items-center justify-center text-gold border-2 border-yellow/20 group-hover:border-yellow/45 group-hover:bg-yellow/8 transition-all">
                <FeatIcon d={s.iconD} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────── FEATURES (BENTO) ────────────────────────── */
function Features() {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feat-card', {
        y: 40, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const TONES  = ['Ami proche', 'Mentor', 'Expert', 'Franc-tireur']
  const STYLES = ['Clean Minimal', 'Dark Luxury', 'Editorial Warm', 'Y2K Vibes', 'Warm & Cozy', 'Neon Future']

  return (
    <section ref={ref} id="fonctionnalites" className="py-28 section-divider">
      <div className="wrap">
        <div className="mb-16">
          <div className="chip mb-7">Fonctionnalités</div>
          <h2
            className="text-cream leading-[0.92] tracking-tight"
            style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(44px,6vw,86px)', letterSpacing:'-0.03em' }}
          >
            Tout le nécessaire.<br />
            <span className="text-gold">Rien de superflu.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

          {/* Ton de voix — 2/3 width */}
          <div className="feat-card card p-8 md:col-span-2 hover:border-yellow/25 transition-colors">
            <p className="font-mono text-xs text-gold/55 font-medium uppercase tracking-[0.18em] mb-3">Ton de voix</p>
            <h3 className="text-cream mb-3 tracking-tight" style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(22px,2.5vw,30px)', letterSpacing:'-0.02em', lineHeight:1.1 }}>
              Écrit dans ton style,<br />pas celui d'une machine
            </h3>
            <p className="font-sans text-cream/65 text-sm leading-relaxed mb-7 max-w-md">
              Choisis ton registre une fois — il reste cohérent d'un email à l'autre, avec tes tournures et ton énergie.
            </p>
            <div className="flex flex-wrap gap-2">
              {TONES.map((t, i) => (
                <span key={t}
                  className={`font-sans text-xs font-semibold px-4 py-2 rounded-full border-2 ${
                    i === 1 ? 'border-yellow text-gold bg-yellow/10' : 'border-hair/12 text-cream/65'
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Branding */}
          <div className="feat-card card p-8 hover:border-yellow/25 transition-colors">
            <p className="font-mono text-xs text-gold/55 font-medium uppercase tracking-[0.18em] mb-3">Branding</p>
            <h3 className="text-cream mb-3 tracking-tight" style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(20px,2vw,26px)', letterSpacing:'-0.02em', lineHeight:1.1 }}>
              Ton identité visuelle
            </h3>
            <p className="font-sans text-cream/65 text-sm leading-relaxed mb-7">Logo, couleurs, Google Fonts — chaque email porte ta marque.</p>
            <div className="flex items-center gap-2">
              {['#F6C324','#FFFFF0','#191919','#C49A1A'].map(c => (
                <div key={c} className="w-9 h-9 rounded-lg border-2 border-hair/10" style={{ background:c }} />
              ))}
              <span className="font-mono text-[10px] text-cream/45 ml-1">+ fonts</span>
            </div>
          </div>

          {/* Export */}
          <div className="feat-card card p-8 hover:border-yellow/25 transition-colors">
            <p className="font-mono text-xs text-gold/55 font-medium uppercase tracking-[0.18em] mb-3">Export</p>
            <h3 className="text-cream mb-3 tracking-tight" style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(20px,2vw,26px)', letterSpacing:'-0.02em', lineHeight:1.1 }}>
              HTML prêt à envoyer
            </h3>
            <p className="font-sans text-cream/65 text-sm leading-relaxed mb-6">Compatible Brevo, Mailchimp, ConvertKit. Copie, colle, envoie.</p>
            <div className="rounded border-2 border-hair/10 p-3 font-mono text-[10px] text-cream/55 leading-relaxed bg-ink-2">
              <span className="text-gold/60">&lt;table&gt;</span> … <span className="text-gold/60">&lt;/table&gt;</span>
              <span className="block text-cream/30 mt-1">✓ Copié dans le presse-papier</span>
            </div>
          </div>

          {/* Historique */}
          <div className="feat-card card p-8 hover:border-yellow/25 transition-colors">
            <p className="font-mono text-xs text-gold/55 font-medium uppercase tracking-[0.18em] mb-3">Historique</p>
            <h3 className="text-cream mb-3 tracking-tight" style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(20px,2vw,26px)', letterSpacing:'-0.02em', lineHeight:1.1 }}>
              Tes 20 dernières éditions
            </h3>
            <p className="font-sans text-cream/65 text-sm leading-relaxed mb-6">Retrouve, prévisualise et réexporte chaque newsletter.</p>
            <div className="space-y-2.5">
              {[88, 72, 60].map((w, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-yellow/50 flex-shrink-0" />
                  <div className="h-2 rounded-full bg-hair/12" style={{ width:`${w}%` }} />
                </div>
              ))}
            </div>
          </div>

          {/* Sources */}
          <div className="feat-card card p-8 hover:border-yellow/25 transition-colors">
            <p className="font-mono text-xs text-gold/55 font-medium uppercase tracking-[0.18em] mb-3">Sources</p>
            <h3 className="text-cream mb-3 tracking-tight" style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(20px,2vw,26px)', letterSpacing:'-0.02em', lineHeight:1.1 }}>
              6 formats supportés
            </h3>
            <p className="font-sans text-cream/65 text-sm leading-relaxed mb-6">YouTube, Instagram, LinkedIn, URL, PDF, texte libre.</p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(SOURCE_ICONS).slice(0, 4).map(([name, icon]) => (
                <div key={name} className="w-10 h-10 rounded-lg border-2 border-hair/12 flex items-center justify-center text-cream/65">
                  {icon}
                </div>
              ))}
              <div className="w-10 h-10 rounded-lg border-2 border-yellow/30 flex items-center justify-center font-mono text-[11px] text-gold/70"
                   style={{ background:'rgba(246,195,36,0.07)' }}>
                +2
              </div>
            </div>
          </div>

          {/* Styles visuels — 2/3 width */}
          <div className="feat-card card p-8 md:col-span-2 hover:border-yellow/25 transition-colors">
            <p className="font-mono text-xs text-gold/55 font-medium uppercase tracking-[0.18em] mb-3">Esthétiques</p>
            <h3 className="text-cream mb-3 tracking-tight" style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(22px,2.5vw,30px)', letterSpacing:'-0.02em', lineHeight:1.1 }}>
              6 styles visuels, du minimal au néon
            </h3>
            <p className="font-sans text-cream/65 text-sm leading-relaxed mb-7 max-w-md">
              Chaque style redessine entièrement ta newsletter : typographies, couleurs, espacements.
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {STYLES.map((s, i) => (
                <div key={s} className={`rounded border-2 p-3 text-center ${i === 2 ? 'border-yellow/50 bg-yellow/10' : 'border-hair/10'}`}>
                  <div className={`w-full h-1.5 rounded-full mb-2 ${i === 2 ? 'bg-yellow/50' : 'bg-hair/15'}`} />
                  <div className={`w-2/3 h-1 rounded-full mx-auto mb-2 ${i === 2 ? 'bg-yellow/30' : 'bg-hair/10'}`} />
                  <p className={`font-sans text-[10px] leading-tight ${i === 2 ? 'text-gold/80' : 'text-cream/55'}`}>{s}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ────────────────────────── TESTIMONIALS ────────────────────────── */
function Testimonials() {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testi-card', {
        y: 40, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 78%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const testimonials = [
    {
      quote: "J'écrivais mes newsletters en 3h. Maintenant ça me prend 10 minutes et le résultat est meilleur. C'est bluffant.",
      name: 'Sarah M.',
      role: 'Créatrice lifestyle · 4 200 abonnés',
      initial: 'S',
    },
    {
      quote: "Le ton « franc-tireur » a retranscrit mon style mieux que je ne l'aurais fait moi-même un dimanche soir.",
      name: 'Lucas T.',
      role: 'Podcasteur tech · 1 800 abonnés',
      initial: 'L',
    },
    {
      quote: "Je colle le lien de ma dernière vidéo YouTube, j'ai ma newsletter. Ma régularité n'a jamais été aussi bonne.",
      name: 'Marion D.',
      role: 'YouTubeuse cuisine · 9 500 abonnés',
      initial: 'M',
    },
  ]

  return (
    <section ref={ref} id="temoignages" className="py-28 section-divider">
      <div className="wrap">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="chip mb-7 inline-flex">Témoignages</div>
            <h2
              className="text-cream leading-[0.92] tracking-tight"
              style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(40px,5.5vw,80px)', letterSpacing:'-0.03em' }}
            >
              Ils ont retrouvé<br />
              <span className="text-gold">le plaisir de publier.</span>
            </h2>
          </div>
          {/* Stats mini */}
          <div className="flex gap-8 md:gap-10 pb-1">
            {[['2 min','par newsletter'],['6','sources'],['100%','dans ton ton']].map(([n,l]) => (
              <div key={n} className="text-center md:text-right">
                <div className="text-gold" style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(28px,3vw,40px)', letterSpacing:'-0.02em', lineHeight:1 }}>{n}</div>
                <p className="font-mono text-[10px] text-cream/50 mt-1 uppercase tracking-wider">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Hero quote */}
        <div className="testi-card card-yellow p-10 md:p-14 mb-4 relative overflow-hidden">
          <div className="relative">
            <div className="flex gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-gold" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4-6.2-4.6-6.2 4.6 2.4-7.4L2 9.4h7.6z"/>
                </svg>
              ))}
            </div>
            <blockquote
              className="text-cream leading-tight mb-8"
              style={{ fontFamily:'Juturu', fontWeight:700, fontSize:'clamp(24px,3.5vw,44px)', letterSpacing:'-0.02em' }}
            >
              «&nbsp;{testimonials[0].quote}&nbsp;»
            </blockquote>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow/20 border-2 border-yellow/40 flex items-center justify-center font-display text-gold">
                {testimonials[0].initial}
              </div>
              <div>
                <p className="font-sans font-semibold text-cream">{testimonials[0].name}</p>
                <p className="font-sans text-xs text-cream/60">{testimonials[0].role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Two smaller quotes */}
        <div className="grid md:grid-cols-2 gap-4">
          {testimonials.slice(1).map(t => (
            <div key={t.name} className="testi-card card p-8">
              <div className="flex gap-1 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-3.5 h-3.5 text-gold/80" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4-6.2-4.6-6.2 4.6 2.4-7.4L2 9.4h7.6z"/>
                  </svg>
                ))}
              </div>
              <blockquote className="font-sans text-cream/72 text-base leading-relaxed mb-7">
                «&nbsp;{t.quote}&nbsp;»
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-yellow/12 border-2 border-yellow/22 flex items-center justify-center font-display text-gold text-sm">
                  {t.initial}
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-cream">{t.name}</p>
                  <p className="font-sans text-xs text-cream/60">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────── PRICING ────────────────────────── */
function Pricing() {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.price-card', {
        y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const free = ['Génération illimitée*','6 sources supportées','6 styles visuels','Export HTML','Historique 20 newsletters','Branding personnalisé']
  const pro  = ["Tout du plan gratuit","Clé API incluse","Envoi direct Brevo","Planification","Statistiques d'ouverture","Support prioritaire"]

  return (
    <section ref={ref} id="tarifs" className="py-28 section-divider">
      <div className="wrap">
        <div className="mb-16 max-w-2xl">
          <div className="chip mb-7 inline-flex">Tarifs</div>
          <h2
            className="text-cream leading-[0.92] tracking-tight"
            style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(44px,6vw,86px)', letterSpacing:'-0.03em' }}
          >
            Simple<br />et transparent.
          </h2>
          <p className="font-sans text-cream/65 text-lg mt-5">Commence gratuitement, passe Pro quand tu es prêt.</p>
        </div>

        <div className="max-w-3xl grid md:grid-cols-2 gap-4">
          {/* Free */}
          <div className="price-card card p-8 md:p-10 flex flex-col">
            <p className="font-mono text-xs text-cream/50 uppercase tracking-[0.18em] mb-6">Gratuit</p>
            <div className="flex items-end gap-1 mb-2">
              <span style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(44px,5vw,64px)', letterSpacing:'-0.04em', lineHeight:1, color:'rgb(var(--fg-rgb))' }}>0€</span>
              <span className="font-sans text-cream/55 text-sm mb-2">/mois</span>
            </div>
            <p className="font-sans text-xs text-cream/55 mb-8">Pour démarrer et publier régulièrement.</p>
            <ul className="space-y-3 mb-8 flex-1">
              {free.map(f => (
                <li key={f} className="flex items-center gap-3 font-sans text-sm text-cream/68">
                  <IconCheck /> {f}
                </li>
              ))}
            </ul>
            <p className="font-mono text-xs text-cream/42 mb-5">*Ta propre clé API requise</p>
            <a href={APP_URL} className="btn-ghost w-full justify-center">Commencer gratuitement</a>
          </div>

          {/* Pro — solid yellow */}
          <div className="price-card card-solid-yellow p-8 md:p-10 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <p className="font-mono text-xs text-ink/55 uppercase tracking-[0.18em]">Pro</p>
              <span className="font-mono text-xs bg-ink/10 text-ink font-bold px-3 py-1 rounded-full border-2 border-ink/15">Bientôt</span>
            </div>
            <div className="flex items-end gap-1 mb-2">
              <span style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(44px,5vw,64px)', letterSpacing:'-0.04em', lineHeight:1, color:'#181818' }}>19€</span>
              <span className="font-sans text-ink/55 text-sm mb-2">/mois</span>
            </div>
            <p className="font-sans text-xs text-ink/55 mb-8">Pour automatiser de la source à l'envoi.</p>
            <ul className="space-y-3 mb-8 flex-1">
              {pro.map(f => (
                <li key={f} className="flex items-center gap-3 font-sans text-sm text-ink/75">
                  <svg className="w-4 h-4 text-ink/60 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <button
              disabled
              className="w-full flex items-center justify-center font-sans text-sm font-bold px-6 py-3 rounded-full text-ink/40 border-2 border-ink/20 cursor-not-allowed"
              style={{ background:'rgba(24,24,24,0.08)' }}
            >
              Disponible prochainement
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────── FAQ ────────────────────────── */
function FAQ() {
  const ref = useRef(null)
  const [open, setOpen] = useState(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.faq-item', {
        y: 24, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const faqs = [
    {
      q: "Est-ce que la newsletter va vraiment me ressembler ?",
      a: "Oui — c'est le cœur du produit. Tu définis ton ton de voix (ami proche, mentor, expert ou franc-tireur), ton style visuel et ta marque. L'IA écrit à partir de TON contenu, dans TON registre. Le résultat n'a rien d'un template générique.",
    },
    {
      q: "Quelles sources puis-je utiliser ?",
      a: "Six formats : une URL d'article, une vidéo YouTube, un post Instagram, un post LinkedIn, un fichier PDF ou du texte libre. Tu colles, Soulage lit et comprend le contenu en quelques secondes.",
    },
    {
      q: "C'est vraiment gratuit ?",
      a: "Le plan gratuit donne accès à toute la génération, sans limite et sans carte bancaire. Tu utilises simplement ta propre clé API. Le plan Pro (bientôt) inclura la clé, l'envoi direct et les statistiques.",
    },
    {
      q: "Comment j'envoie ma newsletter ensuite ?",
      a: "Tu récupères un HTML propre, prêt à coller dans Brevo, Mailchimp, ConvertKit ou n'importe quel outil d'emailing. L'envoi direct depuis Soulage arrive avec le plan Pro.",
    },
    {
      q: "Mes contenus sont-ils stockés ou réutilisés ?",
      a: "Tes sources servent uniquement à générer ta newsletter. Ton historique (20 dernières éditions) reste dans ton espace, et tu peux le vider à tout moment.",
    },
  ]

  return (
    <section ref={ref} id="faq" className="py-28 section-divider">
      <div className="wrap max-w-3xl">
        <div className="mb-14">
          <div className="chip mb-7 inline-flex">FAQ</div>
          <h2
            className="text-cream leading-[0.92] tracking-tight"
            style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(44px,6vw,80px)', letterSpacing:'-0.03em' }}
          >
            Questions<br />fréquentes.
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((f, i) => (
            <div key={i} className="faq-item card overflow-hidden hover:border-yellow/20 transition-colors">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 px-7 py-6 text-left"
              >
                <span className="font-sans text-base font-semibold text-cream/88">{f.q}</span>
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-gold flex-shrink-0"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                  </svg>
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    <p className="px-7 pb-7 font-sans text-sm text-cream/70 leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────── CTA FINAL ────────────────────────── */
function CTAFinal() {
  const ref = useRef(null)
  const titleRef = useRef(null)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitText(titleRef.current, { type: 'lines', linesClass: 'overflow-hidden' })
      gsap.from(split.lines, {
        y: 60, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      })
      gsap.from('.cta-btn', {
        y: 24, opacity: 0, duration: 0.6, delay: 0.4, ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-16 section-divider">
      <div className="wrap">
        <div className="relative rounded overflow-hidden bg-yellow px-10 py-20 md:px-20 md:py-28">
          {/* Watermark text */}
          <span
            className="absolute -bottom-6 -right-6 select-none pointer-events-none"
            style={{
              fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(80px,14vw,200px)',
              letterSpacing:'-0.05em', lineHeight:1,
              color:'rgba(24,24,24,0.07)', whiteSpace:'nowrap',
            }}
          >
            SOULAGE
          </span>

          {/* Mascot corner */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:block pointer-events-none">
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}>
              <Mascot mood="wow" className="w-36 h-36 opacity-80" />
            </motion.div>
          </div>

          <div className="relative max-w-2xl">
            <h2
              ref={titleRef}
              className="text-ink leading-[0.92] tracking-tight mb-6"
              style={{ fontFamily:'Juturu', fontWeight:900, fontSize:'clamp(48px,7vw,100px)', letterSpacing:'-0.035em' }}
            >
              Ta prochaine<br />newsletter<br />t'attend.
            </h2>
            <p className="font-sans text-ink/60 text-lg mb-10 max-w-sm">
              Rejoins les créateurs qui publient chaque semaine sans y passer des heures.
            </p>
            <a
              href={APP_URL}
              className="cta-btn inline-flex items-center gap-2.5 font-sans font-bold text-base px-10 py-4 rounded-full bg-ink text-cream transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              style={{ color:'#FFFFF0' }}
            >
              Créer un compte gratuit <IconArrow />
            </a>
            <p className="font-mono text-xs text-ink/38 mt-5 tracking-wide">Gratuit · Sans carte bancaire · 2 minutes</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ────────────────────────── FOOTER ────────────────────────── */
function Footer() {
  const cols = [
    {
      title: 'Produit',
      links: [['#produit','Aperçu'],['#fonctionnement','Comment ça marche'],['#fonctionnalites','Fonctionnalités'],['#tarifs','Tarifs']],
    },
    {
      title: 'Ressources',
      links: [['#faq','FAQ'],[APP_URL,'Application'],['#','Guide de démarrage'],['#','Changelog']],
    },
    {
      title: 'Légal',
      links: [['#','Confidentialité'],['#','CGU'],['#','Mentions légales'],['#','Contact']],
    },
  ]

  return (
    <footer className="section-divider pt-16 pb-8">
      <div className="wrap">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-14">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <Mascot mood="happy" className="w-9 h-9" />
              <span className="font-display text-cream text-xl tracking-tight">Soulage</span>
            </div>
            <p className="font-sans text-sm text-cream/62 leading-relaxed max-w-xs">
              De la source à l'envoi en 2 minutes. La newsletter qui te ressemble, sans y passer ton dimanche.
            </p>
          </div>
          {cols.map(col => (
            <div key={col.title}>
              <p className="font-mono text-xs text-cream/45 uppercase tracking-[0.18em] mb-5">{col.title}</p>
              <ul className="space-y-3">
                {col.links.map(([href, label]) => (
                  <li key={label}>
                    <a href={href} className="font-sans text-sm text-cream/65 hover:text-cream transition-colors">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-7 border-t border-hair/6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-xs text-cream/50">© 2026 Soulage. Fait avec soin pour les créateurs.</p>
          <p className="font-mono text-xs text-cream/20 tracking-wide">app.newsletterai.fr</p>
        </div>
      </div>
    </footer>
  )
}

/* ────────────────────────── ROOT ────────────────────────── */
export default function App() {
  return (
    <div className="min-h-screen bg-base relative z-10">
      <Nav />
      <Hero />
      <SourcesMarquee />
      <BeforeAfter />
      <HowItWorks />
      <Features />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTAFinal />
      <Footer />
    </div>
  )
}
