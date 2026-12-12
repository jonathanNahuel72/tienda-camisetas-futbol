import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import getProducts from '../services/getProducts'
import categories, { getCategoryName } from '../data/categories'
import NotFound from '../pages/NotFound'
import ItemList from './ItemList'
import './ItemListContainer.css'

function ItemListContainer({ greeting }) {
  const { id: categoryId } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    const loadProducts = async () => {
      setLoading(true)
      setError(null)
      try {
        const data = await getProducts(categoryId)
        if (!ignore) setItems(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    loadProducts()

    // Si el usuario cambia de categoría antes de que llegue la respuesta,
    // se descarta el resultado viejo.
    return () => {
      ignore = true
    }
  }, [categoryId])

  const categoryExists = !categoryId || categories.some((category) => category.id === categoryId)
  if (!categoryExists) return <NotFound />

  const title = categoryId ? getCategoryName(categoryId) : greeting

  return (
    <main className="item-list-container">
      <h2>{title}</h2>
      {loading && <p className="loading">Cargando productos...</p>}
      {!loading && error && <p className="loading">No se pudieron cargar los productos: {error}</p>}
      {!loading && !error && items.length === 0 && <p className="loading">No hay productos en esta categoría.</p>}
      {!loading && items.length > 0 && <ItemList products={items} />}
    </main>
  )
}

export default ItemListContainer
