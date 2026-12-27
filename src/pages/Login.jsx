import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import useAuth from '../hooks/useAuth'

function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  // Si vino desde otra página (por ejemplo el checkout), vuelve ahí después de entrar
  const from = location.state?.from ?? '/'

  if (user) return <Navigate to={from} replace />

  return (
    <main className="auth-page">
      <AuthForm title="Iniciar sesión" submitText="Ingresar" onSubmit={login} onSuccess={() => navigate(from, { replace: true })} />
      <p className="auth-switch">
        ¿No tenés cuenta? <Link to="/register" state={{ from }}>Registrate</Link>
      </p>
    </main>
  )
}

export default Login
