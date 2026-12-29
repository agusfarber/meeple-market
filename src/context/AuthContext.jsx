import { createContext, useContext, useEffect, useState } from "react"
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth"
import { auth } from "../firebase/config"

const AuthContext = createContext(null)

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider")
  }

  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // Mientras Firebase verifica si hay una sesión guardada, loading es true.
  const [loading, setLoading] = useState(Boolean(auth))

  useEffect(() => {
    if (!auth) return undefined

    // onAuthStateChanged recupera la sesión al recargar la página.

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const register = (email, password) => {
    if (!auth) {
      return Promise.reject(new Error("La tienda no está conectada al servicio de cuentas."))
    }

    return createUserWithEmailAndPassword(auth, email, password)
  }

  const login = (email, password) => {
    if (!auth) {
      return Promise.reject(new Error("La tienda no está conectada al servicio de cuentas."))
    }

    return signInWithEmailAndPassword(auth, email, password)
  }

  const logout = () => {
    if (!auth) return Promise.resolve()
    return signOut(auth)
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
