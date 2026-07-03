import { createContext, useContext, useState, useEffect } from 'react'
import { getToken, clearToken, apiFetch } from '../utils/api'

export const DEFAULT_SETTINGS = {
  creatorName: '',
  bio: '',
  logoUrl: null,
  primaryColor: '#1a1917',
  secondaryColor: '#c17f24',
  font: 'Inter',
  voiceTone: 'ami proche',
  aestheticStyle: 'Clean Minimal',
  // Réseaux sociaux
  youtube: '',
  instagram: '',
  linkedin: '',
  tiktok: '',
  twitter: '',
  threads: '',
  website: '',
  // Structure newsletter
  sections: {
    intro: true,
    keyPoints: true,
    opinion: true,
    quote: false,
    cta: true,
    socialFooter: true,
  },
  defaultCTA: 'Lire la suite →',
  signature: '',
  introHook: '',
  // Export
  defaultFormat: 'html',
  includeImages: true,
}

function loadSettings() {
  try {
    const raw = localStorage.getItem('nai-settings')
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem('nai-history') || '[]')
  } catch {
    return []
  }
}

function loadTemplates() {
  try {
    return JSON.parse(localStorage.getItem('nai-templates') || '[]')
  } catch {
    return []
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [page, setPage] = useState('generate')
  const [settings, setSettings] = useState(loadSettings)
  const [history, setHistory] = useState(loadHistory)
  const [templates, setTemplates] = useState(loadTemplates)
  const [user, setUser] = useState(null)
  const [authChecked, setAuthChecked] = useState(false)

  useEffect(() => {
    const token = getToken()
    if (!token) { setAuthChecked(true); return }
    apiFetch('/api/me')
      .then(u => setUser(u))
      .catch(() => clearToken())
      .finally(() => setAuthChecked(true))
  }, [])

  function login(userData) {
    setUser(userData)
  }

  function logout() {
    clearToken()
    setUser(null)
  }

  function updateSettings(patch) {
    setSettings((prev) => {
      const next = { ...prev, ...patch }
      localStorage.setItem('nai-settings', JSON.stringify(next))
      return next
    })
  }

  function addToHistory(entry) {
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, 20)
      localStorage.setItem('nai-history', JSON.stringify(next))
      return next
    })
  }

  function addTemplate(tpl) {
    setTemplates((prev) => {
      const next = [{ ...tpl, id: Date.now() }, ...prev].slice(0, 20)
      localStorage.setItem('nai-templates', JSON.stringify(next))
      return next
    })
  }

  function removeTemplate(id) {
    setTemplates((prev) => {
      const next = prev.filter((t) => t.id !== id)
      localStorage.setItem('nai-templates', JSON.stringify(next))
      return next
    })
  }

  return (
    <AppContext.Provider value={{ page, setPage, settings, updateSettings, history, addToHistory, templates, addTemplate, removeTemplate, user, login, logout, authChecked }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
