import { createContext } from 'react'

// Contexto del carrito: lo usan el CartProvider (que guarda el estado)
// y el hook useCart (que lo lee desde cualquier componente).
const CartContext = createContext(null)

export default CartContext
