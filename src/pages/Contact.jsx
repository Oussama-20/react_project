import { useState } from 'react';
import { IconFacebook, IconInstagram, IconTwitterX } from '../components/SocialIcons';
import '../styles/Contact.css';

const socials = [
  { icon: <IconFacebook size={18} />,  label: 'Facebook',  href: '#', color: '#1877f2' },
  { icon: <IconInstagram size={18} />, label: 'Instagram', href: '#', color: '#e1306c' },
  { icon: <IconTwitterX size={18} />,  label: 'Twitter/X', href: '#', color: '#000' },
];

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', telephone: '', sujet: '', message: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.nom.trim())       e.nom       = 'Champ obligatoire';
    if (!form.email.trim())     e.email     = 'Champ obligatoire';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email invalide';
    if (!form.telephone.trim()) e.telephone = 'Champ obligatoire';
    if (!form.message.trim())   e.message   = 'Champ obligatoire';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setForm({ nom: '', email: '', telephone: '', sujet: '', message: '' });
      setErrors({});
      setTimeout(() => setSuccess(false), 7000);
    }, 1400);
  };

  return (
    <div className="contact-page">

      {/* ── HEADER ── */}
      <section className="contact-header">
        <div className="container">
          <div className="section-label">Parlons café</div>
          <h1>Nous sommes<br /><span className="gold-text">à votre écoute</span></h1>
          <p>Une question, une réservation ou juste envie de discuter café ? Écrivez-nous !</p>
        </div>
      </section>

      {/* ── MAIN ── */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">

            {/* INFO */}
            <div className="contact-info">
              <h3>Venez nous voir</h3>
              <p className="info-lead">Disponibles 7j/7 pour répondre à toutes vos questions.</p>

              {[
                { icon: '📍', title: 'Adresse',   lines: ['12 Rue du Café, Benslimane', 'Maroc, 13000'] },
                { icon: '📞', title: 'Téléphone', lines: ['+212 52 345 6789', '+212 66 123 4567'] },
                { icon: '✉️', title: 'Email',     lines: ['contact@cafeshop.ma', 'reservation@cafeshop.ma'] },
                { icon: '🕐', title: 'Horaires',  lines: ['Lun – Ven : 07h00 – 22h00', 'Sam – Dim : 08h00 – 23h00'] },
              ].map((info, i) => (
                <div className="info-card" key={i}>
                  <div className="info-icon-wrap">{info.icon}</div>
                  <div>
                    <strong>{info.title}</strong>
                    {info.lines.map((l, j) => <p key={j}>{l}</p>)}
                  </div>
                </div>
              ))}

              <div className="social-block">
                <span>Suivez-nous :</span>
                <div className="social-row">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="social-chip"
                      aria-label={s.label}
                      style={{ '--hover-color': s.color }}
                    >
                      {s.icon}
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* FORM */}
            <div className="form-card">
              <div className="form-card-head">
                <h3>Envoyez-nous un message</h3>
                <p>Réponse garantie sous 24h </p>
              </div>

              {success && (
                <div className="success-alert">
                  <span className="success-check">✅</span>
                  <div>
                    <strong>Message envoyé avec succès !</strong>
                    <p>Merci ! Nous vous répondrons dans les plus brefs délais.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-row-2">
                  <div className="field">
                    <label>Nom complet <span className="req">*</span></label>
                    <div className={`input-box ${errors.nom ? 'err' : ''}`}>
                      <span className="iicon">👤</span>
                      <input type="text" name="nom" placeholder="Votre nom" value={form.nom} onChange={handleChange} />
                    </div>
                    {errors.nom && <span className="err-msg">⚠ {errors.nom}</span>}
                  </div>
                  <div className="field">
                    <label>Email <span className="req">*</span></label>
                    <div className={`input-box ${errors.email ? 'err' : ''}`}>
                      <span className="iicon">✉️</span>
                      <input type="email" name="email" placeholder="votre@email.com" value={form.email} onChange={handleChange} />
                    </div>
                    {errors.email && <span className="err-msg">⚠ {errors.email}</span>}
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="field">
                    <label>Téléphone <span className="req">*</span></label>
                    <div className={`input-box ${errors.telephone ? 'err' : ''}`}>
                      <span className="iicon">📞</span>
                      <input type="tel" name="telephone" placeholder="+212 XX XXX XXXX" value={form.telephone} onChange={handleChange} />
                    </div>
                    {errors.telephone && <span className="err-msg">⚠ {errors.telephone}</span>}
                  </div>
                  <div className="field">
                    <label>Sujet</label>
                    <div className="select-box">
                      <span className="iicon">📋</span>
                      <select name="sujet" value={form.sujet} onChange={handleChange}>
                        <option value="">Choisir un sujet</option>
                        <option value="reservation">📅 Réservation</option>
                        <option value="evenement">🎉 Événement privé</option>
                        <option value="commande">📦 Commande de grains</option>
                        <option value="autre">💬 Autre</option>
                      </select>
                      <span className="select-arrow">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path d="M6 9l6 6 6-6"/>
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>

                <div className="field">
                  <label>Message <span className="req">*</span></label>
                  <div className={`input-box textarea-box ${errors.message ? 'err' : ''}`}>
                    <textarea name="message" placeholder="Décrivez votre demande..." rows="5" value={form.message} onChange={handleChange} />
                  </div>
                  {errors.message && <span className="err-msg">⚠ {errors.message}</span>}
                </div>

                <button type="submit" className={`submit-btn ${loading ? 'loading' : ''}`} disabled={loading}>
                  {loading
                    ? <><span className="spinner" /> Envoi en cours...</>
                    : <>Envoyer le message <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg></>
                  }
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
