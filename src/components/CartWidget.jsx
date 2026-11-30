import { Link } from "react-router-dom"
import { useCart } from "../context/CartContext"

function CartWidget() {
  const { totalItems } = useCart()

  return (
    <Link
      className="cart-widget"
      to="/cart"
      aria-label={
        totalItems > 0
          ? `Carrito con ${totalItems} productos`
          : "Carrito vacío"
      }
    >
      <span className="cart-widget-icono" aria-hidden="true">
        🛒
      </span>
      {totalItems > 0 && <b className="cart-widget-cantidad">{totalItems}</b>}
    </Link>
  )
}

export default CartWidget
