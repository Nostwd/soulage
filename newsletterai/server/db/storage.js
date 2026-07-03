import { readFileSync, writeFileSync, existsSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DB_PATH = join(__dirname, 'users.json')

function readUsers() {
  if (!existsSync(DB_PATH)) return []
  try {
    return JSON.parse(readFileSync(DB_PATH, 'utf-8'))
  } catch {
    return []
  }
}

function writeUsers(users) {
  writeFileSync(DB_PATH, JSON.stringify(users, null, 2), 'utf-8')
}

export function findUserByEmail(email) {
  return readUsers().find(u => u.email === email) || null
}

export function findUserById(id) {
  return readUsers().find(u => u.id === id) || null
}

export function createUser({ id, email, passwordHash, createdAt }) {
  const users = readUsers()
  const user = { id, email, passwordHash, createdAt }
  users.push(user)
  writeUsers(users)
  return user
}
