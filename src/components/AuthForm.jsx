import { useState } from 'react'
import getAuthErrorMessage from '../utils/authErrors'
import './AuthForm.css'

// Formulario reutilizable para iniciar sesión o registrarse
function AuthForm({ title, submitText, onSubmit, onSuccess, askConfirm = false }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Completá el email y la contraseña.')
      return
    }

    if (askConfirm && password !== confirm) {
      setError('Las contraseñas no coinciden.')
      return
    }

    setLoading(true)
    try {
      await onSubmit(email.trim(), password)
      onSuccess?.()
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <h2>{title}</h2>
      <label>
        Email
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
      </label>
      <label>
        Contraseña
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete={askConfirm ? 'new-password' : 'current-password'}
        />
      </label>
      {askConfirm && (
        <label>
          Repetir contraseña
          <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="new-password" />
        </label>
      )}

      {error && <p className="auth-error">{error}</p>}

      <button type="submit" className="cart-button" disabled={loading}>
        {loading ? 'Procesando...' : submitText}
      </button>
    </form>
  )
}

export default AuthForm
