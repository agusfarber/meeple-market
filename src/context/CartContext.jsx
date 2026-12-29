import { createContext, useContext, useEffect, useState } from "react"

const CartContext = createContext(null)
const STORAGE_KEY = "meeple-market-cart"

function leerCarritoGuardado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(guardado) ? guardado : []
  } catch {
    return []
  }
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider")
  }

  return context
}

export function CartProvider({ children }) {
  // El carrito arranca con lo guardado en localStorage, así no se pierde
  // si el usuario recarga la página o inicia sesión en medio de la compra.
  const [cart, setCart] = useState(leerCarritoGuardado)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const addItem = (item, quantity) => {
    if (quantity <= 0) return

    setCart((prev) => {
      const existe = prev.find((product) => product.id === item.id)

      if (existe) {
        const quantityActualizada = Math.min(existe.quantity + quantity, item.stock)

        return prev.map((product) =>
          product.id === item.id
            ? { ...product, quantity: quantityActualizada }
            : product
        )
      }

      return [...prev, { ...item, quantity: Math.min(quantity, item.stock) }]
    })
  }

  const removeItem = (itemId) => {
    setCart((prev) => prev.filter((product) => product.id !== itemId))
  }

  const clear = () => {
    setCart([])
  }

  const isInCart = (id) => cart.some((product) => product.id === id)

  const getQuantity = (id) =>
    cart.find((product) => product.id === id)?.quantity ?? 0

  const totalItems = cart.reduce((acc, product) => acc + product.quantity, 0)
  const totalPrice = cart.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clear,
        isInCart,
        getQuantity,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
