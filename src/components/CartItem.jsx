import formatPrice from '../utils/formatPrice'

function CartItem({ item, onRemove }) {
  const { id, title, image, price, quantity } = item

  return (
    <li className="cart-item">
      <img src={image} alt={title} className="cart-item-image" />

      <div className="cart-item-info">
        <h3 className="cart-item-title">{title}</h3>
        <p className="cart-item-detail">
          {quantity} × {formatPrice(price)}
        </p>
      </div>

      <p className="cart-item-subtotal">{formatPrice(price * quantity)}</p>

      <button type="button" className="cart-item-remove" onClick={() => onRemove(id)}>
        Eliminar
      </button>
    </li>
  )
}

export default CartItem
