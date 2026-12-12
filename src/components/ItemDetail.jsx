import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getCategoryName } from '../data/categories'
import formatPrice from '../utils/formatPrice'
import ItemCount from './ItemCount'
import useCart from '../hooks/useCart'
import './ItemDetail.css'

function ItemDetail({ product }) {
  const { title, category, description, price, stock, image, season, sizes } = product
  const [addedQuantity, setAddedQuantity] = useState(0)
  const { addItem, getQuantity } = useCart()

  // Lo que todavía se puede agregar (stock menos lo que ya está en el carrito)
  const available = stock - getQuantity(product.id)

  const handleAdd = (quantity) => {
    addItem(product, quantity)
    setAddedQuantity(quantity)
  }

  return (
    <article className="item-detail">
      <div className="item-detail-image">
        <img src={image} alt={title} />
      </div>

      <div className="item-detail-info">
        <span className="item-detail-category">{getCategoryName(category)}</span>
        <h2 className="item-detail-title">{title}</h2>
        <p className="item-detail-price">{formatPrice(price)}</p>
        <p className="item-detail-description">{description}</p>

        <dl className="item-detail-data">
          <div>
            <dt>Temporada</dt>
            <dd>{season}</dd>
          </div>
          <div>
            <dt>Talles</dt>
            <dd>{sizes.join(' · ')}</dd>
          </div>
          <div>
            <dt>Stock</dt>
            <dd>{stock > 0 ? `${stock} unidades` : 'Agotado'}</dd>
          </div>
        </dl>

        {addedQuantity > 0 ? (
          <div className="item-detail-after-add">
            <p className="item-detail-added">
              Agregaste {addedQuantity} {addedQuantity === 1 ? 'unidad' : 'unidades'} al carrito.
            </p>
            <div className="item-detail-actions">
              <Link to="/cart" className="item-detail-link">
                Ir al carrito
              </Link>
              <Link to="/" className="item-detail-link item-detail-link-secondary">
                Seguir comprando
              </Link>
            </div>
          </div>
        ) : stock > 0 && available === 0 ? (
          <p className="item-detail-added">Ya tenés todo el stock de este producto en el carrito.</p>
        ) : (
          <ItemCount stock={available} onAdd={handleAdd} />
        )}
      </div>
    </article>
  )
}

export default ItemDetail
