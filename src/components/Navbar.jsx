import { NavLink } from "react-router-dom"
import CartWidget from "./CartWidget"
import { useAuth } from "../context/AuthContext"

const categorias = ["Estrategia", "Familiares", "Party", "Cooperativos"]

function Navbar() {
  const { user, loading, logout } = useAuth()

  return (
    <header className="navbar">
      <NavLink to="/" end className="navbar-marca">
        Meeple Market
      </NavLink>

      <nav aria-label="Categorías">
        <ul className="navbar-categorias">
          {categorias.map((categoria) => (
            <li key={categoria}>
              <NavLink
                to={`/category/${categoria.toLowerCase()}`}
                className={({ isActive }) => (isActive ? "activa" : undefined)}
              >
                {categoria}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navbar-acciones">
        {!loading &&
          (user ? (
            <>
              <span className="navbar-email">{user.email}</span>
              <button type="button" className="navbar-salir" onClick={logout}>
                Salir
              </button>
            </>
          ) : (
            <NavLink to="/login">Ingresar</NavLink>
          ))}
        <CartWidget />
      </div>
    </header>
  )
}

export default Navbar
