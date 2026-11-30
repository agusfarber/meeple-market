import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"
import { db } from "../firebase/config"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"
import AuthForm from "./AuthForm"

const precio = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
})

const vacio = { nombre: "", telefono: "", direccion: "", ciudad: "" }

function Checkout() {
  const { user, loading } = useAuth()
  const { cart, totalPrice, clear } = useCart()
  const navigate = useNavigate()
  const [datos, setDatos] = useState(vacio)
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)
  const [orderId, setOrderId] = useState(null)

  useEffect(() => {
    if (!loading && user && cart.length === 0 && !orderId) {
      navigate("/")
    }
  }, [loading, user, cart.length, orderId, navigate])

  const handleChange = (event) => {
    const { name, value } = event.target
    setDatos((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    if (!user) {
      setError("Tenés que iniciar sesión para comprar.")
      return
    }

    if (cart.length === 0) {
      setError("El carrito está vacío.")
      return
    }

    const buyer = {
      nombre: datos.nombre.trim(),
      telefono: datos.telefono.trim(),
      direccion: datos.direccion.trim(),
      ciudad: datos.ciudad.trim(),
    }

    if (!buyer.nombre || !buyer.telefono || !buyer.direccion || !buyer.ciudad) {
      setError("Completá nombre, teléfono, dirección y ciudad.")
      return
    }

    if (!db) {
      setError("Firebase no está configurado.")
      return
    }

    try {
      setEnviando(true)
      const order = await addDoc(collection(db, "orders"), {
        userId: user.uid,
        userEmail: user.email,
        buyer,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        total: totalPrice,
        createdAt: serverTimestamp(),
      })
      setOrderId(order.id)
      clear()
    } catch {
      setError("No se pudo registrar la compra. Probá de nuevo.")
    } finally {
      setEnviando(false)
    }
  }

  if (loading) {
    return <p className="catalogo-estado">Cargando...</p>
  }

  if (!user) {
    return (
      <section className="item-list-container">
        <h1>Checkout</h1>
        <p className="catalogo-estado">
          Tenés que iniciar sesión para finalizar la compra.
        </p>
        <AuthForm modo="login" redirigir={false} />
      </section>
    )
  }

  if (orderId) {
    return (
      <section className="item-list-container">
        <h1>Compra registrada</h1>
        <p className="catalogo-estado">El número de tu orden es {orderId}.</p>
        <p className="catalogo-estado">
          <Link to="/">Volver al catálogo</Link>
        </p>
      </section>
    )
  }

  if (cart.length === 0) {
    return <p className="catalogo-estado">Cargando...</p>
  }

  return (
    <section className="item-list-container">
      <h1>Checkout</h1>
      <p className="catalogo-estado">Total: {precio.format(totalPrice)}</p>
      <ul className="checkout-resumen">
        {cart.map((item) => (
          <li key={item.id}>
            {item.name} × {item.quantity}
          </li>
        ))}
      </ul>
      <form className="formulario" onSubmit={handleSubmit}>
        <label>
          Nombre y apellido
          <input name="nombre" value={datos.nombre} onChange={handleChange} />
        </label>
        <label>
          Teléfono
          <input name="telefono" value={datos.telefono} onChange={handleChange} />
        </label>
        <label>
          Dirección
          <input name="direccion" value={datos.direccion} onChange={handleChange} />
        </label>
        <label>
          Ciudad
          <input name="ciudad" value={datos.ciudad} onChange={handleChange} />
        </label>
        {error && <p className="formulario-error">{error}</p>}
        <button type="submit" disabled={enviando}>
          {enviando ? "Registrando compra..." : "Confirmar compra"}
        </button>
      </form>
    </section>
  )
}

export default Checkout
