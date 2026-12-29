import { NavLink, useLocation } from "react-router-dom"
import CartWidget from "./CartWidget"
import { useAuth } from "../context/AuthContext"

const categorias = ["Estrategia", "Familiares", "Party", "Cooperativos"]

const claseActiva = ({ isActive }) => (isActive ? "activa" : undefined)

function Navbar() {
  const { user, loading, logout } = useAuth()
  const location = useLocation()

  return (
    <header className="navbar">
      <NavLink to="/" end className="navbar-marca">
        <img src="/favicon.svg" alt="" width="28" height="28" />
        Meeple Market
      </NavLink>

      <nav aria-label="Categorías">
        <ul className="navbar-categorias">
          <li>
            <NavLink to="/" end className={claseActiva}>
              Todos
            </NavLink>
          </li>
          {categorias.map((categoria) => (
            <li key={categoria}>
              <NavLink to={`/category/${categoria.toLowerCase()}`} className={claseActiva}>
                {categoria}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navbar-acciones">
        {loading ? (
          <span className="navbar-email">Verificando sesión...</span>
        ) : user ? (
          <>
            <span className="navbar-email" title={user.email}>
              {user.email}
            </span>
            <button type="button" className="navbar-salir" onClick={logout}>
              Salir
            </button>
          </>
        ) : (
          <NavLink to="/login" state={{ from: location.pathname }} className={claseActiva}>
            Ingresar
          </NavLink>
        )}
        <CartWidget />
      </div>
    </header>
  )
}

export default Navbar
