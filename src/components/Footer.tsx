export function Footer() {
  return (
    <footer id="contacto" className="footer">
      <div className="footer__top">
        <div className="wordmark wordmark--footer">FRANCESCO<span>GASTRONOMÍA</span></div>
        <p>Tres experiencias.<br />Una misma pasión.</p>
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} FRANCESCO. Todos los derechos reservados.</span>
        <a href="#top">VOLVER ARRIBA ↑</a>
      </div>
    </footer>
  );
}
