import React, { useEffect, useRef } from 'react';

const META = [
  { label: 'Platform', value: 'Mobile-first web app' },
  { label: 'Languages', value: 'English, Amharic' },
  { label: 'My role', value: 'Design and development' },
  { label: 'Status', value: 'Deployed on Vercel' },
];

const SECTIONS = [
  {
    num: '01',
    title: 'Home',
    screen: '/projects/green-house-cafe/mobile-1.jpg',
    label: 'Home',
    desc: 'The first screen shows where you are, what is on offer today and where to start looking.',
    bullets: [
      'Table number and dine in label at the top',
      'Search bar for burgers, pizza, coffee and more',
      'Daily special slider and photo categories',
      'Language button and notifications beside the name',
    ],
  },
  {
    num: '02',
    title: 'Menu',
    screen: '/projects/green-house-cafe/mobile-2.jpg',
    label: 'Menu',
    desc: 'Category tabs switch the list without leaving the screen, and each dish card carries what a guest needs to decide.',
    bullets: [
      'Swipeable category tabs',
      'Popular label and favorite button',
      'Description, rating and price in birr',
      'One round button to add to the cart',
    ],
  },
];

const FEATURES = [
  'Menu categories',
  'Search',
  'Daily specials',
  'Cart',
  'Favorites',
  'Language switch',
];

