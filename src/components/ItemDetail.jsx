import { useState } from "react"
import { Link } from "react-router-dom"
import ItemCount from "./ItemCount"
import { useCart } from "../context/CartContext"
import { formatPrice } from "../utils/formatPrice"

function ItemDetail({ producto }) {
  const { addItem, getQuantity } = useCart()
  const [agregado, setAgregado] = useState(0)
  const enCarrito = getQuantity(producto.id)
  // Lo que ya está en el carrito se descuenta, así nunca se supera el stock.
  const stockDisponible = Math.max(producto.stock - enCarrito, 0)

  const onAdd = (quantity) => {
    addItem(producto, quantity)
    setAgregado(quantity)
  }

  return (
    <section className="item-list-container">
      <Link className="volver" to={`/category/${producto.category}`}>
        ← Volver a {producto.category}
      </Link>
      <article className="item-detail">
        <img src={producto.img} alt={producto.name} width="420" height="320" />
        <div className="item-detail-info">
          <p className="item-card-categoria">{producto.category}</p>
          <h1>{producto.name}</h1>
          <p className="item-detail-precio">{formatPrice(producto.price)}</p>
          <p>{producto.description}</p>
          <p className="item-detail-stock">
            {producto.stock === 0
              ? "Sin stock"
              : `Stock disponible: ${stockDisponible}`}
            {enCarrito > 0 && ` · Ya tenés ${enCarrito} en el carrito`}
          </p>
          {stockDisponible > 0 ? (
            <ItemCount key={enCarrito} stock={stockDisponible} onAdd={onAdd} />
          ) : (
            producto.stock > 0 && (
              <p className="mensaje-aviso">
                Ya agregaste todo el stock disponible de este juego.
              </p>
            )
          )}
          {agregado > 0 && (
            <div className="item-detail-agregado" role="status">
              <p>
                Agregaste {agregado} {agregado === 1 ? "unidad" : "unidades"} al carrito.
              </p>
              <div className="acciones">
                <Link className="boton" to="/cart">
                  Ir al carrito
                </Link>
                <Link className="boton boton-secundario" to="/">
                  Seguir comprando
                </Link>
              </div>
            </div>
          )}
        </div>
      </article>
    </section>
  )
}

export default ItemDetail
