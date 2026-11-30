import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getProducts } from "../mock/asyncMock"
import ItemList from "./ItemList"

function ItemListContainer() {
  const { id } = useParams()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true)
        const data = await getProducts()
        const filtrados = id
          ? data.filter((product) => product.category.toLowerCase() === id.toLowerCase())
          : data
        setItems(filtrados)
      } catch (error) {
        console.error("Error cargando productos", error)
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
      ) : items.length === 0 ? (
        <p className="catalogo-estado">No hay productos en esta categoría.</p>
      ) : (
        <ItemList items={items} />
      )}
    </section>
  )
}

export default ItemListContainer
