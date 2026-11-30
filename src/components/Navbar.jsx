import { NavLink } from "react-router-dom"
import CartWidget from "./CartWidget"

const categorias = ["Estrategia", "Familiares", "Party", "Cooperativos"]

function Navbar() {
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

      <CartWidget />
    </header>
  )
}

export default Navbar
