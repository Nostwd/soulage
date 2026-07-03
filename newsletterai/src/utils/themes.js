export const AESTHETIC_STYLES = [
  {
    id: 'clean-minimal',
    name: 'Clean Minimal',
    description: 'Épuré, professionnel, intemporel',
    icon: '◻',
    fonts: { heading: { name: 'Fraunces', weights: '400;500;600;700' }, body: { name: 'Mulish', weights: '300;400;600;700' } },
    preview: {
      bg: '#ffffff', cardBg: '#ffffff', text: '#111827', accent: '#111827', muted: '#6b7280', border: '#e5e7eb',
    },
    css: ({ primary, heading, body }) => `
      body { background: #f4f4f2; margin: 0; padding: 24px; font-family: '${body}', 'Helvetica Neue', Arial, sans-serif; }
      .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e7eb; }
      .header { padding: 44px 40px 30px; border-bottom: 1px solid #e5e7eb; }
      .header-label { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: ${primary}; margin-bottom: 14px; }
      .subject-line { font-family: '${heading}', Georgia, serif; font-size: 32px; font-weight: 600; color: #111827; line-height: 1.15; margin: 0; letter-spacing: -0.5px; }
      .body { padding: 36px 40px; }
      .intro { font-size: 17px; line-height: 1.75; color: #374151; margin-bottom: 32px; }
      .intro::first-letter { font-family: '${heading}', Georgia, serif; font-size: 52px; font-weight: 600; float: left; line-height: 0.8; padding: 6px 10px 0 0; color: ${primary}; }
      .section-title { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: ${primary}; margin-bottom: 16px; }
      .key-points { list-style: none; padding: 0; margin: 0 0 32px; }
      .key-points li { font-size: 15px; line-height: 1.7; color: #374151; padding: 14px 0; border-bottom: 1px solid #f3f4f6; display: flex; gap: 14px; }
      .key-points li::before { content: '→'; color: ${primary}; font-weight: 700; flex-shrink: 0; }
      .opinion { background: #f9fafb; border-left: 3px solid ${primary}; padding: 22px 26px; margin-bottom: 32px; }
      .opinion p { font-size: 16px; line-height: 1.7; color: #4b5563; font-style: italic; }
      .cta-wrapper { text-align: center; padding: 8px 0 16px; }
      .cta-btn { display: inline-block; background: ${primary}; color: #ffffff; font-weight: 700; font-size: 14px; letter-spacing: 0.3px; padding: 15px 34px; text-decoration: none; border-radius: 2px; }
      .footer { padding: 26px 40px; border-top: 1px solid #e5e7eb; text-align: center; }
      .footer p { font-size: 12px; color: #9ca3af; }
    `,
  },
  {
    id: 'dark-luxury',
    name: 'Dark Luxury',
    description: 'Élégant, premium, sophistiqué',
    icon: '◆',
    fonts: { heading: { name: 'Cormorant Garamond', weights: '400;500;600;700' }, body: { name: 'EB Garamond', weights: '400;500;600' } },
    preview: {
      bg: '#0d0d0d', cardBg: '#121212', text: '#f5f0e8', accent: '#c9a84c', muted: '#8a8178', border: '#222020',
    },
    css: ({ primary, heading, body }) => `
      body { background: #050505; margin: 0; padding: 24px; font-family: '${body}', Georgia, 'Times New Roman', serif; }
      .wrapper { max-width: 600px; margin: 0 auto; background: #0d0d0d; border: 1px solid #1e1e1e; }
      .header { padding: 52px 44px 36px; border-bottom: 1px solid #1e1e1e; background: linear-gradient(180deg, #131210 0%, #0d0d0d 100%); }
      .header-label { font-size: 10px; font-weight: 500; letter-spacing: 4px; text-transform: uppercase; color: ${primary}; margin-bottom: 18px; }
      .subject-line { font-family: '${heading}', Georgia, serif; font-size: 38px; font-weight: 500; color: #f5f0e8; line-height: 1.15; margin: 0; letter-spacing: -0.5px; }
      .body { padding: 42px 44px; }
      .intro { font-size: 18px; line-height: 1.85; color: #c5bfb8; margin-bottom: 38px; font-weight: 400; }
      .section-title { font-size: 10px; font-weight: 600; letter-spacing: 4px; text-transform: uppercase; color: ${primary}; margin-bottom: 20px; }
      .key-points { list-style: none; padding: 0; margin: 0 0 38px; }
      .key-points li { font-size: 16px; line-height: 1.8; color: #a89f96; padding: 16px 0; border-bottom: 1px solid #1e1e1e; display: flex; gap: 18px; }
      .key-points li::before { content: '—'; color: ${primary}; font-weight: 400; flex-shrink: 0; }
      .opinion { border: 1px solid #1e1e1e; border-top: 2px solid ${primary}; padding: 26px 30px; margin-bottom: 38px; background: #0a0a0a; }
      .opinion p { font-size: 17px; line-height: 1.8; color: #b8b0a6; font-style: italic; }
      .cta-wrapper { text-align: center; padding: 10px 0 16px; }
      .cta-btn { display: inline-block; background: transparent; color: ${primary}; font-weight: 600; font-size: 12px; letter-spacing: 3px; text-transform: uppercase; padding: 16px 40px; text-decoration: none; border: 1px solid ${primary}; }
      .footer { padding: 26px 44px; border-top: 1px solid #1e1e1e; text-align: center; }
      .footer p { font-size: 11px; color: #4d4640; letter-spacing: 1px; }
    `,
  },
  {
    id: 'editorial-warm',
    name: 'Editorial Warm',
    description: 'Magazine, chaleureux, inspirant',
    icon: '◉',
    fonts: { heading: { name: 'Playfair Display', weights: '500;600;700;800' }, body: { name: 'Lora', weights: '400;500;600' } },
    preview: {
      bg: '#faf6f0', cardBg: '#fffdf8', text: '#2c1810', accent: '#d4541a', muted: '#8b7355', border: '#e8ddd0',
    },
    css: ({ primary, secondary, heading, body }) => `
      body { background: #ece2d5; margin: 0; padding: 24px; font-family: '${body}', Georgia, serif; }
      .wrapper { max-width: 600px; margin: 0 auto; background: #faf6f0; }
      .header { padding: 46px 44px 34px; background: #2c1810; }
      .header-label { font-size: 10px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: ${primary}; margin-bottom: 14px; }
      .subject-line { font-family: '${heading}', Georgia, serif; font-size: 36px; font-weight: 800; color: #faf6f0; line-height: 1.15; margin: 0; }
      .body { padding: 38px 44px; }
      .intro { font-size: 18px; line-height: 1.8; color: #3d2b1f; margin-bottom: 34px; font-weight: 400; border-left: 4px solid ${primary}; padding-left: 22px; }
      .section-title { font-family: '${heading}', Georgia, serif; font-size: 20px; font-weight: 700; color: ${primary}; margin-bottom: 16px; }
      .key-points { list-style: none; padding: 0; margin: 0 0 34px; }
      .key-points li { font-size: 16px; line-height: 1.7; color: #4a3728; padding: 14px 0; border-bottom: 1px dashed #d4c4b4; display: flex; gap: 14px; }
      .key-points li::before { content: '◆'; color: ${primary}; font-size: 9px; margin-top: 7px; flex-shrink: 0; }
      .opinion { background: #f0e6d8; padding: 26px 28px; margin-bottom: 34px; border-radius: 2px; }
      .opinion p { font-size: 17px; line-height: 1.8; color: #5c3d2a; font-style: italic; }
      .cta-wrapper { text-align: center; padding: 8px 0 16px; }
      .cta-btn { display: inline-block; background: ${primary}; color: #faf6f0; font-weight: 700; font-size: 14px; padding: 15px 34px; text-decoration: none; letter-spacing: 0.5px; border-radius: 2px; }
      .footer { padding: 26px 44px; border-top: 2px solid #e8ddd0; text-align: center; background: #f0e6d8; }
      .footer p { font-size: 12px; color: #8b7355; }
    `,
  },
  {
    id: 'y2k-vibes',
    name: 'Y2K Vibes',
    description: 'Futuriste, audacieux, digital',
    icon: '◈',
    fonts: { heading: { name: 'Orbitron', weights: '500;700;900' }, body: { name: 'Space Mono', weights: '400;700' } },
    preview: {
      bg: '#0d0221', cardBg: '#160a35', text: '#d8c8ff', accent: '#ff00ff', muted: '#9090d0', border: '#2a0a5e',
    },
    css: ({ primary, heading, body }) => `
      body { background: #050112; margin: 0; padding: 24px; font-family: '${body}', 'Courier New', monospace; }
      .wrapper { max-width: 600px; margin: 0 auto; background: #0d0221; border: 1px solid #2a0a5e; position: relative; overflow: hidden; }
      .wrapper::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, ${primary}, #00ffff, #ff00ff, ${primary}); }
      .header { padding: 42px 40px; background: linear-gradient(135deg, #0d0221 0%, #1a0a3d 100%); border-bottom: 1px solid #2a0a5e; }
      .header-label { font-size: 10px; font-weight: 700; letter-spacing: 4px; text-transform: uppercase; color: #00ffff; margin-bottom: 14px; }
      .subject-line { font-family: '${heading}', 'Courier New', monospace; font-size: 26px; font-weight: 900; background: linear-gradient(135deg, #00ffff, #ff00ff); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; line-height: 1.25; margin: 0; }
      .body { padding: 36px 40px; }
      .intro { font-size: 14px; line-height: 1.85; color: #b0a0ff; margin-bottom: 32px; }
      .section-title { font-family: '${heading}', monospace; font-size: 11px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: #00ffff; margin-bottom: 16px; }
      .key-points { list-style: none; padding: 0; margin: 0 0 32px; }
      .key-points li { font-size: 13px; line-height: 1.7; color: #b0a8e0; padding: 11px 0; border-bottom: 1px solid #1a0a3d; display: flex; gap: 12px; }
      .key-points li::before { content: '>//'; color: #ff00ff; font-weight: 700; flex-shrink: 0; }
      .opinion { border: 1px solid #2a0a5e; background: #0a0118; padding: 22px 26px; margin-bottom: 32px; position: relative; }
      .opinion::before { content: '// HOT TAKE'; font-size: 9px; letter-spacing: 2px; color: #ff00ff; display: block; margin-bottom: 10px; }
      .opinion p { font-size: 13px; line-height: 1.75; color: #a098d0; }
      .cta-wrapper { text-align: center; padding: 10px 0 16px; }
      .cta-btn { display: inline-block; background: linear-gradient(135deg, ${primary}, #7c3aed); color: #ffffff; font-weight: 700; font-size: 13px; letter-spacing: 2px; text-transform: uppercase; padding: 15px 34px; text-decoration: none; clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%); }
      .footer { padding: 24px 40px; border-top: 1px solid #2a0a5e; text-align: center; }
      .footer p { font-size: 11px; color: #4a3a7e; letter-spacing: 2px; }
    `,
  },
  {
    id: 'warm-cozy',
    name: 'Warm & Cozy',
    description: 'Doux, bienveillant, comme à la maison',
    icon: '◎',
    fonts: { heading: { name: 'Quicksand', weights: '500;600;700' }, body: { name: 'Nunito', weights: '400;600;700' } },
    preview: {
      bg: '#fef9f0', cardBg: '#ffffff', text: '#3d2b1f', accent: '#e8956d', muted: '#a08060', border: '#eeddd0',
    },
    css: ({ primary, secondary, heading, body }) => `
      body { background: #f3e9da; margin: 0; padding: 24px; font-family: '${body}', 'Segoe UI', sans-serif; }
      .wrapper { max-width: 600px; margin: 0 auto; background: #fef9f0; border-radius: 20px; overflow: hidden; box-shadow: 0 6px 30px rgba(100,50,20,0.12); }
      .header { padding: 42px 40px; background: linear-gradient(135deg, ${primary} 0%, ${secondary || '#f4a47a'} 100%); }
      .header-label { font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.8); margin-bottom: 12px; }
      .subject-line { font-family: '${heading}', sans-serif; font-size: 30px; font-weight: 700; color: #ffffff; line-height: 1.2; margin: 0; }
      .body { padding: 38px 40px; }
      .intro { font-size: 17px; line-height: 1.85; color: #4a3525; margin-bottom: 32px; }
      .section-title { font-family: '${heading}', sans-serif; font-size: 16px; font-weight: 700; color: ${primary}; margin-bottom: 16px; }
      .key-points { list-style: none; padding: 0; margin: 0 0 32px; }
      .key-points li { font-size: 15px; line-height: 1.75; color: #5a4030; padding: 16px 20px; margin-bottom: 10px; background: #fef3e8; border-radius: 14px; display: flex; gap: 12px; }
      .key-points li::before { content: '☕'; flex-shrink: 0; }
      .opinion { background: linear-gradient(135deg, #fef3e8, #fdeee0); border-radius: 18px; padding: 26px; margin-bottom: 32px; }
      .opinion p { font-size: 16px; line-height: 1.8; color: #6a4535; font-style: italic; }
      .cta-wrapper { text-align: center; padding: 8px 0 16px; }
      .cta-btn { display: inline-block; background: ${primary}; color: #ffffff; font-weight: 700; font-size: 15px; padding: 16px 40px; text-decoration: none; border-radius: 50px; letter-spacing: 0.3px; box-shadow: 0 6px 18px rgba(232,149,109,0.35); }
      .footer { padding: 26px 40px; text-align: center; background: #fef3e8; }
      .footer p { font-size: 12px; color: #a08060; }
    `,
  },
  {
    id: 'neon-future',
    name: 'Neon Future',
    description: 'Cyberpunk, tech, avant-garde',
    icon: '◇',
    fonts: { heading: { name: 'Chakra Petch', weights: '500;600;700' }, body: { name: 'Share Tech Mono', weights: '400' } },
    preview: {
      bg: '#060610', cardBg: '#0b0b1c', text: '#e0e0ff', accent: '#00ff88', muted: '#6060a0', border: '#0e1e36',
    },
    css: ({ heading, body }) => `
      body { background: #020208; margin: 0; padding: 24px; font-family: '${body}', 'Courier New', monospace; }
      .wrapper { max-width: 600px; margin: 0 auto; background: #060610; border: 1px solid #0a1a30; position: relative; }
      .header { padding: 42px 40px; border-bottom: 1px solid #0a1a30; background: #080814; }
      .header-label { font-size: 10px; letter-spacing: 4px; text-transform: uppercase; color: #00ff88; margin-bottom: 14px; }
      .subject-line { font-family: '${heading}', monospace; font-size: 26px; font-weight: 700; color: #e0e0ff; line-height: 1.25; margin: 0; text-shadow: 0 0 24px rgba(0,255,136,0.35); }
      .body { padding: 36px 40px; }
      .intro { font-size: 14px; line-height: 1.85; color: #9a9ad0; margin-bottom: 32px; }
      .section-title { font-family: '${heading}', monospace; font-size: 11px; font-weight: 600; letter-spacing: 4px; text-transform: uppercase; color: #00ff88; margin-bottom: 16px; border-left: 2px solid #00ff88; padding-left: 12px; }
      .key-points { list-style: none; padding: 0; margin: 0 0 32px; }
      .key-points li { font-size: 13px; line-height: 1.7; color: #8080c0; padding: 13px 0; border-bottom: 1px solid #0a0a20; display: flex; gap: 12px; }
      .key-points li::before { content: '▸'; color: #00ff88; flex-shrink: 0; }
      .opinion { border: 1px solid #0a1a30; border-left: 2px solid #00ff88; padding: 22px 26px; margin-bottom: 32px; background: #080810; }
      .opinion p { font-size: 13px; line-height: 1.75; color: #7070b0; }
      .cta-wrapper { text-align: center; padding: 10px 0 16px; }
      .cta-btn { display: inline-block; background: transparent; color: #00ff88; font-weight: 600; font-size: 13px; letter-spacing: 3px; text-transform: uppercase; padding: 15px 34px; text-decoration: none; border: 1px solid #00ff88; box-shadow: 0 0 24px rgba(0,255,136,0.25), inset 0 0 24px rgba(0,255,136,0.05); }
      .footer { padding: 24px 40px; border-top: 1px solid #0a0a20; text-align: center; }
      .footer p { font-size: 11px; color: #2a2a50; letter-spacing: 2px; }
    `,
  },
]

