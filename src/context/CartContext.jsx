import { createContext, useContext, useState } from "react"

const CartContext = createContext(null)

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider")
  }

  return context
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  const addItem = (item, quantity) => {
    if (quantity <= 0) return

    setCart((prev) => {
      const existe = prev.find((product) => product.id === item.id)

      if (existe) {
        const tope = item.stock ?? existe.quantity + quantity
        const quantityActualizada = Math.min(existe.quantity + quantity, tope)

        return prev.map((product) =>
          product.id === item.id
            ? { ...product, quantity: quantityActualizada }
            : product
        )
      }

      const tope = item.stock ?? quantity

      return [...prev, { ...item, quantity: Math.min(quantity, tope) }]
    })
  }

  const removeItem = (itemId) => {
    setCart((prev) => prev.filter((product) => product.id !== itemId))
  }

  const clear = () => {
    setCart([])
  }

  const isInCart = (id) => cart.some((product) => product.id === id)

  const totalItems = cart.reduce((acc, product) => acc + product.quantity, 0)
  const totalPrice = cart.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, clear, isInCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}
