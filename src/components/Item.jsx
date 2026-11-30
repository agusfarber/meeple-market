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
        <p>{product.description}</p>
        <div className="item-card-pie">
          <strong>{precio.format(product.price)}</strong>
          <span>Stock: {product.stock}</span>
        </div>
      </div>
    </article>
  )
}

export default Item
