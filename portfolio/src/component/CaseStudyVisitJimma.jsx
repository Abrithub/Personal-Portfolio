import React, { useEffect, useRef } from 'react';

const META = [
  { label: 'Type', value: 'Tourism website' },
  { label: 'My role', value: 'Design and development' },
  { label: 'Platform', value: 'Responsive web' },
  { label: 'Status', value: 'Live on Vercel' },
];

const SECTIONS = [
  {
    num: '01',
    title: 'Home page',
    screen: '/projects/visit-jimma/web-1.jpg',
    label: 'Home',
    desc: 'The hero states what Jimma is known for, then shows it: a safari truck, an aerial palace photo and a hiker looking at a mountain, with short notes floating over the pictures.',
    bullets: [
      'Headline: land of coffee, waterfalls and culture',
      'Floating cards: 60+ destinations, sustainable tours, up to 50% off',
      'A weekly recommendations row and a Location search with a Book now button',
    ],
  },
  {
    num: '02',
    title: 'Our service',
    screen: '/projects/visit-jimma/web-2.jpg',
    label: 'Services',
    desc: 'Three cards explain why to book through the site, in plain words a first-time traveler understands.',
    bullets: [
      'Lots of Choices, Best Guides and Easy Booking',
      'Icon, title and one sentence on each card',
      'Sits right under the hero so trust is built early',
    ],
  },
  {
    num: '03',
    title: 'Experiences gallery',
    screen: '/projects/visit-jimma/web-3.jpg',
    label: 'Experiences',
    desc: 'A mosaic of what a trip can include, so visitors see the experience before reading about it.',
    bullets: [
      'Cultural events, Great Run, Activities, Hiking, Transport, Security',
      'Tent and Campfire and Dining shown with short descriptions',
      'Large and small photos mixed for a magazine-like layout',
    ],
  },
  {
    num: '04',
    title: 'All destinations',
    screen: '/projects/visit-jimma/web-4.jpg',
    label: 'Destinations',
    desc: 'A showcase where the large background and description change as you pick a destination in the row of cards. This one shows Jimma Abba Jifar, the historic palace.',
    bullets: [
      'Selected destination fills the background with its photo',
      'Description on the left, scrollable cards on the right',
      'View Tour Packages and Learn More under each',
    ],
  },
  {
    num: '05',
    title: 'Contact',
    screen: '/projects/visit-jimma/web-5.jpg',
    label: 'Contact',
    desc: 'A simple form next to the contact details, so travelers can ask questions before they book.',
    bullets: [
      'Name, email, subject dropdown and message',
      'Address, phone and email in a separate card',
      'Subject choice helps sort enquiries',
    ],
  },
];

const CaseStudyVisitJimma = ({ onClose }) => {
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
        .cs-visit-btn {
          display: inline-flex; align-items: center; gap: 7px;
          background: var(--ac); color: var(--onac);
          border: none; border-radius: 999px; padding: 10px 20px;
          font-size: 13px; font-weight: 700; text-decoration: none;
          white-space: nowrap; flex-shrink: 0;
          transition: opacity .2s;
        }
        .cs-visit-btn:hover { opacity: .88; }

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

        .cs-stack-grid {
          display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 32px;
        }
        .cs-stack-chip {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 12px; font-weight: 600; color: var(--tx);
          border: 1px solid var(--line); border-radius: 8px;
          padding: 7px 14px; background: var(--card);
        }
        .cs-stack-dot {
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
            <a href="#walkthrough-anchor" onClick={e => { e.preventDefault(); document.getElementById('cs-walkthrough')?.scrollIntoView({behavior:'smooth'}); }}>Walkthrough</a>
            <a href="#stack-anchor" onClick={e => { e.preventDefault(); document.getElementById('cs-stack')?.scrollIntoView({behavior:'smooth'}); }}>Stack</a>
            <a href="https://visit-jimma.vercel.app" target="_blank" rel="noopener noreferrer">Visit site ↗</a>
          </div>
          <button className="cs-close-btn" onClick={onClose}>✕ Close</button>
        </div>

        <div className="cs-hero">
          <img src="/projects/visit-jimma/web-1.jpg" alt="Visit Jimma hero" />
          <div className="cs-hero-overlay" />
          <div className="cs-hero-info">
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <span className="cs-badge cs-badge-deployed">Deployed</span>
                <span className="cs-badge cs-badge-web">Web</span>
                <span className="cs-badge cs-badge-web">Case study</span>
              </div>
              <h1 className="cs-project-title">Visit Jimma</h1>
            </div>
            <a href="https://visit-jimma.vercel.app" target="_blank" rel="noopener noreferrer" className="cs-visit-btn">
              Visit the site ↗
            </a>
          </div>
        </div>

        <div className="cs-body">
          <p style={{ fontSize: '16px', color: 'var(--mu)', lineHeight: 1.7, marginBottom: '32px', maxWidth: '64ch' }}>
            A tourism website for Jimma, Ethiopia. Visitors can explore destinations, see what a tour includes, browse experiences and get in touch to plan a trip.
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
              <div className="cs-insight-title">Jimma has a lot to see, but little of it is easy to find online</div>
              <p className="cs-insight-body">
                Jimma has coffee heritage, waterfalls, a historic palace and wildlife, yet a traveler planning a trip has to piece it together from scattered sources.
                The site had to bring destinations, experiences and booking help into one clear place.
              </p>
            </div>
            <div className="cs-insight-card">
              <div className="cs-insight-num">The goal</div>
              <div className="cs-insight-title">Make a visitor want to go, then make it easy to ask</div>
              <p className="cs-insight-body">
                Photos lead every section. Short text explains what each destination or service offers, and clear buttons move the visitor from browsing toward a tour.
                The page order follows how people plan: what is here, why book with you, what can I do, where exactly, and how do I ask.
              </p>
            </div>
          </div>

          <div id="cs-walkthrough" className="cs-section-label" data-word="Walkthrough">
            Section by section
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

          <div id="cs-stack" className="cs-section-label" data-word="Stack" style={{ marginTop: '40px' }}>
            What it is built with
          </div>
          <div className="cs-stack-grid">
            {['React', 'Node.js', 'MongoDB', 'Responsive CSS', 'Vercel'].map(t => (
              <div key={t} className="cs-stack-chip">
                <span className="cs-stack-dot" />
                {t}
              </div>
            ))}
          </div>

          <div className="cs-design-notes">
            <div className="cs-note">
              <div className="cs-note-title">Deep teal and warm tan</div>
              <p className="cs-note-body">
                A dark teal header with a sandy accent for buttons, reflecting coffee, forest and earth.
              </p>
            </div>
            <div className="cs-note">
              <div className="cs-note-title">Photography does the selling</div>
              <p className="cs-note-body">
                Large landscape and culture images carry each section, with short text beside them.
              </p>
            </div>
            <div className="cs-note">
              <div className="cs-note-title">Browse by exploring</div>
              <p className="cs-note-body">
                The destinations section changes its whole background as you choose, so browsing feels like a journey.
              </p>
            </div>
          </div>

          <div className="cs-cta">
            <div>
              <p className="cs-cta-title">Have a place or business to show?</p>
              <p className="cs-cta-sub">I build websites that make people want to visit.</p>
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

export default CaseStudyVisitJimma;