export const POPULAR_FONTS = [
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins',
  'Raleway', 'Nunito', 'Source Sans Pro', 'Ubuntu', 'Oswald', 'Merriweather',
  'Playfair Display', 'Lora', 'PT Serif', 'Crimson Text', 'EB Garamond',
  'Libre Baskerville', 'Cormorant Garamond', 'DM Serif Display',
  'Space Grotesk', 'DM Sans', 'Plus Jakarta Sans', 'Syne', 'Outfit',
  'Figtree', 'Bricolage Grotesque', 'Cabinet Grotesk',
  'Josefin Sans', 'Quicksand', 'Comfortaa',
  'Space Mono', 'IBM Plex Mono', 'Fira Code', 'Source Code Pro',
  'Bebas Neue', 'Anton', 'Passion One', 'Black Han Sans',
]

export function getTheme(styleName) {
  return AESTHETIC_STYLES.find((s) => s.name === styleName) || AESTHETIC_STYLES[0]
}

/* ─────────────── SOURCE MEDIA ─────────────── */

function youtubeId(url = '') {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([\w-]{11})/)
  return m ? m[1] : null
}

function cleanExcerpt(text = '', max = 220) {
  const t = text.replace(/\s+/g, ' ').replace(/^(title|url source|markdown content)\s*:.*?(\.|\n)/i, '').trim()
  return t.length > max ? t.slice(0, max).trim() + '…' : t
}

