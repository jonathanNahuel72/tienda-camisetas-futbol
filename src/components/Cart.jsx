import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'
import formatPrice from '../utils/formatPrice'
import CartItem from './CartItem'
import './Cart.css'

function Cart() {
  const { cart, removeItem, clearCart, totalQuantity, totalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <section className="cart cart-empty">
        <h2>Tu carrito está vacío</h2>
        <p>Todavía no agregaste ninguna camiseta.</p>
        <Link to="/" className="cart-button">
          Ver productos
        </Link>
      </section>
    )
  }

  return (
    <section className="cart">
      <h2>Tu carrito</h2>

      <ul className="cart-list">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} onRemove={removeItem} />
        ))}
      </ul>

      <div className="cart-summary">
        <p>
          Productos: <strong>{totalQuantity}</strong>
        </p>
        <p className="cart-total">
          Total: <strong>{formatPrice(totalPrice)}</strong>
        </p>
      </div>

      <div className="cart-actions">
        <button type="button" className="cart-button cart-button-secondary" onClick={clearCart}>
          Vaciar carrito
        </button>
        <Link to="/" className="cart-button cart-button-secondary">
          Seguir comprando
        </Link>
        <Link to="/checkout" className="cart-button">
          Finalizar compra
        </Link>
      </div>
    </section>
  )
}

export default Cart
