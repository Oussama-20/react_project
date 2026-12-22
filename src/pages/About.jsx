import { Link } from 'react-router-dom';
import '../styles/About.css';

export default function About() {
  return (
    <div className="about">

      {/* ── PAGE HEADER ── */}
      <section className="page-header">
        <div className="container">
          <div className="section-label">Notre Histoire</div>
          <h1>Nés d'une passion,<br /><span className="gold-text">portés par l'excellence</span></h1>
          <p>Depuis 2010, Café Shop redéfinit l'expérience café à Benslimane.</p>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="story-section">
        <div className="container">
          <div className="story-grid">
            <div className="story-timeline">
              {[
                { year: '2010', title: 'Les débuts', desc: 'Fondé par deux passionnés, Café Shop ouvre ses portes avec une seule machine espresso et une vision claire : offrir un café d\'exception à chaque client.' },
                { year: '2016', title: 'L\'expansion', desc: 'Fort d\'une clientèle fidèle, nous agrandissons l\'espace, enrichissons la carte et commençons à former nos propres baristas selon les standards SCA.' },
                { year: '2020', title: 'La torréfaction', desc: 'Nous lançons notre propre atelier de torréfaction pour maîtriser chaque étape, du grain vert à votre tasse.' },
                { year: 'Aujourd\'hui', title: 'Un lieu de vie', desc: 'Café Shop est bien plus qu\'un café. C\'est un espace de rencontre, de créativité et de partage où chaque tasse raconte une histoire.' },
              ].map((s, i) => (
                <div className="timeline-item" key={i}>
                  <div className="tl-left">
                    <span className="tl-year">{s.year}</span>
                    <div className="tl-line" />
                  </div>
                  <div className="tl-right">
                    <h3>{s.title}</h3>
                    <p>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="story-side">
              <div className="stats-card">
                <div className="stats-icon">☕</div>
                <div className="stats-grid">
                  {[
                    { n: '15+', l: 'Années' },
                    { n: '50+', l: 'Variétés' },
                    { n: '1K+', l: 'Clients' },
                    { n: '5 ★', l: 'Note moyenne' },
                  ].map((s, i) => (
                    <div className="stat-item" key={i}>
                      <strong>{s.n}</strong>
                      <span>{s.l}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="values-list">
                {['Qualité sans compromis', 'Sourcing éthique', 'Équipe passionnée', 'Expérience unique'].map((v, i) => (
                  <div className="value-item" key={i}>
                    <span className="v-check">✓</span>
                    {v}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="team-section">
        <div className="container">
          <div className="section-label">Notre Équipe</div>
          <h2 className="section-title">Les artisans de <span className="gold-text">votre tasse</span></h2>
          <div className="team-grid">
            {[
              { emoji: '👨‍🍳', nom: 'Yacine A.', role: 'Head Barista',    desc: 'Champion national 2019, formé à Milan.' },
              { emoji: '🔥',  nom: 'Nadia K.',  role: 'Coffee Roaster',  desc: 'Experte en torréfaction, 10 ans d\'expérience.' },
              { emoji: '☕',  nom: 'Omar B.',   role: 'Fondateur',        desc: 'Visionnaire passionné du café de spécialité.' },
            ].map((m, i) => (
              <div className="team-card" key={i}>
                <div className="team-avatar">{m.emoji}</div>
                <h4>{m.nom}</h4>
                <span className="team-role">{m.role}</span>
                <p>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-box">
            <h3>Envie de vivre l'expérience ?</h3>
            <p>Venez nous rendre visite ou passez commande en ligne.</p>
            <div className="cta-btns">
              <Link to="/contact" className="btn-gold">Nous contacter
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </Link>
              <Link to="/menu" className="btn-outline-dark">Voir le menu</Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
