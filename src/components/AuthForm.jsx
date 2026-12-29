import { useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { mensajeAuth } from "../services/authErrors"

// modo: "login" o "registro".
// embebido: true cuando se muestra dentro del checkout (no redirige,
// porque el checkout cambia solo al detectar la sesión).
function AuthForm({ modo, embebido = false }) {
  const esRegistro = modo === "registro"
  const { user, register, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  // A dónde volver después de ingresar (por ejemplo, al checkout).
  const desde = location.state?.from
  const destino = embebido
    ? location.pathname
    : desde && desde !== "/login" && desde !== "/registro"
      ? desde
      : "/"

  if (user && !embebido && !enviando) {
    return <Navigate to={destino} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    if (!email.trim() || !password) {
      setError("Completá el email y la contraseña.")
      return
    }

    if (esRegistro && password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.")
      return
    }

    try {
      setEnviando(true)
      if (esRegistro) {
        await register(email.trim(), password)
      } else {
        await login(email.trim(), password)
      }
      if (!embebido) navigate(destino, { replace: true })
    } catch (err) {
      setError(mensajeAuth(err))
      setEnviando(false)
    }
  }

  const contenido = (
    <>
      {!embebido && <h1>{esRegistro ? "Crear cuenta" : "Ingresar"}</h1>}
      <form className="formulario" onSubmit={handleSubmit} noValidate>
        {embebido && <h2>{esRegistro ? "Crear cuenta" : "Iniciar sesión"}</h2>}
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={esRegistro ? "new-password" : "current-password"}
            minLength={esRegistro ? 6 : undefined}
            required
          />
          {esRegistro && <small>Mínimo 6 caracteres.</small>}
        </label>
        {error && (
          <p className="mensaje-error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="boton" disabled={enviando}>
          {enviando
            ? esRegistro
              ? "Creando cuenta..."
              : "Ingresando..."
            : esRegistro
              ? "Registrarme"
              : "Ingresar"}
        </button>
        <p className="formulario-alternativa">
          {esRegistro ? "¿Ya tenés cuenta? " : "¿No tenés cuenta? "}
          <Link
            to={esRegistro ? "/login" : "/registro"}
            state={{ from: destino }}
          >
            {esRegistro ? "Iniciá sesión" : "Registrate"}
          </Link>
        </p>
      </form>
    </>
  )

  if (embebido) return contenido

  return <section className="item-list-container">{contenido}</section>
}

export default AuthForm
