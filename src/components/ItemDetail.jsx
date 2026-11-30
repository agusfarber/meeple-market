import ItemCount from "./ItemCount"

const precio = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
})

function ItemDetail({ producto }) {
  return (
    <article className="item-detail">
      <img src={producto.img} alt={producto.name} />
      <div className="item-detail-info">
        <p className="item-card-categoria">{producto.category}</p>
        <h2>{producto.name}</h2>
        <p className="item-detail-precio">{precio.format(producto.price)}</p>
        <p>{producto.description}</p>
        <p className="item-detail-stock">Stock disponible: {producto.stock}</p>
        <ItemCount stock={producto.stock} />
      </div>
    </article>
  )
}

export default ItemDetail
