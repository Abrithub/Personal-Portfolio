import React, { useEffect, useRef } from 'react';

/*
  CaseStudyTesfa
  ──────────────
  Full-screen overlay case study for the Tesfa website project.
  Opens when the user clicks "View case study" on the Tesfa project card.

  Props:
    onClose – () => void   called when the overlay should close
*/

/* ─── data ──────────────────────────────────────────────────── */
const META = [
  { label: 'Client',    value: 'Tesfa Social and Development Association' },
  { label: 'My role',   value: 'Design and development' },
  { label: 'Platform',  value: 'Responsive website' },
  { label: 'Stack',     value: 'React · Node.js · MongoDB · Responsive CSS · Figma' },
  { label: 'Status',    value: 'Live at tesfa.et' },
];

const SECTIONS = [
  {
    num: '01',
    title: 'Hero and first impression',
    screen: '/projects/tesfa-website/web-1.jpg',
    label: 'Hero — Home page',
    desc: 'The first screen communicates who Tesfa is and what to do next. It opens on a real photo from a TSDA event with the mission headline over it.',
    bullets: [
      'Contact strip at the top with address, phone, email and social links',
      'Single gold "Donate Now" primary action button',
      'Mission headline written for quick reading over the hero photo',
    ],
  },
  {
    num: '02',
    title: 'About',
    screen: '/projects/tesfa-website/web-2.jpg',
    label: 'About section',
    desc: 'A short, plain introduction — who Tesfa serves, since when, and their civil society registration. For a charity, that detail builds trust immediately.',
    bullets: [
      'Two-column layout: story left, real community photo right',
      'Gold underline on headings, reused consistently across the site',
      'Registration with FDRE Agency for Civil Society stated openly',
    ],
  },
  {
    num: '03',
    title: 'Services',
    screen: '/projects/tesfa-website/web-3.jpg',
    label: 'Services section',
    desc: 'Five programs, each with one photo, a name and one sentence — the visitor sees the full range of work in a single scroll without text overload.',
    bullets: [
      'Welfare, Saving & Credit, Health Services, Skills Training, Scholarship',
      'Rounded photo cards that keep a human, warm focus',
      'Row of three then a centered row of two for visual balance',
    ],
  },
  {
    num: '04',
    title: 'Partners',
    screen: '/projects/tesfa-website/web-4.jpg',
    label: 'Partnerships section',
    desc: 'Logos of the government bodies, telecoms, banks and international organizations TSDA works with. A strong credibility signal for donors and grant partners.',
    bullets: [
      'Ministry of Women and Social Affairs, Ethio Telecom, USAID, HelpAge International, Awash Bank',
      'Logos at an even size and consistent spacing',
      'Signals institutional trust without boasting',
    ],
  },
  {
    num: '05',
    title: 'Impact stories',
    screen: '/projects/tesfa-website/web-5.jpg',
    label: 'Real stories, real impact',
    desc: 'Short quotes from people Tesfa has helped — a loan that led to a house, glasses that restored sight, school uniforms. Specific outcomes instead of general praise.',
    bullets: [
      'Three cards with an avatar, a quote and the person\'s name',
      'Soft shadow lifts the cards off the light background',
      'Outcomes are concrete and verifiable, not marketing language',
    ],
  },
  {
    num: '06',
    title: 'Contact',
    screen: '/projects/tesfa-website/web-6.jpg',
    label: 'Contact section',
    desc: 'A simple form next to the organization\'s phone, email and address, so people can reach Tesfa in whichever way they prefer.',
    bullets: [
      'Fields: name, email, subject and an optional message',
      'Clear gold Submit button consistent with the site\'s action color',
      'Contact details with icons beside the form for quick scanning',
    ],
  },
];

