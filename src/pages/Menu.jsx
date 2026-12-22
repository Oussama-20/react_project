import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Menu.css';

const categories = [
  {
    id: 'chauds',
    label: '☕ Cafés Chauds',
    items: [
      { icon: '☕', name: 'Espresso',       desc: 'Intense, concentré, parfait en toute occasion.',       prix: '150 DA', badge: 'Bestseller' },
      { icon: '☕', name: 'Double Espresso', desc: 'Pour les amateurs de café fort et concentré.',          prix: '200 DA', badge: '' },
      { icon: '🥛', name: 'Cappuccino',      desc: 'Espresso + lait mousseux onctueux, équilibre parfait.', prix: '250 DA', badge: 'Populaire' },
      { icon: '🍵', name: 'Latte Art',       desc: 'Espresso + lait soyeux avec dessin artistique.',        prix: '300 DA', badge: '' },
      { icon: '☕', name: 'Americano',        desc: 'Espresso allongé à l\'eau chaude, doux et long.',      prix: '200 DA', badge: '' },
      { icon: '🫖', name: 'Flat White',       desc: 'Espresso double + micro-mousse, puissant et crémeux.', prix: '280 DA', badge: 'Nouveau' },
      { icon: '🍫', name: 'Moka',             desc: 'Espresso + chocolat + lait, gourmand et réconfortant.', prix: '300 DA', badge: '' },
      { icon: '☕', name: 'Macchiato',        desc: 'Espresso teinté d\'une touche de mousse de lait.',      prix: '220 DA', badge: '' },
    ],
  },
  {
    id: 'froids',
    label: '🧊 Boissons Froides',
    items: [
      { icon: '🧊', name: 'Iced Latte',    desc: 'Café froid sur glace avec lait, rafraîchissant.',       prix: '350 DA', badge: 'Bestseller' },
      { icon: '🧋', name: 'Frappuccino',   desc: 'Café mixé, glacé et crémeux, irrésistible.',             prix: '400 DA', badge: '' },
      { icon: '🌊', name: 'Cold Brew',     desc: 'Infusion à froid 12h, doux, fort et sans amertume.',    prix: '380 DA', badge: 'Spécial' },
      { icon: '💧', name: 'Nitro Coffee',  desc: 'Cold brew infusé à l\'azote, texture crémeuse unique.', prix: '450 DA', badge: 'Nouveau' },
      { icon: '🍹', name: 'Iced Matcha',   desc: 'Matcha japonais sur glace avec lait d\'avoine.',        prix: '380 DA', badge: '' },
      { icon: '🧊', name: 'Iced Cappuccino', desc: 'Cappuccino version glacée, onctueux et frais.',      prix: '350 DA', badge: '' },
    ],
  },
  {
    id: 'patisseries',
    label: '🍰 Pâtisseries',
    items: [
      { icon: '🥐', name: 'Croissant Beurre',   desc: 'Feuilleté, doré, fait chaque matin à la boulangerie.', prix: '200 DA', badge: 'Maison' },
      { icon: '🍰', name: 'Tiramisu Café',       desc: 'Recette maison au café fort, mascarpone léger.',       prix: '350 DA', badge: 'Maison' },
      { icon: '🧁', name: 'Muffin Choco',        desc: 'Moelleux, généreux en chocolat noir, sans excès.',     prix: '220 DA', badge: '' },
      { icon: '🍮', name: 'Crème Brûlée',        desc: 'Classique français à la vanille de Madagascar.',       prix: '400 DA', badge: 'Signature' },
      { icon: '🥧', name: 'Tarte Citron',        desc: 'Pâte sablée, crème acidulée, meringue dorée.',         prix: '380 DA', badge: '' },
      { icon: '🍫', name: 'Brownie Noix',        desc: 'Dense, fondant, noix de pécan croquantes.',           prix: '280 DA', badge: 'Populaire' },
    ],
  },
  {
    id: 'boutique',
    label: '🛍️ Boutique',
    items: [
      { icon: '📦', name: 'Grains Arabica 250g',  desc: 'Éthiopie Yirgacheffe, notes florales et fruitées.',   prix: '900 DA',  badge: 'Premium' },
      { icon: '📦', name: 'Grains Robusta 250g',  desc: 'Vietnam, corsé, fort, idéal pour l\'espresso.',       prix: '750 DA',  badge: '' },
      { icon: '📦', name: 'Blend Maison 250g',    desc: 'Notre mélange exclusif, équilibré et aromatique.',    prix: '850 DA',  badge: 'Exclusif' },
      { icon: '🎁', name: 'Coffret Découverte',   desc: '3 variétés + guide de préparation + tasse.',          prix: '2500 DA', badge: 'Cadeau' },
      { icon: '⚗️', name: 'Kit Barista Maison',  desc: 'Tamper + doseur + outil latte art pour débuter.',     prix: '3200 DA', badge: '' },
    ],
  },
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState('chauds');

  const current = categories.find(c => c.id === activeTab);

  return (
    <div className="menu-page">

      {/* ── HEADER ── */}
      <section className="menu-header">
        <div className="container">
          <div className="section-label">Notre Carte</div>
          <h1>Des créations pensées<br /><span className="gold-text">pour vos papilles</span></h1>
          <p>Produits frais, grains sélectionnés, préparés avec amour chaque jour.</p>
        </div>
      </section>

      {/* ── TABS ── */}
      <section className="menu-body">
        <div className="container">
          <div className="menu-tabs">
            {categories.map(cat => (
              <button
                key={cat.id}
                className={`menu-tab ${activeTab === cat.id ? 'active' : ''}`}
                onClick={() => setActiveTab(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {current.items.map((item, i) => (
              <div className="menu-card" key={i}>
                {item.badge && <span className="menu-badge">{item.badge}</span>}
                <div className="menu-card-top">
                  <span className="menu-icon">{item.icon}</span>
                  <span className="menu-price">{item.prix}</span>
                </div>
                <h4>{item.name}</h4>
                <p>{item.desc}</p>
                <div className="menu-order">
                  Commander
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="menu-cta">
        <div className="container">
          <div className="cta-box">
            <span className="cta-emoji">🎉</span>
            <h3>Envie d'un événement inoubliable ?</h3>
            <p>Privatisez notre espace pour vos réunions, anniversaires ou team buildings.</p>
            <Link to="/contact" className="btn-gold">
              Nous contacter
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
