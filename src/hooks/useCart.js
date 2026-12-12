import { useContext } from 'react'
import CartContext from '../context/CartContext'

// Atajo para usar el carrito: const { cart, addItem } = useCart()
function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart tiene que usarse dentro de <CartProvider>')
  }

  return context
}

export default useCart
