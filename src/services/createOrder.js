import { addDoc, collection, doc, getDoc, serverTimestamp, updateDoc } from 'firebase/firestore'
import { db } from '../firebase/config'

// Crea la orden en la colección "orders" y descuenta el stock de cada producto.
// Devuelve el id que genera Firebase.
const createOrder = async ({ user, buyer, cart, total }) => {
  if (!user) throw new Error('Tenés que iniciar sesión para comprar.')
  if (cart.length === 0) throw new Error('El carrito está vacío.')

  // 1) Revisar que haya stock de todo antes de guardar nada
  const stockActual = {}
  const sinStock = []

  for (const item of cart) {
    const snapshot = await getDoc(doc(db, 'products', item.id))
    const stock = snapshot.data()?.stock ?? 0
    stockActual[item.id] = stock
    if (stock < item.quantity) sinStock.push(item.title)
  }

  if (sinStock.length > 0) {
    throw new Error(`No hay stock suficiente de: ${sinStock.join(', ')}`)
  }

  // 2) Guardar la orden asociada al usuario
  const orderRef = await addDoc(collection(db, 'orders'), {
    userId: user.uid,
    userEmail: user.email,
    buyer,
    items: cart.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
    total,
    date: serverTimestamp(),
  })

  // 3) Descontar el stock vendido
  await Promise.all(
    cart.map((item) => updateDoc(doc(db, 'products', item.id), { stock: stockActual[item.id] - item.quantity })),
  )

  return orderRef.id
}

export default createOrder
