import { doc, writeBatch } from 'firebase/firestore'
import { db } from '../firebase/config'
import products from '../data/products'

// Sube los productos de data/products.js a Firestore (se usa una sola vez).
// Usa el mismo id de cada producto, así no cambian las rutas /item/:id
const uploadProducts = async () => {
  const batch = writeBatch(db)

  products.forEach(({ id, ...data }) => {
    batch.set(doc(db, 'products', id), data)
  })

  await batch.commit()

  return products.length
}

export default uploadProducts