const CaseStudyGreenHouse = ({ onClose }) => {
  const overlayRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => {
      document.removeEventListener('keydown', handler);
    };
  }, [onClose]);

  const handleBackdrop = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleBackdrop}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(4, 10, 8, 0.85)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        zIndex: 2000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px 16px',
      }}
    >
      <style>{`
        .cs-wrap {
          width: 100%; max-width: 900px;
          max-height: 90vh;
          background: var(--bg);
          border: 1px solid var(--line);
          border-radius: 20px;
          overflow-y: auto;
          overflow-x: hidden;
          animation: cs-slide-up .35s cubic-bezier(.22,.68,0,1.2) both;
        }
        @keyframes cs-slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to   { opacity: 1; transform: none; }
        }

        .cs-topbar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 16px 24px; border-bottom: 1px solid var(--line);
          position: sticky; top: 0; background: var(--bg); z-index: 10;
        }
        .cs-nav-links {
          display: flex; gap: 20px; font-size: 12px; font-weight: 600;
          color: var(--mu);
        }
        .cs-nav-links a {
          color: var(--mu); text-decoration: none; transition: color .15s;
        }
        .cs-nav-links a:hover { color: var(--ac); }
        .cs-close-btn {
          background: none; border: 1px solid var(--line); border-radius: 8px;
          color: var(--mu); padding: 6px 14px; font-size: 12px; font-weight: 600;
          cursor: pointer; font-family: inherit; transition: border-color .15s, color .15s;
        }
        .cs-close-btn:hover { border-color: var(--ac); color: var(--ac); }

        .cs-hero {
          position: relative; width: 100%;
          aspect-ratio: 16/7; overflow: hidden;
          background: var(--card);
        }
        .cs-hero img {
          width: 100%; height: 100%; object-fit: cover; display: block;
        }
        .cs-hero-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 40%, rgba(4,10,8,.85) 100%);
        }
        .cs-hero-info {
          position: absolute; bottom: 24px; left: 28px; right: 28px;
          display: flex; align-items: flex-end; justify-content: space-between; gap: 16px;
        }
        .cs-badge {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 999px;
        }
        .cs-badge-deployed { background: rgba(34,197,94,.15); color: #22c55e; border: 1px solid rgba(34,197,94,.3); }
        .cs-badge-web      { background: rgba(255,255,255,.07); color: var(--mu); }
        .cs-project-title  { font-size: clamp(28px,4vw,44px); font-weight: 700; color: var(--tx); margin: 8px 0 0; }

        .cs-body { padding: 32px 28px; }

        .cs-meta {
          display: flex; flex-wrap: wrap; gap: 0;
          border: 1px solid var(--line); border-radius: 14px;
          overflow: hidden; margin-bottom: 40px;
        }
        .cs-meta-item {
          flex: 1; min-width: 140px; padding: 16px 20px;
          border-right: 1px solid var(--line);
        }
        .cs-meta-item:last-child { border-right: none; }
        .cs-meta-label {
          font-size: 10px; font-weight: 700; letter-spacing: .1em;
          text-transform: uppercase; color: var(--mu); margin-bottom: 5px;
        }
        .cs-meta-value { font-size: 13px; font-weight: 600; color: var(--tx); line-height: 1.4; }

        .cs-two-col {
          display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 40px;
        }
        .cs-insight-card {
          border: 1px solid var(--line); border-radius: 14px;
          padding: 22px; background: var(--card);
        }
        .cs-insight-num {
          font-size: 11px; font-weight: 700; color: var(--ac); letter-spacing: .08em;
          margin-bottom: 6px;
        }
        .cs-insight-title { font-size: 16px; font-weight: 700; color: var(--tx); margin-bottom: 4px; }
        .cs-insight-body  { font-size: 13.5px; color: var(--mu); line-height: 1.65; }

        .cs-section-label {
          font-size: 11px; font-weight: 700; letter-spacing: .1em;
          text-transform: uppercase; color: var(--mu);
          display: flex; align-items: center; gap: 10px; margin-bottom: 24px;
        }
        .cs-section-label::before { content: attr(data-word); color: var(--ac); font-weight: 700; }
        .cs-section-label::after  { content: ""; flex: 1; height: 1px; background: var(--line); }

        .cs-walk-item {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 28px; align-items: start;
          padding: 28px 0; border-bottom: 1px solid var(--line);
        }
        .cs-walk-item:last-child { border-bottom: none; }
        .cs-walk-item.reverse    { direction: rtl; }
        .cs-walk-item.reverse > * { direction: ltr; }

        .cs-walk-screen {
          border-radius: 10px; overflow: hidden;
          border: 1px solid var(--line);
          background: var(--card);
        }
        .cs-walk-screen img { width: 100%; display: block; }
        .cs-walk-screen-label {
          font-size: 11px; color: var(--mu); padding: 8px 12px;
          border-top: 1px solid var(--line); background: var(--card);
          text-align: center; letter-spacing: .04em;
        }

        .cs-walk-num   { font-size: 11px; font-weight: 700; color: var(--ac); letter-spacing: .08em; margin-bottom: 8px; }
        .cs-walk-title { font-size: 20px; font-weight: 700; color: var(--tx); margin-bottom: 10px; }
        .cs-walk-desc  { font-size: 13.5px; color: var(--mu); line-height: 1.65; margin-bottom: 16px; }
        .cs-walk-bullets { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
        .cs-walk-bullets li {
          display: flex; align-items: flex-start; gap: 10px;
          font-size: 13px; color: var(--mu); line-height: 1.5;
        }
        .cs-walk-bullets li::before {
          content: ""; width: 6px; height: 6px; border-radius: 50%;
          background: var(--ac); flex-shrink: 0; margin-top: 5px;
        }

        .cs-features-grid {
          display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 32px;
        }
        .cs-feature-chip {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 12px; font-weight: 600; color: var(--tx);
          border: 1px solid var(--line); border-radius: 8px;
          padding: 7px 14px; background: var(--card);
        }
        .cs-feature-dot {
          width: 7px; height: 7px; border-radius: 50%; background: var(--ac);
        }

        .cs-design-notes {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 14px; margin-bottom: 40px;
        }
        .cs-note {
          border: 1px solid var(--line); border-radius: 12px;
          padding: 18px; background: var(--card);
        }
        .cs-note-title { font-size: 13px; font-weight: 700; color: var(--ac); margin-bottom: 6px; }
        .cs-note-body  { font-size: 12px; color: var(--mu); line-height: 1.55; }

        .cs-cta {
          display: flex; align-items: center; justify-content: space-between;
          gap: 20px; flex-wrap: wrap;
          padding: 24px 28px; border-radius: 16px;
          background: linear-gradient(120deg, var(--acd, #0b7a4f), var(--ac));
          color: #04150d;
        }
        .cs-cta-title { font-size: 18px; font-weight: 700; margin: 0 0 4px; color: #04150d; }
        .cs-cta-sub   { font-size: 13px; color: rgba(4,21,13,.75); margin: 0; }
        .cs-cta-actions { display: flex; gap: 10px; flex-wrap: wrap; }
        .cs-btn-dark {
          background: #04150d; color: var(--ac); border: none; border-radius: 999px;
          padding: 10px 20px; font-size: 13px; font-weight: 700;
          text-decoration: none; cursor: pointer; white-space: nowrap;
          font-family: inherit; transition: opacity .2s;
        }
        .cs-btn-dark:hover { opacity: .88; }
        .cs-btn-ghost {
          background: rgba(4,21,13,.2); color: #04150d;
          border: 1px solid rgba(4,21,13,.3); border-radius: 999px;
          padding: 10px 20px; font-size: 13px; font-weight: 600;
          text-decoration: none; cursor: pointer; white-space: nowrap;
          font-family: inherit; transition: background .2s;
        }
        .cs-btn-ghost:hover { background: rgba(4,21,13,.35); }

        @media (max-width: 700px) {
          .cs-two-col       { grid-template-columns: 1fr; }
          .cs-walk-item     { grid-template-columns: 1fr; }
          .cs-walk-item.reverse { direction: ltr; }
          .cs-design-notes  { grid-template-columns: 1fr; }
          .cs-meta-item     { min-width: 100%; border-right: none; border-bottom: 1px solid var(--line); }
          .cs-meta-item:last-child { border-bottom: none; }
          .cs-body          { padding: 20px 16px; }
          .cs-hero-info     { flex-direction: column; align-items: flex-start; bottom: 16px; left: 16px; right: 16px; }
        }
      `}</style>

      <div className="cs-wrap">
        <div className="cs-topbar">
          <div className="cs-nav-links">
            <span style={{ color: 'var(--tx)', fontWeight: 700 }}>abbran</span>
            <a href="#screens-anchor" onClick={e => { e.preventDefault(); document.getElementById('cs-screens')?.scrollIntoView({behavior:'smooth'}); }}>Screens</a>
            <a href="#features-anchor" onClick={e => { e.preventDefault(); document.getElementById('cs-features')?.scrollIntoView({behavior:'smooth'}); }}>Features</a>
          </div>
          <button className="cs-close-btn" onClick={onClose}>✕ Close</button>
        </div>

        <div className="cs-hero">
          <img src="/projects/green-house-cafe/mobile-1.jpg" alt="Green House Café" />
          <div className="cs-hero-overlay" />
          <div className="cs-hero-info">
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <span className="cs-badge cs-badge-deployed">Deployed</span>
                <span className="cs-badge cs-badge-web">Web app</span>
                <span className="cs-badge cs-badge-web">Mobile-first</span>
                <span className="cs-badge cs-badge-web">Case study</span>
              </div>
              <h1 className="cs-project-title">Green House Café</h1>
            </div>
          </div>
        </div>

        <div className="cs-body">
          <p style={{ fontSize: '16px', color: 'var(--mu)', lineHeight: 1.7, marginBottom: '32px', maxWidth: '64ch' }}>
            A café ordering web app for dine-in guests. Browse the menu by category, search dishes, see daily specials and add items to a cart from your own phone.
          </p>

          <div className="cs-meta">
            {META.map(m => (
              <div key={m.label} className="cs-meta-item">
                <div className="cs-meta-label">{m.label}</div>
                <div className="cs-meta-value">{m.value}</div>
              </div>
            ))}
          </div>

          <div className="cs-two-col">
            <div className="cs-insight-card">
              <div className="cs-insight-num">The challenge</div>
              <div className="cs-insight-title">Ordering at a café table often means waiting</div>
              <p className="cs-insight-body">
                Guests wait for a printed menu, then wait again to order. A long menu is also hard to scan on a small screen.
                The app had to open in a phone browser and make food easy to find with one thumb.
              </p>
            </div>
            <div className="cs-insight-card">
              <div className="cs-insight-num">The goal</div>
              <div className="cs-insight-title">Make the menu quick to browse and easy to order from</div>
              <p className="cs-insight-body">
                Photos lead the way, categories shorten the search, and prices are shown in birr.
                The table number stays at the top, so guests can see they are ordering for dine in.
              </p>
            </div>
          </div>

          <div id="cs-screens" className="cs-section-label" data-word="Mobile app">
            Walkthrough
          </div>

          {SECTIONS.map((s, i) => (
            <div key={s.num} className={`cs-walk-item${i % 2 === 1 ? ' reverse' : ''}`}>
              <div className="cs-walk-screen">
                <img src={s.screen} alt={s.label} loading="lazy" />
                <div className="cs-walk-screen-label">{s.label}</div>
              </div>
              <div className="cs-walk-content">
                <div className="cs-walk-num">{s.num}</div>
                <h3 className="cs-walk-title">{s.title}</h3>
                <p className="cs-walk-desc">{s.desc}</p>
                <ul className="cs-walk-bullets">
                  {s.bullets.map(b => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </div>
          ))}

          <div id="cs-features" className="cs-section-label" data-word="Features" style={{ marginTop: '40px' }}>
            What guests can do
          </div>
          <div className="cs-features-grid">
            {FEATURES.map(f => (
              <div key={f} className="cs-feature-chip">
                <span className="cs-feature-dot" />
                {f}
              </div>
            ))}
          </div>

          <div className="cs-design-notes">
            <div className="cs-note">
              <div className="cs-note-title">Leaf green and warm white</div>
              <p className="cs-note-body">
                Green carries the name and the actions. A warm light background keeps food photos looking natural.
              </p>
            </div>
            <div className="cs-note">
              <div className="cs-note-title">Thumb-first navigation</div>
              <p className="cs-note-body">
                Home, Menu, Search, Cart and Profile sit in a floating bar at the bottom.
              </p>
            </div>
            <div className="cs-note">
              <div className="cs-note-title">Pictures before words</div>
              <p className="cs-note-body">
                Categories and dishes are recognized by photo first, then by name.
              </p>
            </div>
          </div>

          <div className="cs-cta">
            <div>
              <p className="cs-cta-title">Want ordering to be easy at your tables?</p>
              <p className="cs-cta-sub">I design and build web and mobile apps for organizations.</p>
            </div>
            <div className="cs-cta-actions">
              <button
                className="cs-btn-dark"
                onClick={() => { onClose(); setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 300); }}
              >
                Let's talk →
              </button>
              <button className="cs-btn-ghost" onClick={onClose}>
                ← Back to projects
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyGreenHouse;
