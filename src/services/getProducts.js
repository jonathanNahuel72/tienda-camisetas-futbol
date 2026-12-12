import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../firebase/config'

// Trae los productos de Firestore. Si viene una categoría, filtra por ella.
const getProducts = async (categoryId) => {
  const productsRef = collection(db, 'products')
  const productsQuery = categoryId ? query(productsRef, where('category', '==', categoryId)) : productsRef

  const snapshot = await getDocs(productsQuery)

  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
}

export default getProducts
