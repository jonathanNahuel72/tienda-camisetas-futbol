import { useState } from 'react'
import uploadProducts from '../services/uploadProducts'

// Página para cargar los productos en Firestore la primera vez.
// Entrar a /cargar-productos y tocar el botón.
function UploadProducts() {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleUpload = async () => {
    setLoading(true)
    setMessage('')
    try {
      const cantidad = await uploadProducts()
      setMessage(`Listo: se cargaron ${cantidad} productos en Firestore.`)
    } catch (error) {
      setMessage(`Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="cart">
      <h2>Cargar productos en Firestore</h2>
      <p>Sube los productos de data/products.js a la colección "products".</p>
      <button type="button" className="cart-button" onClick={handleUpload} disabled={loading}>
        {loading ? 'Cargando...' : 'Cargar productos'}
      </button>
      {message && <p>{message}</p>}
    </main>
  )
}

export default UploadProducts
