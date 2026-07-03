import Anthropic from '@anthropic-ai/sdk'
import { Router } from 'express'
import { requireAuth } from '../middleware/requireAuth.js'

const router = Router()

router.post('/generate', requireAuth, async (req, res) => {
  const { systemPrompt, userPrompt, image } = req.body
  if (!systemPrompt || !userPrompt) {
    return res.status(400).json({ error: 'systemPrompt et userPrompt sont requis' })
  }

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  // Si une capture d'écran est fournie, on l'envoie en bloc image (vision)
  const userContent = image && image.data
    ? [
        { type: 'image', source: { type: 'base64', media_type: image.mediaType || 'image/png', data: image.data } },
        { type: 'text', text: userPrompt },
      ]
    : userPrompt

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4096,
      system: systemPrompt,
      messages: [{ role: 'user', content: userContent }],
    })

    // Récupère le premier bloc texte (robuste même si d'autres blocs précèdent)
    const text = message.content.find((b) => b.type === 'text')?.text ?? ''
    res.json({ content: text })
  } catch (err) {
    console.error('Anthropic error:', err.message)
    const status = err.status ?? 500
    res.status(status).json({ error: err.message || 'Erreur lors de la génération' })
  }
})

export default router
