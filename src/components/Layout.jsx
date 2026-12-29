import { Suspense } from "react"
import { Outlet } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"
import Loader from "./Loader"

function Layout() {
  return (
    <div className="layout">
      <Navbar />
      <main>
        <Suspense fallback={<Loader texto="Cargando sección..." />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default Layout
