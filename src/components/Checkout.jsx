import { useState } from 'react'
import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'
import createOrder from '../services/createOrder'
import formatPrice from '../utils/formatPrice'
import './Checkout.css'

const initialForm = { name: '', phone: '', email: '', emailConfirm: '' }

function Checkout() {
  const { cart, totalPrice, clearCart } = useCart()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setError('Completá todos los campos.')
      return
    }

    if (form.email !== form.emailConfirm) {
      setError('Los emails no coinciden.')
      return
    }

    setLoading(true)
    try {
      const buyer = { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() }
      const id = await createOrder(buyer, cart, totalPrice)
      setOrderId(id)
      clearCart()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (orderId) {
    return (
      <section className="cart checkout-done">
        <h2>¡Gracias por tu compra!</h2>
        <p>Tu número de orden es:</p>
        <p className="checkout-order-id">{orderId}</p>
        <Link to="/" className="cart-button">
          Volver a la tienda
        </Link>
      </section>
    )
  }

  if (cart.length === 0) {
    return (
      <section className="cart cart-empty">
        <h2>No hay productos para comprar</h2>
        <Link to="/" className="cart-button">
          Ver productos
        </Link>
      </section>
    )
  }

  return (
    <section className="cart">
      <h2>Finalizar compra</h2>
      <p>
        Total a pagar: <strong>{formatPrice(totalPrice)}</strong>
      </p>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>
          Nombre y apellido
          <input name="name" value={form.name} onChange={handleChange} />
        </label>
        <label>
          Teléfono
          <input name="phone" type="tel" value={form.phone} onChange={handleChange} />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </label>
        <label>
          Repetir email
          <input name="emailConfirm" type="email" value={form.emailConfirm} onChange={handleChange} />
        </label>

        {error && <p className="checkout-error">{error}</p>}

        <button type="submit" className="cart-button" disabled={loading}>
          {loading ? 'Generando orden...' : 'Confirmar compra'}
        </button>
      </form>
    </section>
  )
}

export default Checkout
