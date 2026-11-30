import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getProductById } from "../services/products"
import ItemDetail from "./ItemDetail"

function ItemDetailContainer() {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    setProducto(null)
    setError(null)

    getProductById(id)
      .then((productoEncontrado) => setProducto(productoEncontrado))
      .catch((err) => setError(err.message || "No se pudo cargar el producto."))
  }, [id])

  if (error) {
    return <p className="catalogo-estado">{error}</p>
  }

  if (!producto) {
    return <p className="catalogo-estado">Cargando...</p>
  }

  return <ItemDetail producto={producto} />
}

export default ItemDetailContainer
