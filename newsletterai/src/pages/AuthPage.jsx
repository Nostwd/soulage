import { useState } from 'react'
import { apiFetch, setToken } from '../utils/api'
import Mascot from '../components/Mascot'

export default function AuthPage({ onAuth }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await apiFetch(`/api/auth/${mode}`, {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      setToken(data.token)
      onAuth(data.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FFFDF5] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <Mascot mood={mode === 'login' ? 'happy' : 'wow'} className="w-16 h-16 mx-auto mb-3" />
          <h1 className="font-display text-3xl text-[#202020] tracking-wide">Soulage</h1>
          <p className="text-sm text-stone-500 mt-1">
            {mode === 'login' ? 'Content de te revoir.' : 'Crée ton compte en 30 secondes.'}
          </p>
        </div>

        {/* Card */}
        <div className="card p-6 space-y-4">
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                className="field"
                placeholder="vous@exemple.fr"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoFocus
              />
            </div>
            <div>
              <label className="label">Mot de passe</label>
              <input
                type="password"
                className="field"
                placeholder={mode === 'register' ? '8 caractères minimum' : '••••••••'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={mode === 'register' ? 8 : 1}
              />
            </div>

            {error && (
              <p className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button type="submit" className="btn-dark w-full mt-1" disabled={loading}>
              {loading
                ? 'En cours…'
                : mode === 'login' ? 'Connexion' : 'Créer le compte'}
            </button>
          </form>

          <div className="border-t border-stone-100 pt-3 text-center">
            {mode === 'login' ? (
              <p className="text-xs text-stone-400">
                Pas encore de compte ?{' '}
                <button onClick={() => { setMode('register'); setError('') }} className="text-stone-600 underline underline-offset-2 hover:text-stone-900">
                  S'inscrire
                </button>
              </p>
            ) : (
              <p className="text-xs text-stone-400">
                Déjà un compte ?{' '}
                <button onClick={() => { setMode('login'); setError('') }} className="text-stone-600 underline underline-offset-2 hover:text-stone-900">
                  Se connecter
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
