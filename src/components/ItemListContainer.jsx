import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { getProducts } from "../services/products"
import ItemList from "./ItemList"
import Loader from "./Loader"

function ItemListContainer() {
  const { id } = useParams()
  const categoria = id ?? "todos"
  // Se guarda para qué categoría es la respuesta: si no coincide con la
  // de la URL, todavía se está cargando.
  const [resultado, setResultado] = useState({ categoria: null, items: [], error: null })

  useEffect(() => {
    let activo = true

    getProducts(id)
      .then((items) => {
        if (activo) setResultado({ categoria, items, error: null })
      })
      .catch(() => {
        if (activo) {
          setResultado({
            categoria,
            items: [],
            error: "No se pudieron cargar los productos. Probá recargar la página.",
          })
        }
      })

    // Si el usuario cambia de categoría antes de que llegue la respuesta,
    // se ignora el resultado viejo.
    return () => {
      activo = false
    }
  }, [id, categoria])

  const loading = resultado.categoria !== categoria
  const titulo = id
    ? id.charAt(0).toUpperCase() + id.slice(1)
    : "¡Bienvenidos a Meeple Market!"

  return (
    <section className="item-list-container">
      <h1>{titulo}</h1>
      {!id && (
        <p className="catalogo-bajada">Juegos de mesa para cada tipo de mesa.</p>
      )}
      {loading ? (
        <Loader texto="Cargando productos..." />
      ) : resultado.error ? (
        <p className="catalogo-estado mensaje-error">{resultado.error}</p>
      ) : resultado.items.length === 0 ? (
        <div className="catalogo-estado">
          <p>No hay productos en esta categoría.</p>
          <Link className="boton" to="/">
            Ver todo el catálogo
          </Link>
        </div>
      ) : (
        <ItemList items={resultado.items} />
      )}
    </section>
  )
}

export default ItemListContainer
