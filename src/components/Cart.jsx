import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"

const precio = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
})

function Cart() {
  const { cart, removeItem, clear, totalPrice } = useCart()
  const isCartEmpty = cart.length === 0

  if (isCartEmpty) {
    return (
      <section className="item-list-container">
        <h1>Carrito</h1>
        <p className="catalogo-estado">El carrito está vacío.</p>
        <p className="catalogo-estado">
          <Link to="/">Volver al catálogo</Link>
        </p>
      </section>
    )
  }

  return (
    <section className="item-list-container">
      <h1>Tu pedido</h1>
      <ul className="cart-list">
        {cart.map((item) => (
          <li key={item.id} className="cart-item">
            <img src={item.img} alt={item.name} />
            <div>
              <h2>{item.name}</h2>
              <p>Cantidad: {item.quantity}</p>
              <p>Precio: {precio.format(item.price)}</p>
              <p>Subtotal: {precio.format(item.price * item.quantity)}</p>
            </div>
            <button type="button" onClick={() => removeItem(item.id)}>
              Eliminar
            </button>
          </li>
        ))}
      </ul>
      <p className="cart-total">Total: {precio.format(totalPrice)}</p>
      <div className="cart-acciones">
        <button type="button" onClick={clear}>
          Vaciar carrito
        </button>
        <button type="button">Finalizar compra</button>
      </div>
    </section>
  )
}

export default Cart
