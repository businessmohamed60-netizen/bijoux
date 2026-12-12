import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [info, setInfo] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setInfo(null)
    setBusy(true)

    if (mode === 'signup') {
      const { error: err } = await supabase.auth.signUp({ email, password })
      setBusy(false)
      if (err) {
        setError(
          err.message.includes('already registered')
            ? 'Un compte existe déjà avec cet email.'
            : 'La création du compte a échoué. Réessayez.',
        )
        return
      }
      setInfo('Compte créé. Bienvenue dans votre espace admin !')
      navigate('/admin')
      return
    }

    const { error: err } = await supabase.auth.signInWithPassword({ email, password })
    setBusy(false)
    if (err) {
      setError('Identifiants incorrects. Vérifiez votre email et mot de passe.')
      return
    }
    navigate('/admin')
  }

  return (
    <div className="page">
      <form className="auth-card reveal" onSubmit={handleSubmit}>
        <h1>Espace admin</h1>
        <p className="hint">
          {mode === 'login'
            ? 'Connectez-vous pour gérer le catalogue.'
            : 'Créez le compte administrateur de la boutique.'}
        </p>
        {error && <div className="alert error">{error}</div>}
        {info && <div className="alert success">{info}</div>}
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </div>
        <div className="field">
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-gold" disabled={busy} style={{ width: '100%' }}>
            {busy ? 'Veuillez patienter…' : mode === 'login' ? 'Se connecter' : 'Créer le compte admin'}
          </button>
        </div>
        <p className="hint" style={{ marginTop: '1.2rem', marginBottom: 0 }}>
          {mode === 'login' ? (
            <>
              Première visite ?{' '}
              <button
                type="button"
                onClick={() => {
                  setMode('signup')
                  setError(null)
                }}
                style={{ background: 'none', border: 'none', color: 'var(--gold)', textDecoration: 'underline', font: 'inherit' }}
              >
                Créer le compte admin
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode('login')
                setError(null)
              }}
              style={{ background: 'none', border: 'none', color: 'var(--gold)', textDecoration: 'underline', font: 'inherit' }}
            >
              J'ai déjà un compte — se connecter
            </button>
          )}
        </p>
        <p className="hint" style={{ marginTop: '1rem', marginBottom: 0 }}>
          <Link to="/">← Retour à la boutique</Link>
        </p>
      </form>
    </div>
  )
}
