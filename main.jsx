import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

function Crown({ small = false }) {
  return <span className={`crown ${small ? 'crown-small' : ''}`} aria-hidden="true">♛</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#inicio" onClick={closeMenu} aria-label="El Valle de los Reyes, inicio">
          <Crown small />
          <span>EL VALLE<br/>DE LOS REYES<sup>®</sup></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú" aria-expanded={menuOpen}>
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#inicio" onClick={closeMenu}>Inicio</a>
          <a href="#artistas" onClick={closeMenu}>Artistas</a>
          <a href="#lanzamientos" onClick={closeMenu}>Lanzamientos</a>
          <a href="#sello" onClick={closeMenu}>El sello</a>
          <a href="#contacto" onClick={closeMenu}>Contacto</a>
        </nav>
        <div className="socials">
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">ig</a>
          <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">▶</a>
          <a href="https://open.spotify.com/" target="_blank" rel="noreferrer" aria-label="Spotify">◉</a>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-art" aria-hidden="true">
            <div className="halo"></div><div className="crown-outline">♛</div>
            <div className="hero-grain"></div>
          </div>
          <div className="hero-copy">
            <p className="eyebrow">SELLO DISCOGRÁFICO CHILENO</p>
            <h1>EL VALLE<br/>DE LOS REYES<span>®</span></h1>
            <p className="hero-subtitle">Música urbana, desarrollo de artistas<br className="desktop-only"/> y proyección global.</p>
            <a className="outline-button" href="#sello">CONOCE EL SELLO <span>↗</span></a>
          </div>
          <div className="hero-bottom"><span>INDEPENDIENTE POR NATURALEZA</span><span>SANTIAGO · CHILE</span></div>
        </section>

        <section className="coming-section" aria-label="Secciones próximamente">
          <a className="coming-card artists-card" id="artistas" href="#contacto">
            <div className="card-watermark">♛</div>
            <p className="eyebrow">NUEVO TALENTO</p>
            <h2>ARTISTAS</h2>
            <span className="coming-pill">PRÓXIMAMENTE</span>
          </a>
          <a className="coming-card releases-card" id="lanzamientos" href="#contacto">
            <div className="card-watermark">◌</div>
            <p className="eyebrow">MÚSICA NUEVA</p>
            <h2>LANZAMIENTOS</h2>
            <span className="coming-pill">PRÓXIMAMENTE</span>
          </a>
        </section>

        <section className="about" id="sello">
          <div className="about-visual" aria-hidden="true">
            <div className="mic-glow"></div>
            <div className="mic-head"></div><div className="mic-body"></div><div className="mic-stand"></div>
            <div className="visual-caption">SONIDO · IDENTIDAD · LEGADO</div>
          </div>
          <div className="about-copy">
            <div className="section-label"><span>EL SELLO</span><i></i></div>
            <h2>Un sello discográfico<br/>chileno con <strong>x3 Platino.</strong></h2>
            <p>El Valle de los Reyes es un sello discográfico chileno dedicado al desarrollo, producción y proyección de artistas urbanos, construyendo carreras con identidad e impacto en la escena nacional e internacional.</p>
            <div className="platinum">
              <div className="discs" aria-hidden="true"><span></span><span></span><span></span></div>
              <div className="platinum-text"><strong>x3</strong><span>PLATINO</span></div>
            </div>
            <p className="artist-caption">DESARROLLADOR DE GRANDES ARTISTAS COMO</p>
            <div className="artist-names"><span>Cris MJ</span><i></i><span>Marcianeke</span></div>
            <a className="outline-button" href="#contacto">CONOCE NUESTRA HISTORIA <span>→</span></a>
          </div>
        </section>

        <section className="contact-strip" id="contacto">
          <div><p className="eyebrow">¿TIENES UN PROYECTO?</p><h2>Hagamos historia.</h2></div>
          <a className="outline-button" href="mailto:contacto@elvalledelosreyes.cl">CONTACTAR <span>↗</span></a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#inicio"><Crown small/><span>EL VALLE<br/>DE LOS REYES<sup>®</sup></span></a>
        <div className="footer-links"><a href="#inicio">Inicio</a><a href="#sello">El sello</a><a href="#contacto">Contacto</a></div>
        <div className="socials footer-socials"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">ig</a><a href="https://www.youtube.com/" target="_blank" rel="noreferrer">▶</a><a href="https://open.spotify.com/" target="_blank" rel="noreferrer">◉</a></div>
        <p className="copyright">© {new Date().getFullYear()} El Valle de los Reyes. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
