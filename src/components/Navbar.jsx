import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import Logo from './Logo';
import '../styles/Navbar.css';

const links = [
  { to: '/',        label: 'Accueil'  },
  { to: '/about',   label: 'À Propos' },
  { to: '/menu',    label: 'Menu'     },
  { to: '/contact', label: 'Contact'  },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ferme le menu mobile quand on clique ailleurs */
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nb-inner">

        {/* LOGO */}
        <Link to="/" className="nb-logo" onClick={() => setMenuOpen(false)}>
          <Logo size={40} showText={true} light={true} />
        </Link>

        {/* NAV DESKTOP */}
        <nav className={`nb-nav ${menuOpen ? 'open' : ''}`} onClick={e => e.stopPropagation()}>
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => `nb-link ${isActive ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
              <span className="nb-underline" />
            </NavLink>
          ))}
          <Link to="/contact" className="nb-cta" onClick={() => setMenuOpen(false)}>
            Réserver
          </Link>
        </nav>

        {/* HAMBURGER */}
        <button
          className={`nb-hamburger ${menuOpen ? 'open' : ''}`}
          onClick={e => { e.stopPropagation(); setMenuOpen(v => !v); }}
          aria-label="Menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
