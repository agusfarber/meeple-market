import { Link } from "react-router-dom"

function NotFound() {
  return (
    <section className="item-list-container">
      <h1>Página no encontrada</h1>
      <div className="catalogo-estado">
        <p>La dirección que buscás no existe.</p>
        <Link className="boton" to="/">
          Volver al inicio
        </Link>
      </div>
    </section>
  )
}

export default NotFound
