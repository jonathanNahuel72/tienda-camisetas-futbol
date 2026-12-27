import { useContext } from 'react'
import AuthContext from '../context/AuthContext'

// Atajo para usar la sesión: const { user, login, logout } = useAuth()
function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth tiene que usarse dentro de <AuthProvider>')
  }

  return context
}

export default useAuth
