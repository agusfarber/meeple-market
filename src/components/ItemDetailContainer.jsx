import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { getProductById, ProductNotFoundError } from "../services/products"
import ItemDetail from "./ItemDetail"
import Loader from "./Loader"

function ItemDetailContainer() {
  const { id } = useParams()
  // Se guarda para qué id es la respuesta: si no coincide con el de la URL,
  // todavía se está cargando.
  const [resultado, setResultado] = useState({ id: null, producto: null, error: null })

  useEffect(() => {
    let activo = true

    getProductById(id)
      .then((producto) => {
        if (activo) setResultado({ id, producto, error: null })
      })
      .catch((err) => {
        if (!activo) return
        setResultado({
          id,
          producto: null,
          error:
            err instanceof ProductNotFoundError
              ? err.message
              : "No se pudo cargar el producto. Probá recargar la página.",
        })
      })

    return () => {
      activo = false
    }
  }, [id])

  if (resultado.id !== id) {
    return <Loader texto="Cargando producto..." />
  }

  if (resultado.error) {
    return (
      <section className="item-list-container">
        <h1>Producto no disponible</h1>
        <div className="catalogo-estado">
          <p className="mensaje-error">{resultado.error}</p>
          <Link className="boton" to="/">
            Volver al catálogo
          </Link>
        </div>
      </section>
    )
  }

  return <ItemDetail producto={resultado.producto} />
}

export default ItemDetailContainer
