import { useEffect, useState } from "react"
import { getProductById } from "../services/getProductById"
import ItemDetail from "./ItemDetail"

function ItemDetailContainer({ productId }) {
  const [producto, setProducto] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    setProducto(null)
    setError(null)

    getProductById(productId)
      .then((productoEncontrado) => setProducto(productoEncontrado))
      .catch((err) => setError(err.message))
  }, [productId])

  if (error) {
    return <p className="catalogo-estado">{error}</p>
  }

  if (!producto) {
    return <p className="catalogo-estado">Cargando...</p>
  }

  return <ItemDetail producto={producto} />
}

export default ItemDetailContainer
