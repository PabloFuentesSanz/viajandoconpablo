import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-section">
            <h3 className="footer-brand">
              <span className="footer-icon">✈️</span>
              Viajando con Pablo
            </h3>
            <p className="footer-description">
              Descubre el mundo a través de mis experiencias. Guías de viaje,
              consejos y aventuras que te inspirarán a explorar nuevos destinos.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Explora</h4>
            <ul className="footer-links">
              <li>
                <a href="/">Inicio</a>
              </li>
              <li>
                <a href="/blog">Blog</a>
              </li>
              <li>
                <a href="/#destinos">Destinos</a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="footer-section">
            <h4 className="footer-title">Síguenos</h4>
            <ul className="footer-links">
              <li>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Twitter
                </a>
              </li>
              <li>
                <a href="#" target="_blank" rel="noopener noreferrer">
                  Pinterest
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4 className="footer-title">Contacto</h4>
            <ul className="footer-links">
              <li>
                <a href="mailto:hola@viajandoconpablo.com">Email</a>
              </li>
              <li>
                <a href="#">Newsletter</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} Viajando con Pablo. Todos los derechos reservados.
          </p>
          <div className="footer-legal">
            <a href="#">Privacidad</a>
            <span>•</span>
            <a href="#">Términos</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
