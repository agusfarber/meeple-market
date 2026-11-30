import { Link } from "react-router-dom"

function NotFound() {
  return (
    <section className="item-list-container">
      <h1>Página no encontrada</h1>
      <p className="catalogo-estado">
        <Link to="/">Volver al inicio</Link>
      </p>
    </section>
  )
}

export default NotFound
