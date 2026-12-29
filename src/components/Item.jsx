import { memo } from "react"
import { Link } from "react-router-dom"
import { formatPrice } from "../utils/formatPrice"

function Item({ product }) {
  return (
    <article className="item-card">
      <Link to={`/item/${product.id}`} tabIndex={-1} aria-hidden="true">
        <img
          src={product.img}
          alt=""
          loading="lazy"
          width="400"
          height="180"
        />
      </Link>
      <div className="item-card-cuerpo">
        <p className="item-card-categoria">{product.category}</p>
        <h2>{product.name}</h2>
        <strong className="item-card-precio">{formatPrice(product.price)}</strong>
        {product.stock === 0 && <p className="item-card-sin-stock">Sin stock</p>}
        <Link className="boton" to={`/item/${product.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  )
}

// memo evita volver a renderizar cada card si sus props no cambiaron.
export default memo(Item)
