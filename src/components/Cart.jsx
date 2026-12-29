import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"
import { formatPrice } from "../utils/formatPrice"

function Cart() {
  const { cart, removeItem, clear, totalItems, totalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <section className="item-list-container">
        <h1>Carrito</h1>
        <div className="catalogo-estado">
          <p>El carrito está vacío.</p>
          <Link className="boton" to="/">
            Ver el catálogo
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="item-list-container">
      <h1>Tu pedido</h1>
      <ul className="cart-list">
        {cart.map((item) => (
          <li key={item.id} className="cart-item">
            <img src={item.img} alt="" loading="lazy" width="96" height="72" />
            <div>
              <h2>
                <Link to={`/item/${item.id}`}>{item.name}</Link>
              </h2>
              <p>Cantidad: {item.quantity}</p>
              <p>Precio unitario: {formatPrice(item.price)}</p>
              <p className="cart-item-subtotal">
                Subtotal: {formatPrice(item.price * item.quantity)}
              </p>
            </div>
            <button
              type="button"
              className="boton boton-secundario"
              onClick={() => removeItem(item.id)}
              aria-label={`Eliminar ${item.name} del carrito`}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
      <div className="cart-resumen">
        <p>
          Unidades: <strong>{totalItems}</strong>
        </p>
        <p className="cart-total">Total: {formatPrice(totalPrice)}</p>
      </div>
      <div className="cart-acciones">
        <button type="button" className="boton boton-secundario" onClick={clear}>
          Vaciar carrito
        </button>
        <Link className="boton" to="/checkout">
          Finalizar compra
        </Link>
      </div>
    </section>
  )
}

export default Cart
