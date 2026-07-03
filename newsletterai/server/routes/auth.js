import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { randomUUID } from 'crypto'
import { findUserByEmail, createUser } from '../db/storage.js'

const router = Router()

router.post('/register', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Email et mot de passe requis' })
  if (password.length < 8) return res.status(400).json({ error: 'Mot de passe trop court (8 caractères min.)' })
  if (findUserByEmail(email)) return res.status(409).json({ error: 'Cet email est déjà utilisé' })

  const passwordHash = await bcrypt.hash(password, 12)
  const user = createUser({ id: randomUUID(), email, passwordHash, createdAt: new Date().toISOString() })
  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '30d' })
  res.status(201).json({ token, user: { id: user.id, email: user.email } })
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Email et mot de passe requis' })

  const user = findUserByEmail(email)
  if (!user) return res.status(401).json({ error: 'Email ou mot de passe incorrect' })

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) return res.status(401).json({ error: 'Email ou mot de passe incorrect' })

  const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '30d' })
  res.json({ token, user: { id: user.id, email: user.email } })
})

export default router
