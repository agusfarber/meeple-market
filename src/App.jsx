import { lazy } from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import { CartProvider } from "./context/CartContext"
import Layout from "./components/Layout"
import ItemListContainer from "./components/ItemListContainer"

// El catálogo se carga de entrada. El resto de las vistas se descargan
// recién cuando el usuario entra a ellas (code splitting con React.lazy).
// El <Suspense> que muestra el loader mientras tanto está en Layout.
const ItemDetailContainer = lazy(() => import("./components/ItemDetailContainer"))
const Cart = lazy(() => import("./components/Cart"))
const Checkout = lazy(() => import("./components/Checkout"))
const AuthForm = lazy(() => import("./components/AuthForm"))
const NotFound = lazy(() => import("./components/NotFound"))

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<ItemListContainer />} />
              <Route path="category/:id" element={<ItemListContainer />} />
              <Route path="item/:id" element={<ItemDetailContainer />} />
              <Route path="cart" element={<Cart />} />
              <Route path="checkout" element={<Checkout />} />
              <Route path="login" element={<AuthForm modo="login" />} />
              <Route path="registro" element={<AuthForm modo="registro" />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
