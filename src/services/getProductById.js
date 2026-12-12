import { doc, getDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

// Trae un producto de Firestore por su id.
const getProductById = async (productId) => {
  const snapshot = await getDoc(doc(db, 'products', productId))

  if (!snapshot.exists()) {
    throw new Error(`No existe un producto con el id "${productId}"`)
  }

  return { id: snapshot.id, ...snapshot.data() }
}

export default getProductById
