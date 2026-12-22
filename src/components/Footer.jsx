import { Link } from 'react-router-dom';
import { IconFacebook, IconInstagram, IconTwitterX } from './SocialIcons';
import Logo from './Logo';
import '../styles/Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="ft-container">

        {/* ── LOGO + DESC ── */}
        <div className="ft-brand">
          <Link to="/" className="ft-logo-link">
            <Logo size={42} showText={true} light={true} />
          </Link>
          <p>Votre café de spécialité au cœur de Benslimane.</p>
        </div>

        {/* ── LIENS ── */}
        <nav className="ft-nav">
          <Link to="/">Accueil</Link>
          <Link to="/about">À Propos</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* ── SOCIAL ── */}
        <div className="ft-social">
          <a href="#" className="ft-soc-btn social-fb" aria-label="Facebook">
            <IconFacebook size={20} />
          </a>
          <a href="#" className="ft-soc-btn social-ig" aria-label="Instagram">
            <IconInstagram size={20} />
          </a>
          <a href="#" className="ft-soc-btn social-tw" aria-label="Twitter/X">
            <IconTwitterX size={20} />
          </a>
        </div>

      </div>

      {/* ── BAS ── */}
      <div className="ft-bottom">
        <span>© 2026 Café Shop — Benslimane, Maroc</span>
      </div>
    </footer>
  );
}
