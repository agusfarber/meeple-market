const mensajes = {
  "auth/email-already-in-use": "Ese email ya está registrado.",
  "auth/invalid-email": "El email no es válido.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
  "auth/invalid-credential": "Email o contraseña incorrectos.",
  "auth/user-not-found": "No existe una cuenta con ese email.",
  "auth/wrong-password": "La contraseña es incorrecta.",
  "auth/too-many-requests": "Demasiados intentos. Probá de nuevo más tarde.",
}

export function mensajeAuth(error) {
  return mensajes[error?.code] || "No se pudo completar la operación."
}
