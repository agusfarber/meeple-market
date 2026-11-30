import CartWidget from "./CartWidget"

const categorias = ["Estrategia", "Familiares", "Party", "Cooperativos"]

function Navbar() {
  return (
    <header className="navbar">
      <a className="navbar-marca" href="#">
        Meeple Market
      </a>

      <nav aria-label="Categorías">
        <ul className="navbar-categorias">
          {categorias.map((categoria) => (
            <li key={categoria}>
              <a href="#">{categoria}</a>
            </li>
          ))}
        </ul>
      </nav>

      <CartWidget />
    </header>
  )
}

export default Navbar
