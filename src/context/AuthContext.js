import { createContext } from 'react'

// Contexto de autenticación: lo llena AuthProvider y se lee con useAuth()
const AuthContext = createContext(null)

export default AuthContext
