import { useState } from "react"

function ItemCount({ stock, onAdd }) {
  const [cantidad, setCantidad] = useState(0)

  const restar = () => {
    setCantidad((prev) => (prev > 0 ? prev - 1 : prev))
  }

  const sumar = () => {
    setCantidad((prev) => (prev < stock ? prev + 1 : prev))
  }

  const agregar = () => {
    if (cantidad === 0) return
    onAdd(cantidad)
    setCantidad(0)
  }

  return (
    <div className="item-count">
      <button type="button" onClick={restar} disabled={cantidad === 0}>
        −
      </button>
      <span>{cantidad}</span>
      <button type="button" onClick={sumar} disabled={cantidad >= stock}>
        +
      </button>
      <button type="button" onClick={agregar} disabled={cantidad === 0}>
        Agregar
      </button>
    </div>
  )
}

export default ItemCount
