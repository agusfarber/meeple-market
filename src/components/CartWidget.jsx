function CartWidget() {
  return (
    <span className="cart-widget" aria-label="Carrito con 3 productos">
      <span className="cart-widget-icono" aria-hidden="true">
        🛒
      </span>
      <b className="cart-widget-cantidad">3</b>
    </span>
  )
}

export default CartWidget
