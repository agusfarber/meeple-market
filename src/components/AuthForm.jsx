import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { mensajeAuth } from "../services/authErrors"

function AuthForm({ modo, redirigir = true }) {
  const esRegistro = modo === "registro"
  const { register, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError(null)

    if (!email.trim() || !password.trim()) {
      setError("Completá el email y la contraseña.")
      return
    }

    try {
      setEnviando(true)
      if (esRegistro) {
        await register(email.trim(), password)
      } else {
        await login(email.trim(), password)
      }
      if (redirigir) navigate("/")
    } catch (err) {
      setError(err.code ? mensajeAuth(err) : err.message)
    } finally {
      setEnviando(false)
    }
  }

  const formulario = (
    <>
      {redirigir && <h1>{esRegistro ? "Crear cuenta" : "Ingresar"}</h1>}
      <form className="formulario" onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={esRegistro ? "new-password" : "current-password"}
          />
        </label>
        {error && <p className="formulario-error">{error}</p>}
        <button type="submit" disabled={enviando}>
          {enviando ? "Esperá..." : esRegistro ? "Registrarme" : "Ingresar"}
        </button>
      </form>
      <p className="catalogo-estado">
        {esRegistro ? (
          <Link to="/login">Ya tengo cuenta</Link>
        ) : (
          <Link to="/registro">Crear una cuenta</Link>
        )}
      </p>
    </>
  )

  if (!redirigir) return formulario

  return <section className="item-list-container">{formulario}</section>
}

export default AuthForm
