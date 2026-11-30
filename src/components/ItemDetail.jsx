import { useState } from "react"
import { Link } from "react-router-dom"
import ItemCount from "./ItemCount"
import { useCart } from "../context/CartContext"

const precio = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
})

function ItemDetail({ producto }) {
  const { addItem, cart } = useCart()
  const [agregado, setAgregado] = useState(false)
  const enCarrito = cart.find((item) => item.id === producto.id)?.quantity ?? 0
  const stockDisponible = producto.stock - enCarrito

  const onAdd = (quantity) => {
    addItem(producto, quantity)
    setAgregado(true)
  }

  return (
    <article className="item-detail">
      <img src={producto.img} alt={producto.name} />
      <div className="item-detail-info">
        <p className="item-card-categoria">{producto.category}</p>
        <h2>{producto.name}</h2>
        <p className="item-detail-precio">{precio.format(producto.price)}</p>
        <p>{producto.description}</p>
        <p className="item-detail-stock">Stock disponible: {stockDisponible}</p>
        {stockDisponible > 0 ? (
          <ItemCount stock={stockDisponible} onAdd={onAdd} />
        ) : (
          <p>No hay más stock disponible.</p>
        )}
        {agregado && (
          <Link className="item-card-detalle" to="/cart">
            Terminar mi compra
          </Link>
        )}
      </div>
    </article>
  )
}

export default ItemDetail
