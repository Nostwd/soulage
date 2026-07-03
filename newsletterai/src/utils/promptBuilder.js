const TONE_DESCRIPTIONS = {
  'ami proche': `Tu écris comme tu parlerais à un ami proche : chaleureux, direct, personnel. Tu utilises "tu", tu partages tes vraies émotions. Le lecteur a l'impression que tu lui écris personnellement.`,
  mentor: `Tu es un mentor bienveillant. Tu guides sans donner de leçons, tu inspires sans être condescendant. Tu partages tes propres erreurs et leçons avec sincérité.`,
  expert: `Tu es une référence dans ton domaine. Tu écris avec autorité, précision et profondeur. Tu analyses, tu cites des faits, tu déconstruis les idées reçues avec rigueur.`,
  provocateur: `Tu dis tout haut ce que tout le monde pense tout bas. Tu challenges les conventions, tu prends position. Ton ton est franc, parfois mordant, toujours honnête.`,
}

const PLATFORM_LABELS = {
  youtube: 'vidéo YouTube',
  instagram: 'post Instagram',
  linkedin: 'post LinkedIn',
  tiktok: 'vidéo TikTok',
  twitter: 'post X',
  threads: 'post Threads',
  url: 'article ou page web',
  pdf: 'document PDF',
  text: 'texte ou sujet',
}

const LENGTH_GUIDE = {
  court: `## LONGUEUR : COURT (digest)
Va droit à l'essentiel. Intro de 1-2 phrases, 3 points clés d'UNE phrase chacun, avis personnel en 1 phrase. Zéro remplissage.`,
  moyen: `## LONGUEUR : MOYEN
Équilibré. Intro de 3-4 phrases, 3-4 points clés de 1-2 phrases, avis personnel de 2-3 phrases.`,
  long: `## LONGUEUR : LONG
Développé et fouillé. Intro de 4-5 phrases qui pose le contexte, 4-5 points clés développés en 2-3 phrases chacun, avis personnel nuancé de 3-4 phrases.`,
}

const FORMAT_GUIDE = {
  'édito perso': `## TYPE : ÉDITO PERSONNEL
Ta voix et ton point de vue structurent tout le texte. Tu pars du contenu source, mais c'est TON regard, tes prises de position et ton vécu qui portent la newsletter.`,
  'résumé': `## TYPE : RÉSUMÉ
Synthétise fidèlement le contenu source. Objectif : faire gagner du temps au lecteur en lui livrant l'essentiel à retenir, de façon claire et factuelle. Reste fidèle aux informations de la source.`,
  'revue de presse': `## TYPE : REVUE DE PRESSE
Présente le contenu comme une curation de plusieurs angles. Chaque point clé correspond à une actualité, un éclairage ou une info distincte, avec une courte mise en perspective.`,
}

export function buildSystemPrompt(settings, { style, tone, length, format } = {}) {
  const voiceTone = tone || settings.voiceTone
  const toneDesc = TONE_DESCRIPTIONS[voiceTone] || TONE_DESCRIPTIONS['ami proche']
  const lengthGuide = LENGTH_GUIDE[length] || LENGTH_GUIDE.moyen
  const formatGuide = FORMAT_GUIDE[format] || FORMAT_GUIDE['édito perso']
  const activeSections = settings.sections || {}
  const creatorName = settings.creatorName || 'ce créateur'
  const bio = settings.bio ? `Bio : ${settings.bio}` : ''
  const ctaText = settings.defaultCTA || 'Lire la suite →'
  const signature = settings.signature ? `\n\nSignature : ${settings.signature}` : ''
  const introHook = settings.introHook ? `\nAccroche d'intro préférée : "${settings.introHook}"` : ''

  const sectionsList = [
    activeSections.intro !== false && '- intro : paragraphe d\'accroche percutant',
    activeSections.keyPoints !== false && '- keyPoints : tableau de 3-5 points clés développés',
    activeSections.opinion !== false && '- personalOpinion : avis personnel sincère',
    activeSections.quote && '- quote : citation marquante liée au sujet',
    activeSections.cta !== false && `- cta : texte du bouton (défaut : "${ctaText}")`,
  ].filter(Boolean).join('\n')

  return `Tu es l'assistant éditorial de ${creatorName}.
${bio}

## TON DE VOIX : ${voiceTone}
${toneDesc}

## STYLE AESTHETIC : ${style}
Adapte l'énergie et la structure de la newsletter à ce style :
- Clean Minimal → concis, chaque mot compte, pas de superflu
- Dark Luxury → sophistiqué, premium, rythme lent et maîtrisé
- Editorial Warm → storytelling, vivant, images concrètes
- Y2K Vibes → punchy, références tech/digital, format dynamique
- Warm & Cozy → réconfortant, bienveillant, conversation autour d'un café
- Neon Future → avant-garde, visionnaire, prospectif${introHook}

${lengthGuide}

${formatGuide}

## SECTIONS À GÉNÉRER
${sectionsList}${signature}

## FORMAT DE RÉPONSE
Réponds UNIQUEMENT avec un objet JSON valide (pas de markdown, pas de backticks) :
{
  "subject": "Objet accrocheur (max 60 caractères)",
  "intro": "Paragraphe d'intro (3-4 phrases)",
  "keyPoints": ["Point 1 en 1-2 phrases", "Point 2", "Point 3", "Point 4"],
  "personalOpinion": "Avis personnel (2-3 phrases)",
  "quote": "Citation optionnelle (si activée, sinon null)",
  "cta": "Texte du bouton CTA"
}`
}

export function buildUserPrompt(source, opts = {}) {
  const sourceLabel = PLATFORM_LABELS[source.type] || 'contenu'
  const variationNote = opts.variation
    ? `\n\nIMPORTANT : propose une version SENSIBLEMENT DIFFÉRENTE de ce que tu produirais habituellement — autre angle d'accroche, autre objet, autre façon de formuler les points clés. Surprends avec une nouvelle approche.`
    : ''

  // Mode vision : le post est fourni en capture d'écran (Instagram, TikTok, X, Threads…)
  if (opts.hasImage) {
    const extra = source.content?.trim()
      ? `\n\nTexte additionnel fourni par le créateur :\n${source.content}\n`
      : ''
    return `Génère une newsletter à partir de ce ${sourceLabel}, fourni sous forme de CAPTURE D'ÉCRAN (image ci-jointe).

Observe attentivement l'image : lis la légende et tout texte visible, et appuie-toi aussi sur ce que montre le visuel. Base-toi UNIQUEMENT sur le contenu réel de CE post — ne raconte jamais l'histoire ou le fonctionnement de la plateforme elle-même, et n'invente pas d'informations absentes de l'image.${extra}

Transforme ce post en une newsletter engageante selon les instructions système.${variationNote}`
  }

  return `Génère une newsletter à partir de ce ${sourceLabel}.

CONTENU :
${source.content}

Transforme ce contenu en une newsletter engageante selon les instructions système.${variationNote}`
}
