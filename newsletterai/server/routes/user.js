import { Router } from 'express'
import { requireAuth } from '../middleware/requireAuth.js'
import { findUserById } from '../db/storage.js'

const router = Router()

router.get('/me', requireAuth, (req, res) => {
  const user = findUserById(req.user.id)
  if (!user) return res.status(404).json({ error: 'Utilisateur introuvable' })
  res.json({ id: user.id, email: user.email })
})

export default router
