import { useState } from "react"

function ItemCount({ stock, onAdd, initial = 1 }) {
  const [cantidad, setCantidad] = useState(Math.min(initial, stock))

  const restar = () => {
    setCantidad((prev) => (prev > 1 ? prev - 1 : prev))
  }

  const sumar = () => {
    setCantidad((prev) => (prev < stock ? prev + 1 : prev))
  }

  const agregar = () => {
    if (cantidad < 1 || cantidad > stock) return
    onAdd(cantidad)
  }

  return (
    <div className="item-count">
      <div className="item-count-selector">
        <button
          type="button"
          onClick={restar}
          disabled={cantidad <= 1}
          aria-label="Restar una unidad"
        >
          −
        </button>
        <span aria-live="polite">{cantidad}</span>
        <button
          type="button"
          onClick={sumar}
          disabled={cantidad >= stock}
          aria-label="Sumar una unidad"
        >
          +
        </button>
      </div>
      <button type="button" className="boton" onClick={agregar}>
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount
