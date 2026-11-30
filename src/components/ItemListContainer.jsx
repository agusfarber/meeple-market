import { useEffect, useState } from "react"
import { getProducts } from "../mock/asyncMock"
import ItemList from "./ItemList"

function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true)
        const data = await getProducts()
        setItems(data)
      } catch (error) {
        console.error("Error cargando productos", error)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  return (
    <section className="item-list-container">
      <h1>{greeting}</h1>
      {loading ? (
        <p className="catalogo-estado">Cargando productos...</p>
      ) : (
        <ItemList items={items} />
      )}
    </section>
  )
}

export default ItemListContainer