function domainOf(url = '') {
  try { return new URL(url).hostname.replace(/^www\./, '') } catch { return url.replace(/^https?:\/\//, '').split('/')[0] }
}

export function handleFor(type, settings) {
  const name = settings?.creatorName?.trim()
  if (type === 'instagram') {
    const raw = (settings?.instagram || '').split('?')[0]
    const slug = raw.split('/').filter(Boolean).pop()
    if (slug && !slug.includes('instagram.com')) return '@' + slug.replace('@', '')
    return name ? '@' + name.toLowerCase().replace(/\s+/g, '') : '@createur'
  }
  return name || ({ linkedin: 'Votre profil', twitter: '@createur', tiktok: '@createur', threads: '@createur' }[type] || 'Le créateur')
}

const PLATFORM_META = {
  instagram: { label: 'Instagram', sub: 'Post Instagram', color: '#E1306C',
    avatar: 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)', cta: 'Voir le post sur Instagram' },
  linkedin:  { label: 'LinkedIn', sub: 'Publication LinkedIn', color: '#0A66C2',
    avatar: '#0A66C2', cta: 'Voir la publication' },
  twitter:   { label: 'X', sub: 'Post sur X', color: '#000000', avatar: '#000000', cta: 'Voir le post' },
  threads:   { label: 'Threads', sub: 'Post Threads', color: '#000000', avatar: '#000000', cta: 'Voir sur Threads' },
  tiktok:    { label: 'TikTok', sub: 'Vidéo TikTok', color: '#010101',
    avatar: 'linear-gradient(45deg,#25F4EE,#000,#FE2C55)', cta: 'Voir sur TikTok' },
}

function renderSourceMedia(source, p) {
  if (!source || !source.url) return ''
  const { type, url } = source
  const accent = p.accent, text = p.text, muted = p.muted, border = p.border, card = p.cardBg

  // ── YOUTUBE : real thumbnail + play overlay ──
  if (type === 'youtube') {
    const id = youtubeId(url)
    if (!id) return ''
    const thumb = `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    return `
      <a href="${url}" target="_blank" rel="noreferrer" style="display:block;text-decoration:none;border:1px solid ${border};border-radius:16px;overflow:hidden;margin:0 0 34px;background:${card};">
        <div style="position:relative;width:100%;aspect-ratio:16/9;overflow:hidden;background:#000;">
          <img src="${thumb}" alt="Vignette YouTube" style="width:100%;height:100%;object-fit:cover;display:block;" />
          <span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:68px;height:48px;background:#FF0000;border-radius:14px;box-shadow:0 4px 16px rgba(0,0,0,0.4);"></span>
          <span style="position:absolute;top:50%;left:50%;transform:translate(-42%,-50%);border-left:20px solid #fff;border-top:12px solid transparent;border-bottom:12px solid transparent;"></span>
        </div>
        <div style="padding:13px 16px;display:flex;align-items:center;gap:9px;">
          <span style="display:inline-block;width:18px;height:18px;background:#FF0000;border-radius:4px;position:relative;flex-shrink:0;">
            <span style="position:absolute;top:50%;left:52%;transform:translate(-50%,-50%);border-left:6px solid #fff;border-top:4px solid transparent;border-bottom:4px solid transparent;"></span>
          </span>
          <span style="font-size:13px;font-weight:700;color:${text};">Regarder la vidéo</span>
          <span style="margin-left:auto;font-size:12px;color:${muted};">youtube.com</span>
        </div>
      </a>`
  }

  // ── INSTAGRAM / LINKEDIN / X / TIKTOK : recreated post card ──
  if (PLATFORM_META[type]) {
    const m = PLATFORM_META[type]
    const handle = source.handle
    const initial = (handle || m.label).replace('@', '').charAt(0).toUpperCase()
    const excerpt = cleanExcerpt(source.excerpt, 260)
    const captionHtml = excerpt
      ? `<div style="padding:4px 16px 14px;font-size:14px;line-height:1.6;color:${text};">${excerpt}</div>`
      : ''
    const reactions = type === 'linkedin'
      ? `👍 💬 ↗  ·  Réseau`
      : type === 'instagram'
        ? `♥&nbsp;&nbsp; 💬&nbsp;&nbsp; ➦&nbsp;&nbsp;&nbsp;&nbsp; 🔖`
        : `♥&nbsp;&nbsp; 💬&nbsp;&nbsp; ↗`
    return `
      <div style="border:1px solid ${border};border-radius:16px;overflow:hidden;margin:0 0 34px;background:${card};">
        <div style="display:flex;align-items:center;gap:11px;padding:13px 16px;">
          <span style="width:38px;height:38px;border-radius:50%;background:${m.avatar};display:inline-block;padding:2px;box-sizing:border-box;flex-shrink:0;">
            <span style="display:flex;width:100%;height:100%;border-radius:50%;background:${card};align-items:center;justify-content:center;font-size:15px;font-weight:700;color:${text};">${initial}</span>
          </span>
          <span style="line-height:1.25;">
            <span style="display:block;font-size:13px;font-weight:700;color:${text};">${handle}</span>
            <span style="display:block;font-size:11px;color:${muted};">${m.sub}</span>
          </span>
          <span style="margin-left:auto;font-size:18px;color:${muted};letter-spacing:1px;">···</span>
        </div>
        ${captionHtml}
        <div style="padding:10px 16px;border-top:1px solid ${border};display:flex;align-items:center;gap:6px;font-size:14px;color:${muted};">
          <span>${reactions}</span>
          <a href="${url}" target="_blank" rel="noreferrer" style="margin-left:auto;font-size:12px;font-weight:700;color:${m.color};text-decoration:none;">${m.cta} →</a>
        </div>
      </div>`
  }

  // ── URL / ARTICLE : link card ──
  if (type === 'url') {
    const excerpt = cleanExcerpt(source.excerpt, 150)
    return `
      <a href="${url}" target="_blank" rel="noreferrer" style="display:block;text-decoration:none;border:1px solid ${border};border-radius:16px;padding:18px 20px;margin:0 0 34px;background:${card};">
        <div style="font-size:10px;letter-spacing:2px;text-transform:uppercase;color:${accent};font-weight:700;margin-bottom:7px;">Article&nbsp;·&nbsp;${domainOf(url)}</div>
        ${excerpt ? `<div style="font-size:14px;line-height:1.6;color:${text};margin-bottom:10px;">${excerpt}</div>` : ''}
        <div style="font-size:12px;font-weight:700;color:${accent};">Lire l'article →</div>
      </a>`
  }

  return ''
}

/* ─────────────── FONTS ─────────────── */

function buildFontLinks(theme, brandFont) {
  const families = []
  const heading = theme.fonts?.heading
  if (heading) families.push(`family=${encodeURIComponent(heading.name)}:wght@${heading.weights}`)

  const useBrand = brandFont && brandFont !== 'Inter'
  if (useBrand) {
    families.push(`family=${encodeURIComponent(brandFont)}:wght@300;400;600;700`)
  } else if (theme.fonts?.body) {
    families.push(`family=${encodeURIComponent(theme.fonts.body.name)}:wght@${theme.fonts.body.weights}`)
  }

  const headingName = heading?.name || 'Georgia'
  const bodyName = useBrand ? brandFont : (theme.fonts?.body?.name || 'Helvetica')
  const link = families.length
    ? `<link href="https://fonts.googleapis.com/css2?${families.join('&')}&display=swap" rel="stylesheet" />`
    : ''
  return { link, headingName, bodyName }
}

/* ─────────────── SOCIAL FOOTER ─────────────── */

function buildSocialFooterHtml(settings) {
  if (!settings?.sections?.socialFooter) return ''

  const links = [
    settings.youtube   && { url: settings.youtube,   label: 'YouTube',   icon: '▶' },
    settings.instagram && { url: settings.instagram, label: 'Instagram',  icon: '◉' },
    settings.linkedin  && { url: settings.linkedin,  label: 'LinkedIn',   icon: 'in' },
    settings.tiktok    && { url: settings.tiktok,    label: 'TikTok',     icon: '♪' },
    settings.twitter   && { url: settings.twitter,   label: 'X',          icon: '𝕏' },
    settings.threads   && { url: settings.threads,   label: 'Threads',    icon: '@' },
    settings.website   && { url: settings.website,   label: 'Site',       icon: '↗' },
  ].filter(Boolean)

  const logoHtml = settings.logoUrl
    ? `<img src="${settings.logoUrl}" alt="${settings.creatorName || ''}" style="max-height:32px;max-width:100px;object-fit:contain;display:block;margin:0 auto 8px;" />`
    : ''

  const socialHtml = links.length > 0
    ? `<div style="margin:12px 0 0;display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
        ${links.map(l => `<a href="${l.url}" target="_blank" rel="noreferrer" style="display:inline-block;padding:5px 12px;border:1px solid currentColor;border-radius:99px;font-size:12px;text-decoration:none;color:inherit;opacity:0.7;">${l.icon} ${l.label}</a>`).join('\n        ')}
      </div>`
    : ''

  return `<div style="border-top:1px solid rgba(125,125,125,0.2);margin-top:16px;padding-top:24px;text-align:center;">
      ${logoHtml}
      ${settings.creatorName ? `<p style="font-weight:700;font-size:14px;margin:0 0 4px;">${settings.creatorName}</p>` : ''}
      ${settings.bio ? `<p style="font-size:12px;opacity:0.6;margin:0 0 8px;">${settings.bio}</p>` : ''}
      ${socialHtml}
    </div>`
}

/* ─────────────── MAIN ─────────────── */

export function generateNewsletterHTML(content, theme, brand, settings, source) {
  const { subject, intro, keyPoints, personalOpinion, quote, cta } = content
  const { link: fontLink, headingName, bodyName } = buildFontLinks(theme, brand.font)
  const css = theme.css({
    primary: brand.primaryColor,
    secondary: brand.secondaryColor,
    heading: headingName,
    body: bodyName,
  })
  const ctaText = cta || settings?.defaultCTA || 'Lire la suite →'

  const headerLogoHtml = brand.logoUrl
    ? `<img src="${brand.logoUrl}" alt="Logo" style="max-height:40px;max-width:150px;object-fit:contain;margin-bottom:20px;display:block;" />`
    : ''

  const issueDate = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  const kicker = settings?.creatorName
    ? `${settings.creatorName} · ${issueDate}`
    : `Newsletter · ${issueDate}`

  const sourceMediaHtml = renderSourceMedia(source, theme.preview)

  const keyPointsHtml = (keyPoints || [])
    .map((pt) => `<li>${pt}</li>`)
    .join('\n            ')

  const quoteHtml = quote && settings?.sections?.quote
    ? `<blockquote style="border-left:3px solid ${brand.primaryColor};margin:0 0 32px;padding:12px 20px;font-style:italic;opacity:0.8;">"${quote}"</blockquote>`
    : ''

  const socialFooter = buildSocialFooterHtml(settings)

  const signature = settings?.signature
    ? `<p style="font-size:14px;margin-top:24px;opacity:0.7;font-style:italic;">${settings.signature}</p>`
    : ''

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
  ${fontLink}
  <style>${css}</style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      ${headerLogoHtml}
      <p class="header-label">${kicker}</p>
      <h1 class="subject-line">${subject}</h1>
    </div>
    <div class="body">
      ${sourceMediaHtml}

      ${settings?.sections?.intro !== false ? `<p class="intro">${intro}</p>` : ''}

      ${settings?.sections?.keyPoints !== false ? `
      <p class="section-title">Points clés</p>
      <ul class="key-points">
            ${keyPointsHtml}
      </ul>` : ''}

      ${quoteHtml}

      ${settings?.sections?.opinion !== false ? `
      <p class="section-title">Mon avis</p>
      <div class="opinion">
        <p>${personalOpinion}</p>
      </div>` : ''}

      ${signature}

      ${settings?.sections?.cta !== false ? `
      <div class="cta-wrapper">
        <a href="#" class="cta-btn">${ctaText}</a>
      </div>` : ''}
    </div>
    <div class="footer">
      ${socialFooter}
      <p style="font-size:11px;opacity:0.4;margin-top:16px;">
        Vous recevez cet email car vous êtes abonné(e).
        <a href="#" style="color:inherit;">Se désabonner</a>
      </p>
    </div>
  </div>
</body>
</html>`
}
