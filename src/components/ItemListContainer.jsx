import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getProducts } from "../services/products"
import ItemList from "./ItemList"

function ItemListContainer() {
  const { id } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await getProducts(id)
        setItems(data)
      } catch (err) {
        console.error("Error cargando productos", err)
        setError("No se pudieron cargar los productos.")
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [id])

  const titulo = id
    ? id.charAt(0).toUpperCase() + id.slice(1)
    : "¡Bienvenidos a Meeple Market!"

  return (
    <section className="item-list-container">
      <h1>{titulo}</h1>
      {loading ? (
        <p className="catalogo-estado">Cargando productos...</p>
      ) : error ? (
        <p className="catalogo-estado">{error}</p>
      ) : items.length === 0 ? (
        <p className="catalogo-estado">No hay productos en esta categoría.</p>
      ) : (
        <ItemList items={items} />
      )}
    </section>
  )
}

export default ItemListContainer