/* ─── component ──────────────────────────────────────────────── */
const CaseStudyTesfa = ({ onClose }) => {
  const overlayRef = useRef(null);

  /* Close on Escape */
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => {
      document.removeEventListener('keydown', handler);
    };
  }, [onClose]);

  /* Close on backdrop click */
  const handleBackdrop = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      ref={overlayRef}
      onClick={handleBackdrop}
      style={{
        position: 'fixed', 
        inset: 0,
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

        /* ── top bar ── */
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

        /* ── hero ── */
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

        /* ── body ── */
        .cs-body { padding: 32px 28px; }

        /* ── meta row ── */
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

        /* ── challenge / goal ── */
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
        .cs-insight-sub   { font-size: 12px; color: var(--mu); margin-bottom: 10px; }
        .cs-insight-body  { font-size: 13.5px; color: var(--mu); line-height: 1.65; }

        /* ── section divider label ── */
        .cs-section-label {
          font-size: 11px; font-weight: 700; letter-spacing: .1em;
          text-transform: uppercase; color: var(--mu);
          display: flex; align-items: center; gap: 10px; margin-bottom: 24px;
        }
        .cs-section-label::before { content: attr(data-word); color: var(--ac); font-weight: 700; }
        .cs-section-label::after  { content: ""; flex: 1; height: 1px; background: var(--line); }

        /* ── walkthrough rows ── */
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

        .cs-walk-content {}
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

        /* ── stack section ── */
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

        /* ── design notes ── */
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

        /* ── CTA ── */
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

        /* responsive */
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


        {/* ── Top bar ── */}
        <div className="cs-topbar">
          <div className="cs-nav-links">
            <span style={{ color: 'var(--tx)', fontWeight: 700 }}>abbran</span>
            <a href="#walkthrough-anchor" onClick={e => { e.preventDefault(); document.getElementById('cs-walkthrough')?.scrollIntoView({behavior:'smooth'}); }}>Walkthrough</a>
            <a href="#stack-anchor"       onClick={e => { e.preventDefault(); document.getElementById('cs-stack')?.scrollIntoView({behavior:'smooth'}); }}>Stack</a>
            <a href="https://tesfa.et" target="_blank" rel="noopener noreferrer">Visit site ↗</a>
          </div>
          <button className="cs-close-btn" onClick={onClose}>✕ Close</button>
        </div>

        {/* ── Hero image ── */}
        <div className="cs-hero">
          <img src="/projects/tesfa-website/web-1.jpg" alt="Tesfa website hero" />
          <div className="cs-hero-overlay" />
          <div className="cs-hero-info">
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <span className="cs-badge cs-badge-deployed">Deployed</span>
                <span className="cs-badge cs-badge-web">Web</span>
                <span className="cs-badge cs-badge-web">Case study</span>
              </div>
              <h1 className="cs-project-title">Tesfa</h1>
            </div>
            <a href="https://tesfa.et" target="_blank" rel="noopener noreferrer" className="cs-visit-btn">
              Visit tesfa.et ↗
            </a>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="cs-body">

          {/* Description */}
          <p style={{ fontSize: '16px', color: 'var(--mu)', lineHeight: 1.7, marginBottom: '32px', maxWidth: '64ch' }}>
            A website for a local civil society organization supporting vulnerable women, children and older people in Addis Ababa. It shows what TSDA does, who it works with, and gives visitors a clear way to donate or get in touch.
          </p>

          {/* Meta */}
          <div className="cs-meta">
            {META.map(m => (
              <div key={m.label} className="cs-meta-item">
                <div className="cs-meta-label">{m.label}</div>
                <div className="cs-meta-value">{m.value}</div>
              </div>
            ))}
          </div>

          {/* Challenge + Goal */}
          <div className="cs-two-col">
            <div className="cs-insight-card">
              <div className="cs-insight-num">The challenge</div>
              <div className="cs-insight-title">An organization doing real work, with no clear home online</div>
              <div className="cs-insight-sub" />
              <p className="cs-insight-body">
                Tesfa has worked since 2000 with vulnerable women, children and older adults in Addis Ababa. Its programs, partners and results needed one place where donors, partners and the community could find them.
                The site had to feel trustworthy, show real people instead of stock imagery, and make it easy to donate or make contact.
              </p>
            </div>
            <div className="cs-insight-card">
              <div className="cs-insight-num">The goal</div>
              <div className="cs-insight-title">Show the work, then make acting easy</div>
              <div className="cs-insight-sub" />
              <p className="cs-insight-body">
                I organized the page in the order a first-time visitor asks questions: who is this, what do they do, who backs them, does it work, and how do I help.
                "Donate Now" appears at the top and again after the services, and contact details are always visible.
              </p>
            </div>
          </div>

          {/* Walkthrough */}
          <div id="cs-walkthrough" className="cs-section-label" data-word="Walkthrough">
            Section by section
          </div>

          {SECTIONS.map((s, i) => (
            <div key={s.num} className={`cs-walk-item${i % 2 === 1 ? ' reverse' : ''}`}>
              {/* Screenshot */}
              <div className="cs-walk-screen">
                <img src={s.screen} alt={s.label} loading="lazy" />
                <div className="cs-walk-screen-label">{s.label}</div>
              </div>
              {/* Content */}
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

          {/* Stack */}
          <div id="cs-stack" className="cs-section-label" data-word="Stack" style={{ marginTop: '40px' }}>
            What it is built with
          </div>
          <div className="cs-stack-grid">
            {['React', 'Node.js', 'MongoDB', 'Responsive CSS', 'Figma'].map(t => (
              <div key={t} className="cs-stack-chip">
                <span className="cs-stack-dot" />
                {t}
              </div>
            ))}
          </div>

          {/* Design notes */}
          <div className="cs-design-notes">
            <div className="cs-note">
              <div className="cs-note-title">Gold as the one accent</div>
              <p className="cs-note-body">
                Taken from the TSDA logo and used only on actions and underlines, so "Donate Now" always stands out without competing with the photography.
              </p>
            </div>
            <div className="cs-note">
              <div className="cs-note-title">Real photography</div>
              <p className="cs-note-body">
                Every image is from TSDA's own events and programs, which makes the site feel specific and credible rather than generic.
              </p>
            </div>
            <div className="cs-note">
              <div className="cs-note-title">Rounded, calm shapes</div>
              <p className="cs-note-body">
                Soft corners on photos and cards keep the tone warm and consistent, appropriate for an organization working with vulnerable communities.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="cs-cta">
            <div>
              <p className="cs-cta-title">Want something like this?</p>
              <p className="cs-cta-sub">I design and build websites for organizations and businesses.</p>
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

export default CaseStudyTesfa;
