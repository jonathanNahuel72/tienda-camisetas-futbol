import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'
import './CartWidget.css'

function CartWidget() {
  const { totalQuantity } = useCart()

  return (
    <Link to="/cart" className="cart-widget" aria-label={`Carrito con ${totalQuantity} productos`}>
      <span className="cart-icon">🛒</span>
      {totalQuantity > 0 && <span className="cart-count">{totalQuantity}</span>}
    </Link>
  )
}

export default CartWidget
