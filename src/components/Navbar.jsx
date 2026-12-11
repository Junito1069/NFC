export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Navegación principal">
      <a className="brand" href="#inicio" aria-label="Ir al inicio">
        <span className="brand-mark"><span>JBM</span></span>
        <strong>JBMweb</strong>
      </a>
      <div className="nav-links">
        <a href="#simulador">Probar NFC</a>
        <a href="#ofertas" className="nav-cta">Tarjeta personalizada</a>
      </div>
    </nav>
  )
}
