import { useState } from "react"
import { Link } from "react-router-dom"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"
import { db } from "../firebase/config"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"
import { formatPrice } from "../utils/formatPrice"
import AuthForm from "./AuthForm"
import Loader from "./Loader"

const camposVacios = { nombre: "", telefono: "", direccion: "", ciudad: "" }

const campos = [
  { name: "nombre", label: "Nombre y apellido", autoComplete: "name" },
  { name: "telefono", label: "Teléfono", type: "tel", autoComplete: "tel" },
  { name: "direccion", label: "Dirección", autoComplete: "street-address" },
  { name: "ciudad", label: "Ciudad", autoComplete: "address-level2" },
]

function validar(buyer) {
  const errores = {}

  if (buyer.nombre.length < 3) errores.nombre = "Ingresá tu nombre y apellido."
  if (!/^[0-9+\s()-]{8,}$/.test(buyer.telefono))
    errores.telefono = "Ingresá un teléfono válido (mínimo 8 números)."
  if (buyer.direccion.length < 4) errores.direccion = "Ingresá la dirección de entrega."
  if (buyer.ciudad.length < 2) errores.ciudad = "Ingresá la ciudad."

  return errores
}

function Checkout() {
  const { user, loading } = useAuth()
  const { cart, totalItems, totalPrice, clear } = useCart()
  const [datos, setDatos] = useState(camposVacios)
  const [errores, setErrores] = useState({})
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)
  const [orderId, setOrderId] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setDatos((prev) => ({ ...prev, [name]: value }))
    setErrores((prev) => ({ ...prev, [name]: undefined }))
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
      email: user.email,
    }

    const erroresValidacion = validar(buyer)
    setErrores(erroresValidacion)
    if (Object.keys(erroresValidacion).length > 0) {
      setError("Revisá los datos marcados antes de confirmar.")
      return
    }

    if (!db) {
      setError("La tienda no está conectada a la base de datos.")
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
          subtotal: item.price * item.quantity,
        })),
        totalItems,
        total: totalPrice,
        createdAt: serverTimestamp(),
      })
      // Recién cuando Firestore confirma la orden se vacía el carrito.
      setOrderId(order.id)
      clear()
    } catch {
      // Si algo falla, el carrito queda intacto para reintentar.
      setError("No se pudo registrar la compra. Tus productos siguen en el carrito, probá de nuevo.")
    } finally {
      setEnviando(false)
    }
  }

  if (loading) {
    return <Loader texto="Verificando sesión..." />
  }

  if (orderId) {
    return (
      <section className="item-list-container">
        <div className="confirmacion">
          <h1>¡Gracias por tu compra!</h1>
          <p>Tu orden quedó registrada con el número:</p>
          <p className="confirmacion-id">{orderId}</p>
          <p>Guardalo para hacer el seguimiento de tu pedido.</p>
          <Link className="boton" to="/">
            Volver al catálogo
          </Link>
        </div>
      </section>
    )
  }

  if (cart.length === 0) {
    return (
      <section className="item-list-container">
        <h1>Checkout</h1>
        <div className="catalogo-estado">
          <p>Tu carrito está vacío, no hay nada para comprar todavía.</p>
          <Link className="boton" to="/">
            Ver el catálogo
          </Link>
        </div>
      </section>
    )
  }

  const resumen = (
    <aside className="checkout-resumen">
      <h2>Resumen</h2>
      <ul>
        {cart.map((item) => (
          <li key={item.id}>
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="checkout-total">
        <span>
          Total ({totalItems} {totalItems === 1 ? "unidad" : "unidades"})
        </span>
        <strong>{formatPrice(totalPrice)}</strong>
      </p>
      <Link to="/cart">Editar carrito</Link>
    </aside>
  )

  // Renderizado condicional: sin sesión se muestra el login,
  // con sesión se muestra el formulario de compra.
  if (!user) {
    return (
      <section className="item-list-container">
        <h1>Checkout</h1>
        <p className="catalogo-bajada">
          Iniciá sesión para finalizar la compra. Tu carrito se mantiene.
        </p>
        <div className="checkout">
          <div className="checkout-panel">
            <AuthForm modo="login" embebido />
          </div>
          {resumen}
        </div>
      </section>
    )
  }

  return (
    <section className="item-list-container">
      <h1>Checkout</h1>
      <p className="catalogo-bajada">Comprando como {user.email}</p>
      <div className="checkout">
        <form className="formulario checkout-panel" onSubmit={handleSubmit} noValidate>
          <h2>Datos de entrega</h2>
          {campos.map((campo) => (
            <label key={campo.name}>
              {campo.label}
              <input
                name={campo.name}
                type={campo.type || "text"}
                value={datos[campo.name]}
                onChange={handleChange}
                autoComplete={campo.autoComplete}
                aria-invalid={Boolean(errores[campo.name])}
                required
              />
              {errores[campo.name] && (
                <small className="mensaje-error">{errores[campo.name]}</small>
              )}
            </label>
          ))}
          {error && (
            <p className="mensaje-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="boton" disabled={enviando}>
            {enviando ? "Registrando compra..." : `Confirmar compra · ${formatPrice(totalPrice)}`}
          </button>
        </form>
        {resumen}
      </div>
    </section>
  )
}

export default Checkout
