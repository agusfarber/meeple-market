const mensajes = {
  "auth/email-already-in-use": "Ese email ya está registrado. Probá iniciar sesión.",
  "auth/invalid-email": "El email no es válido.",
  "auth/missing-email": "Ingresá tu email.",
  "auth/missing-password": "Ingresá tu contraseña.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
  "auth/invalid-credential": "Email o contraseña incorrectos.",
  "auth/invalid-login-credentials": "Email o contraseña incorrectos.",
  "auth/user-not-found": "No existe una cuenta con ese email.",
  "auth/wrong-password": "La contraseña es incorrecta.",
  "auth/user-disabled": "Esta cuenta está deshabilitada.",
  "auth/too-many-requests": "Demasiados intentos. Probá de nuevo en unos minutos.",
  "auth/network-request-failed": "No hay conexión. Revisá tu internet y probá de nuevo.",
  "auth/operation-not-allowed": "El registro con email no está habilitado en la tienda.",
  "auth/unauthorized-domain": "Este sitio no está autorizado para iniciar sesión.",
}

export function mensajeAuth(error) {
  if (error?.code && mensajes[error.code]) return mensajes[error.code]
  if (!error?.code && error?.message) return error.message
  return "No se pudo completar la operación. Probá de nuevo."
}
