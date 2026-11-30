const precio = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
})

function Item({ product }) {
  return (
    <article className="item-card">
      <img src={product.img} alt={product.name} />
      <div className="item-card-cuerpo">
        <p className="item-card-categoria">{product.category}</p>
        <h2>{product.name}</h2>
        <strong className="item-card-precio">{precio.format(product.price)}</strong>
      </div>
    </article>
  )
}

export default Item
