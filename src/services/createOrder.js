import { collection, doc, getDoc, serverTimestamp, writeBatch } from 'firebase/firestore'
import { db } from '../firebase/config'

// Guarda la orden en Firestore y descuenta el stock de cada producto.
// Devuelve el id de la orden creada.
const createOrder = async (buyer, cart, total) => {
  const batch = writeBatch(db)
  const sinStock = []

  for (const item of cart) {
    const productRef = doc(db, 'products', item.id)
    const snapshot = await getDoc(productRef)
    const stockActual = snapshot.data()?.stock ?? 0

    if (stockActual >= item.quantity) {
      batch.update(productRef, { stock: stockActual - item.quantity })
    } else {
      sinStock.push(item.title)
    }
  }

  if (sinStock.length > 0) {
    throw new Error(`No hay stock suficiente de: ${sinStock.join(', ')}`)
  }

  const orderRef = doc(collection(db, 'orders'))

  batch.set(orderRef, {
    buyer,
    items: cart.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
    total,
    date: serverTimestamp(),
  })

  await batch.commit()

  return orderRef.id
}

export default createOrder
