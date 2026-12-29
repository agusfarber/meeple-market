function Loader({ texto = "Cargando..." }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader-spinner" aria-hidden="true" />
      <p>{texto}</p>
    </div>
  )
}

export default Loader
