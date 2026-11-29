import Link from "next/link";

export function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark" aria-label="Francesco, inicio">FRANCESCO<span>GASTRONOMÍA</span></Link>
      <nav>
        <a href="#experiencias">Experiencias</a>
        <a href="#historia">Nuestra historia</a>
        <a href="#contacto">Contacto</a>
      </nav>
      <a className="header-cta" href="#experiencias">Descubrir <span>↗</span></a>
    </header>
  );
}
