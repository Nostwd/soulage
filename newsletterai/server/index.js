import { config } from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
config({ path: join(dirname(fileURLToPath(import.meta.url)), '.env') })
import express from 'express'
import cors from 'cors'
import authRouter from './routes/auth.js'
import userRouter from './routes/user.js'
import generateRouter from './routes/generate.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors({ origin: 'http://localhost:5173', credentials: true }))
app.use(express.json({ limit: '2mb' }))

app.use('/api/auth', authRouter)
app.use('/api', userRouter)
app.use('/api', generateRouter)

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
