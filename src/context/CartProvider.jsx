import { useState } from 'react'
import CartContext from './CartContext'

function CartProvider({ children }) {
  // Cada elemento del carrito: { ...producto, quantity }
  const [cart, setCart] = useState([])

  const isInCart = (id) => cart.some((item) => item.id === id)

  const getQuantity = (id) => cart.find((item) => item.id === id)?.quantity ?? 0

  const addItem = (product, quantity) => {
    if (quantity <= 0) return

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id)

      if (existing) {
        // Si ya está, sumamos la cantidad sin pasarnos del stock
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, item.stock) }
            : item,
        )
      }

      return [...prevCart, { ...product, quantity: Math.min(quantity, product.stock) }]
    })
  }

  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id))
  }

  const clearCart = () => setCart([])

  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0)

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  const value = {
    cart,
    addItem,
    removeItem,
    clearCart,
    isInCart,
    getQuantity,
    totalQuantity,
    totalPrice,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartProvider
