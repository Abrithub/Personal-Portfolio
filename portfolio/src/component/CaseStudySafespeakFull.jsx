import React, { useEffect, useRef } from 'react';

/*
  CaseStudySafespeak
  ──────────────────
  Full-screen overlay case study for the SafeSpeak project.
*/

const META = [
  { label: 'Platforms', value: 'Web and React Native mobile' },
  { label: 'Languages', value: 'English, Amharic, Afaan Oromo' },
  { label: 'My role', value: 'Design and development' },
  { label: 'Status', value: 'Web deployed on Vercel' },
];

const WEB_SECTIONS = [
  {
    num: '01',
    title: 'Home page',
    screen: '/projects/safespeak/web-2.jpg',
    label: 'Home',
    desc: 'The first screen explains the purpose in one sentence and gives the two actions a visitor needs: report an incident, or learn how reporting works.',
    bullets: [
      'Report Incident is the single filled button',
      'Urgent phone number sits just below the fold',
      'Language selector, Sign Up and Login stay in the top bar',
    ],
  },
  {
    num: '02',
    title: 'Report by voice',
    screen: '/projects/safespeak/web-1.jpg',
    label: 'Voice report',
    desc: 'For people who cannot or prefer not to type, a voice report is transcribed and submitted. The visitor picks a language, taps the mic and speaks.',
    bullets: [
      'Language choice: English, Amharic or Afaan Oromo',
      'One large mic button as the only action',
      'A note says the report is confidential, with a link to type instead',
    ],
  },
  {
    num: '03',
    title: 'How to report',
    screen: '/projects/safespeak/web-3.jpg',
    label: 'How to report',
    desc: 'A guide before the form, because people reporting abuse need to know what will happen. It has reassurance cards and tutorial videos.',
    bullets: [
      'Three cards: encrypted, anonymous, under five minutes',
      'Tutorial videos with chapters you can jump between',
      'A full walkthrough video of the reporting steps',
    ],
  },
  {
    num: '04',
    title: 'Contact and direct help',
    screen: '/projects/safespeak/web-4.jpg',
    label: 'Contact',
    desc: 'Contact options are laid out so each person can choose the way that feels safest, with a clear route to a live call center.',
    bullets: [
      'Call, email and WhatsApp cards',
      'A call center prompt available 24 hours a day, 7 days a week',
      'Quick Exit button for leaving the site fast',
    ],
  },
  {
    num: '05',
    title: 'Emergency footer',
    screen: '/projects/safespeak/web-5.jpg',
    label: 'Footer',
    desc: 'The footer works as a safety net. An emergency strip is always the first thing above it, followed by the numbers for each type of help.',
    bullets: [
      'Red strip for immediate danger with two numbers',
      'Separate lines: emergency, support, child protection and WhatsApp',
      'Quick links to Report an Incident, Track My Case and My Cases',
    ],
  },
];

const MOBILE_SECTIONS = [
  {
    num: '01',
    title: 'Home',
    screen: '/projects/safespeak/mobile-1.jpg',
    label: 'Home',
    desc: 'Same message and actions as the website, sized for one hand. The urgent phone line is on the first screen.',
  },
  {
    num: '02',
    title: 'AI chat',
    screen: '/projects/safespeak/mobile-2.jpg',
    label: 'AI Support Chat',
    desc: 'SafeSpeak Mentor answers questions, explains what happens after a report and helps with reporting step by step.',
  },
  {
    num: '03',
    title: 'Menu',
    screen: '/projects/safespeak/mobile-3.jpg',
    label: 'Menu',
    desc: 'Every main task is one tap away: report, track a case, chat, FAQ. A red Quick Exit button is always at the bottom.',
  },
  {
    num: '04',
    title: 'Sign in',
    screen: '/projects/safespeak/mobile-4.jpg',
    label: 'Sign in',
    desc: 'Continue with Google or use a username and password to see your cases and appointments.',
  },
];

const CaseStudySafespeak = ({ onClose }) => {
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
        .cs-insight-sub   { font-size: 12px; color: var(--mu); margin-bottom: 10px; }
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
            <a href="#web-anchor" onClick={e => { e.preventDefault(); document.getElementById('cs-web')?.scrollIntoView({behavior:'smooth'}); }}>Web</a>
            <a href="#mobile-anchor" onClick={e => { e.preventDefault(); document.getElementById('cs-mobile')?.scrollIntoView({behavior:'smooth'}); }}>Mobile</a>
            <a href="#stack-anchor" onClick={e => { e.preventDefault(); document.getElementById('cs-stack')?.scrollIntoView({behavior:'smooth'}); }}>Stack</a>
            <a href="https://safe-speak-csqk.vercel.app/home" target="_blank" rel="noopener noreferrer">Visit site ↗</a>
          </div>
          <button className="cs-close-btn" onClick={onClose}>✕ Close</button>
        </div>

        {/* Video Demo Section - FIRST THING USERS SEE */}
        <div style={{ padding: '24px 28px 0' }}>
          <div className="cs-section-label" data-word="Demo" style={{ marginBottom: '14px' }}>
            See it in action
          </div>
          <div style={{
            border: '1px solid var(--line)',
            borderRadius: '12px',
            overflow: 'hidden',
            marginBottom: '0',
            background: 'var(--card)',
          }}>
            <video
              controls
              preload="metadata"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                background: '#000',
              }}
              poster="/projects/safespeak/web-2.jpg"
            >
              <source src="/safespeak_video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <div style={{
              padding: '12px 16px',
              fontSize: '12px',
              color: 'var(--mu)',
              borderTop: '1px solid var(--line)',
              textAlign: 'center',
            }}>
              SafeSpeak product walkthrough — Click play to watch
            </div>
          </div>
        </div>

        <div className="cs-hero">
          <img src="/projects/safespeak/web-2.jpg" alt="SafeSpeak hero" />
          <div className="cs-hero-overlay" />
          <div className="cs-hero-info">
            <div>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                <span className="cs-badge cs-badge-deployed">Deployed</span>
                <span className="cs-badge cs-badge-web">Web + Mobile</span>
                <span className="cs-badge cs-badge-web">Case study</span>
              </div>
              <h1 className="cs-project-title">SafeSpeak</h1>
            </div>
            <a href="https://safe-speak-csqk.vercel.app/home" target="_blank" rel="noopener noreferrer" className="cs-visit-btn">
              Open the web app ↗
            </a>
          </div>
        </div>

        <div className="cs-body">
          <p style={{ fontSize: '16px', color: 'var(--mu)', lineHeight: 1.7, marginBottom: '32px', maxWidth: '64ch' }}>
            An anonymous abuse-reporting and case-management platform in English, Amharic and Afaan Oromo, with an AI support chat, case tracking, and tools for police and admins.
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
              <div className="cs-insight-title">Reporting abuse is hard, and fear is part of the problem</div>
              <div className="cs-insight-sub" />
              <p className="cs-insight-body">
                People who experience abuse often do not report it because they worry about being identified, not being believed, or not knowing what happens next. Language and typing ability can be extra barriers.
                SafeSpeak had to feel safe on the first screen, work in three languages, and give each person more than one way to ask for help.
              </p>
            </div>
            <div className="cs-insight-card">
              <div className="cs-insight-num">The goal</div>
              <div className="cs-insight-title">Make the first step small, private and clear</div>
              <div className="cs-insight-sub" />
              <p className="cs-insight-body">
                Every screen answers one worry: is this private, what do I do, and what happens next. Reporting can be typed or spoken, and an AI mentor explains the process.
                Behind the reporter's view, police and admin tools manage cases so a report leads to action.
              </p>
            </div>
          </div>

          <div id="cs-web" className="cs-section-label" data-word="Web app">
            Walkthrough
          </div>

          {WEB_SECTIONS.map((s, i) => (
            <div key={s.num} className={`cs-walk-item${i % 2 === 1 ? ' reverse' : ''}`}>
              <div className="cs-walk-screen">
                <img src={s.screen} alt={s.label} loading="lazy" />
                <div className="cs-walk-screen-label">{s.label}</div>
              </div>
              <div className="cs-walk-content">
                <div className="cs-walk-num">{s.num}</div>
                <h3 className="cs-walk-title">{s.title}</h3>
                <p className="cs-walk-desc">{s.desc}</p>
                {s.bullets && (
                  <ul className="cs-walk-bullets">
                    {s.bullets.map(b => <li key={b}>{b}</li>)}
                  </ul>
                )}
              </div>
            </div>
          ))}

          <div id="cs-mobile" className="cs-section-label" data-word="Mobile app" style={{ marginTop: '40px' }}>
            The same help, in your pocket
          </div>
          <p style={{ fontSize: '14px', color: 'var(--mu)', marginBottom: '24px' }}>
            Built with React Native. The bottom bar keeps Home, FAQ, Report, AI Chat and Sign In in thumb reach.
          </p>

          {MOBILE_SECTIONS.map((s, i) => (
            <div key={s.num} className={`cs-walk-item${i % 2 === 1 ? ' reverse' : ''}`}>
              <div className="cs-walk-screen">
                <img src={s.screen} alt={s.label} loading="lazy" />
                <div className="cs-walk-screen-label">{s.label}</div>
              </div>
              <div className="cs-walk-content">
                <div className="cs-walk-num">{s.num}</div>
                <h3 className="cs-walk-title">{s.title}</h3>
                <p className="cs-walk-desc">{s.desc}</p>
              </div>
            </div>
          ))}

          <div id="cs-stack" className="cs-section-label" data-word="Stack" style={{ marginTop: '40px' }}>
            What it is built with
          </div>
          <div className="cs-stack-grid">
            {['React', 'React Native', 'Node.js', 'Express', 'MongoDB', 'NLP'].map(t => (
              <div key={t} className="cs-stack-chip">
                <span className="cs-stack-dot" />
                {t}
              </div>
            ))}
          </div>

          <div className="cs-design-notes">
            <div className="cs-note">
              <div className="cs-note-title">Calm blue and navy</div>
              <p className="cs-note-body">
                A steady, serious palette with one bright blue for the main actions, so the choice is always obvious.
              </p>
            </div>
            <div className="cs-note">
              <div className="cs-note-title">Safety built into the layout</div>
              <p className="cs-note-body">
                Quick Exit, emergency numbers and a call center option are on every main screen, not hidden in settings.
              </p>
            </div>
            <div className="cs-note">
              <div className="cs-note-title">Three languages, two input modes</div>
              <p className="cs-note-body">
                Amharic and Afaan Oromo sit beside English, and voice reporting removes the need to type.
              </p>
            </div>
          </div>

          <div className="cs-cta">
            <div>
              <p className="cs-cta-title">Need a product that people can trust?</p>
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

export default CaseStudySafespeak;
