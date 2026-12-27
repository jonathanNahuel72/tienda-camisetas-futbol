import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import useCart from '../hooks/useCart'
import createOrder from '../services/createOrder'
import formatPrice from '../utils/formatPrice'
import AuthForm from './AuthForm'
import './Checkout.css'

const initialForm = { name: '', phone: '', address: '', city: '', notes: '' }

function Checkout() {
  const { user, loading: authLoading, login } = useAuth()
  const { cart, totalPrice, totalQuantity, clearCart } = useCart()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [orderId, setOrderId] = useState(null)

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const validate = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim()) {
      return 'Completá nombre, teléfono, dirección y ciudad.'
    }
    if (!/^[0-9+\-\s]{6,20}$/.test(form.phone.trim())) {
      return 'El teléfono solo puede tener números (mínimo 6).'
    }
    return ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const formError = validate()
    if (formError) {
      setError(formError)
      return
    }

    setSending(true)
    try {
      const buyer = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        notes: form.notes.trim(),
      }
      const id = await createOrder({ user, buyer, cart, total: totalPrice })
      setOrderId(id)
      clearCart() // solo se vacía si la orden se guardó bien
    } catch (err) {
      setError(err.message || 'No se pudo generar la orden. Probá de nuevo.')
    } finally {
      setSending(false)
    }
  }

  if (authLoading) return <p className="loading">Verificando sesión...</p>

  if (orderId) {
    return (
      <section className="cart checkout-done">
        <h2>¡Gracias por tu compra!</h2>
        <p>Tu compra quedó registrada. Número de orden:</p>
        <p className="checkout-order-id">{orderId}</p>
        <Link to="/" className="cart-button">
          Volver a la tienda
        </Link>
      </section>
    )
  }

  // Sin productos no se puede comprar: vuelve al carrito
  if (cart.length === 0) return <Navigate to="/cart" replace />

  // Sin sesión: se pide iniciar sesión acá mismo, sin perder el carrito
  if (!user) {
    return (
      <section className="cart">
        <p className="checkout-warning">Para finalizar la compra tenés que iniciar sesión.</p>
        <AuthForm title="Iniciar sesión" submitText="Ingresar y continuar" onSubmit={login} />
        <p className="auth-switch">
          ¿No tenés cuenta?{' '}
          <Link to="/register" state={{ from: '/checkout' }}>
            Registrate
          </Link>
        </p>
      </section>
    )
  }

  return (
    <section className="cart">
      <h2>Finalizar compra</h2>

      <ul className="checkout-summary">
        {cart.map((item) => (
          <li key={item.id}>
            <span>
              {item.quantity} × {item.title}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="checkout-total">
        {totalQuantity} {totalQuantity === 1 ? 'producto' : 'productos'} · Total: <strong>{formatPrice(totalPrice)}</strong>
      </p>
      <p className="small-muted">Comprando como {user.email}</p>

      <form className="checkout-form" onSubmit={handleSubmit} noValidate>
        <label>
          Nombre y apellido *
          <input name="name" value={form.name} onChange={handleChange} autoComplete="name" />
        </label>
        <label>
          Teléfono *
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} autoComplete="tel" />
        </label>
        <label>
          Dirección *
          <input name="address" value={form.address} onChange={handleChange} autoComplete="street-address" />
        </label>
        <label>
          Ciudad *
          <input name="city" value={form.city} onChange={handleChange} autoComplete="address-level2" />
        </label>
        <label>
          Información adicional (opcional)
          <textarea name="notes" rows="3" value={form.notes} onChange={handleChange} />
        </label>

        {error && <p className="checkout-error">{error}</p>}

        <button type="submit" className="cart-button" disabled={sending}>
          {sending ? 'Generando orden...' : 'Confirmar compra'}
        </button>
      </form>
    </section>
  )
}

export default Checkout
