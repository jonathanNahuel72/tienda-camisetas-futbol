import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import useAuth from '../hooks/useAuth'

function Register() {
  const { user, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from ?? '/'

  if (user) return <Navigate to={from} replace />

  return (
    <main className="auth-page">
      <AuthForm
        title="Crear cuenta"
        submitText="Registrarme"
        onSubmit={register}
        onSuccess={() => navigate(from, { replace: true })}
        askConfirm
      />
      <p className="auth-switch">
        ¿Ya tenés cuenta? <Link to="/login" state={{ from }}>Iniciá sesión</Link>
      </p>
    </main>
  )
}

export default Register
