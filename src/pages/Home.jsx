import { Link } from 'react-router-dom';
import '../styles/Home.css';

export default function Home() {
  return (
    <div className="home">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-blur b1" />
          <div className="hero-blur b2" />
          <div className="hero-blur b3" />
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="live-dot" />
            Ouvert aujourd'hui · 07h – 22h
          </div>
          <h1>
            L'Art du Café<br />
            <span className="gold-text">Élevé à la Perfection</span>
          </h1>
          <p className="hero-sub">
            Grains d'exception, baristas passionnés et ambiance unique —
            bienvenue au <strong>Café Shop</strong>.
          </p>
          <div className="hero-btns">
            <Link to="/menu" className="btn-gold">
              Voir la carte
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="/about" className="btn-outline">Notre histoire</Link>
          </div>
          <div className="hero-kpis">
            <div className="kpi"><strong>15+</strong><span>Ans d'expérience</span></div>
            <div className="kpi-sep" />
            <div className="kpi"><strong>50+</strong><span>Variétés</span></div>
            <div className="kpi-sep" />
            <div className="kpi"><strong>5 ★</strong><span>Note clients</span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="cup-wrap">
            <div className="steam">
              <span /><span /><span />
            </div>
            <div className="cup-body">
              <div className="cup-liquid" />
              <div className="cup-foam" />
            </div>
            <div className="cup-handle" />
            <div className="cup-saucer" />
          </div>
          <div className="float-tags">
            <span className="ftag">🫘 Arabica</span>
            <span className="ftag delay1">🌿 Bio</span>
            <span className="ftag delay2">⭐ Premium</span>
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="why-section">
        <div className="container">
          <div className="section-label">Pourquoi nous choisir</div>
          <h2 className="section-title">
            Une expérience café<br />
            <span className="gold-text">sans compromis</span>
          </h2>
          <div className="why-grid">
            {[
              { icon: '🫘', tag: 'Origine contrôlée', title: 'Grains d\'Exception', desc: 'Sélectionnés auprès de producteurs éthiques au Brésil, en Éthiopie et en Colombie.' },
              { icon: '🔥', tag: 'Fait maison',        title: 'Torréfaction Artisanale', desc: 'Chaque lot torréfié sur place pour préserver les arômes naturels et la fraîcheur.' },
              { icon: '👨‍🍳', tag: 'SCA Certifié',    title: 'Baristas Experts',  desc: 'Notre équipe formée par des champions nationaux. Chaque geste compte.' },
              { icon: '🌿', tag: 'Sans additifs',      title: '100 % Naturel',     desc: 'Pas d\'additifs, pas de conservateurs. Juste la pureté du café.' },
            ].map((c, i) => (
              <div className="why-card" key={i}>
                <span className="why-icon">{c.icon}</span>
                <span className="why-tag">{c.tag}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED MENU ── */}
      <section className="featured-section">
        <div className="container">
          <div className="section-label">À la une</div>
          <h2 className="section-title">Nos incontournables</h2>
          <div className="featured-grid">
            {[
              { icon: '☕', name: 'Espresso', desc: 'Intense, concentré, parfait.', prix: '150 DA' },
              { icon: '🥛', name: 'Cappuccino', desc: 'Espresso + lait mousseux onctueux.', prix: '250 DA' },
              { icon: '🧊', name: 'Iced Latte', desc: 'Café froid sur glace avec lait.', prix: '350 DA' },
              { icon: '🍵', name: 'Latte Art', desc: 'Espresso + lait soyeux avec dessin.', prix: '300 DA' },
            ].map((item, i) => (
              <div className="feat-card" key={i}>
                <div className="feat-icon">{item.icon}</div>
                <h4>{item.name}</h4>
                <p>{item.desc}</p>
                <span className="feat-price">{item.prix}</span>
              </div>
            ))}
          </div>
          <div className="featured-cta">
            <Link to="/menu" className="btn-gold">
              Voir tout le menu
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="reviews-section">
        <div className="container">
          <div className="section-label">Témoignages</div>
          <h2 className="section-title">Ils nous font <span className="gold-text">confiance</span></h2>
          <div className="reviews-grid">
            {[
              { name: 'Sarah M.', role: 'Architecte',   text: 'Le meilleur flat white de Benslimane. L\'ambiance est parfaite pour travailler.', stars: 5 },
              { name: 'Karim B.', role: 'Entrepreneur',  text: 'Café Shop est devenu mon bureau secondaire. Service impeccable, café exceptionnel.', stars: 5 },
              { name: 'Amira L.', role: 'Designer',      text: 'Des grains incroyables et un latte art digne des meilleurs cafés. Bravo !', stars: 5 },
            ].map((r, i) => (
              <div className="review-card" key={i}>
                <div className="review-stars">{'★'.repeat(r.stars)}</div>
                <p>"{r.text}"</p>
                <div className="review-author">
                  <div className="review-avatar">{r.name[0]}</div>
                  <div>
                    <strong>{r.name}</strong>
                    <span>{r.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
