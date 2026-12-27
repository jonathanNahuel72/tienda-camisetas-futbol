import { useState } from 'react'
import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

// En la barra: email + "Salir" si hay sesión, o "Ingresar" si no
function UserMenu() {
  const { user, loading, logout } = useAuth()
  const [error, setError] = useState('')

  if (loading) return <span className="user-menu-text">...</span>

  if (!user) {
    return (
      <Link to="/login" className="user-menu-btn">
        Ingresar
      </Link>
    )
  }

  const handleLogout = async () => {
    setError('')
    try {
      await logout()
    } catch {
      setError('No se pudo cerrar la sesión')
    }
  }

  return (
    <div className="user-menu">
      <span className="user-menu-text" title={user.email}>
        {user.email}
      </span>
      <button type="button" className="user-menu-btn" onClick={handleLogout}>
        Salir
      </button>
      {error && <span className="user-menu-error">{error}</span>}
    </div>
  )
}

export default UserMenu
