import React from 'react';
import { FaGithub, FaLinkedin, FaTelegram, FaWhatsapp, FaEnvelope, FaDownload, FaMapMarkerAlt } from 'react-icons/fa';

/* ─── decorative data ─────────────────────────────────────── */

const CODE_LINES = [
  'const app = express();',
  'app.use(express.json());',
  '',
  "app.get('/req, res =>",
  "  message: 'Building digital",
  '  solutions',
  '});',
  '',
  '// Full-Stack Developer',
  '// React + Node.js + MongoDB',
  '// API Integrations',
  '// Digital Solutions',
];

/* ─── component ───────────────────────────────────────────── */

const Hero = () => (
  <section
    id='home'
    style={{
      background: 'radial-gradient(60% 90% at 62% 40%, rgba(25,213,138,0.17), transparent 68%), var(--bg2)',
      height: 'calc(100vh - 60px)',
      minHeight: '600px',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '60px',
      position: 'relative',
      overflow: 'hidden',
    }}
  >

    {/* ══ TOP circuit line — hugs the very top of the hero, well above the portrait ══ */}
    <svg
      aria-hidden='true'
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '70px',
        zIndex: 0,
        opacity: 0.45,
        pointerEvents: 'none',
      }}
      viewBox='0 0 1200 70'
      preserveAspectRatio='none'
    >
      <path
        d='M0 60 L60 60 L80 40 L140 40 L160 20 L260 20 L280 40 L380 40 L400 20 L520 20 L540 40 L620 40 L640 20 L720 20 L740 40 L860 40 L880 20 L980 20 L1000 40 L1100 40 L1120 20 L1200 20'
        fill='none'
        stroke='var(--ac)'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      {/* connector dots */}
      {[80,160,280,400,540,640,740,880,1000,1120].map(x => (
        <circle key={x} cx={x} cy={x % 160 === 0 ? 20 : 40} r='2.5' fill='var(--ac)' />
      ))}
    </svg>

    {/* ══ BOTTOM zigzag circuit decoration ══ */}
    <svg
      aria-hidden='true'
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '64px',
        zIndex: 1,
        opacity: 0.5,
        pointerEvents: 'none',
        filter: 'drop-shadow(0 0 4px rgba(25,213,138,0.6))',
      }}
      viewBox='0 0 1200 64'
      preserveAspectRatio='none'
    >
      <path
        d='M0 44 L40 44 L60 24 L100 24 L120 44 L200 44 L220 24 L260 24 L280 44 L340 44 L360 24 L400 24 L420 44 L520 44 L540 24 L600 24 L620 44 L700 44 L720 24 L780 24 L800 44 L880 44 L900 24 L940 24 L960 44 L1040 44 L1060 24 L1120 24 L1140 44 L1200 44'
        fill='none'
        stroke='var(--ac)'
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      {/* vertical connector stubs at key nodes */}
      {[60,120,220,280,360,420,540,620,720,800,900,960,1060,1140].map((x, i) => (
        <line key={x} x1={x} y1={i % 2 === 0 ? 24 : 44} x2={x} y2={i % 2 === 0 ? 14 : 54}
          stroke='var(--ac)' strokeWidth='1.5' strokeLinecap='round' />
      ))}
      {[60,120,220,280,360,420,540,620,720,800,900,960,1060,1140].map((x, i) => (
        <circle key={`d-${x}`} cx={x} cy={i % 2 === 0 ? 24 : 44} r='2.5' fill='var(--ac)' />
      ))}
    </svg>

    {/* ══ Soft bottom fade so next section doesn't harshly appear ══ */}
    <div
      aria-hidden='true'
      style={{
        position: 'absolute',
        left: 0, right: 0, bottom: 0,
        height: '100px',
        background: 'linear-gradient(to bottom, transparent, var(--bg))',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />

    {/* ══ Main container ══ */}
    <div className='container' style={{ width: '100%', position: 'relative', zIndex: 3 }}>
      <div
        className='hero-grid'
        style={{
          display: 'grid',
          /* Portrait col gets 1.1fr, panel is fixed 310px pushed to right edge */
          gridTemplateColumns: 'minmax(340px, 1fr) minmax(360px, 1.1fr) 310px',
          gap: '0 20px',
          alignItems: 'center',
          /* Shift the whole grid slightly right so portrait centers between text and panel */
          paddingRight: '5px',
        }}
      >

        {/* ── LEFT: Introduction ── */}
        <div style={{ position: 'relative', zIndex: 4 }}>
          <div style={{
            color: 'var(--ac)', fontSize: '11px', fontWeight: '700',
            letterSpacing: '0.08em', marginBottom: '10px',
          }}>
            FULL-STACK DEVELOPER
          </div>

          <h1 style={{
            fontSize: 'clamp(28px, 3.2vw, 42px)',
            lineHeight: '1.12',
            fontWeight: '700',
            margin: '10px 0 16px',
            color: 'var(--tx)',
          }}>
            Hi, I'm{' '}
            <span style={{ color: 'var(--ac)', whiteSpace: 'nowrap' }}>Abraham Berhanu</span>
            <br />I Build Complete
            <br />Web Applications
          </h1>

          <p style={{
            color: 'var(--mu)', fontSize: '14px',
            maxWidth: '42ch', marginBottom: '24px', lineHeight: '1.6',
          }}>
            From responsive React frontends to Node.js backends, database architecture, and API integrations.
            I turn business ideas into practical, reliable software solutions for companies and NGOs.
          </p>

          <div className="hero-cta-buttons" style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <a href='#projects' style={{
              background: 'var(--ac)', color: 'var(--onac)', borderRadius: '999px',
              padding: '10px 22px', fontSize: '13px', fontWeight: '600',
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px',
            }}>
              View My Projects <span style={{ fontSize: '14px' }}>→</span>
            </a>
            <a href='/ABRAHAM-BERHANU-CV.pdf' download className='btn-outlined' style={{
              background: 'transparent', color: 'var(--tx)',
              border: '1px solid var(--line)', borderRadius: '999px',
              padding: '10px 22px', fontSize: '13px', fontWeight: '600',
              textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '6px',
              transition: 'border-color 0.2s',
            }}>
              <FaDownload size={11} /> Download Resume
            </a>
          </div>

          <div className="hero-social-links" style={{ display: 'flex', gap: '16px', fontSize: '12px', flexWrap: 'wrap' }}>
            {[
              { href: 'https://github.com/Abrithub',                            icon: <FaGithub size={13} />,   label: 'GitHub'   },
              { href: 'https://www.linkedin.com/in/abraham-berhanu-7b4a883158', icon: <FaLinkedin size={13} />, label: 'LinkedIn' },
              { href: 'https://t.me/ForBetterment',                             icon: <FaTelegram size={13} />, label: 'Telegram' },
              { href: 'https://wa.me/251965485715',                             icon: <FaWhatsapp size={13} />, label: 'WhatsApp' },
              { href: 'mailto:abbetterment@gmail.com',                          icon: <FaEnvelope size={13} />, label: 'Email'    },
            ].map(s => (
              <a key={s.label} href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className='social-link'
                style={{ color: 'var(--mu)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px', transition: 'color 0.2s' }}
              >
                {s.icon} {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* ── CENTER: Portrait column ── */}
        <div
          className='hero-photo-col'
          style={{
            position: 'relative',
            alignSelf: 'stretch',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            overflow: 'visible',
          }}
        >

          {/* Background code snippets — behind portrait, left side */}
          <div
            aria-hidden='true'
            style={{
              position: 'absolute',
              left: '-30px',
              top: '15%',
              width: '220px',
              zIndex: 1,
              pointerEvents: 'none',
              opacity: 0.28,
              fontFamily: "'Courier New', Courier, monospace",
              fontSize: '11px',
              lineHeight: '1.65',
              color: '#19d58a',
              whiteSpace: 'pre',
              textShadow: '0 0 8px rgba(25,213,138,0.5)',
              userSelect: 'none',
            }}
          >
            {CODE_LINES.join('\n')}
          </div>

          {/* Emerald glow */}
          <div aria-hidden='true' style={{
            position: 'absolute',
            bottom: 0, left: '50%',
            transform: 'translateX(-50%)',
            width: '140%', height: '85%',
            background: 'radial-gradient(ellipse at 50% 65%, rgba(25,213,138,0.24) 0%, rgba(25,213,138,0.10) 42%, transparent 70%)',
            filter: 'blur(55px)',
            pointerEvents: 'none',
            zIndex: 1,
          }} />

          {/* Portrait — bottom-anchored, shifted right of center so it sits close to panel */}
          <img
            className='hero-portrait-img'
            src='/images/hero-portrait-final.png'
            alt='Abraham Berhanu — Full Stack Developer'
            style={{
              position: 'absolute',
              bottom: 0,
              /* Shift right of center toward the panel */
              left: '55%',
              transform: 'translateX(-50%)',
              /*
                Reduced from 85vh to 76vh so the top of the portrait
                clears the navbar+padding area and hair is not clipped.
                At 768px: 76vh ≈ 584px. Section paddingTop=60px,
                so portrait top starts at ~584-hairheight above bottom,
                well below the navbar.
              */
              height: 'clamp(480px, 76vh, 760px)',
              width: 'auto',
              maxWidth: 'none',
              objectFit: 'contain',
              zIndex: 3,
              pointerEvents: 'none',
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 50%, rgba(0,0,0,0.9) 68%, rgba(0,0,0,0.5) 83%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, black 0%, black 50%, rgba(0,0,0,0.9) 68%, rgba(0,0,0,0.5) 83%, transparent 100%)',
              filter: 'drop-shadow(0 0 28px rgba(25,213,138,0.20))',
            }}
          />

          {/* "Code / Build / Impact" script text — right of portrait, between portrait and panel */}
          <div
            aria-hidden='true'
            style={{
              position: 'absolute',
              right: '-40px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 5,
              pointerEvents: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '2px',
              textAlign: 'center',
            }}
          >
            {['Code', 'Build', 'Impact'].map((word, i) => (
              <span
                key={word}
                style={{
                  fontFamily: "'Dancing Script', 'Brush Script MT', 'Segoe Script', cursive",
                  fontSize: i === 2 ? '28px' : '26px',
                  fontWeight: 700,
                  color: 'var(--ac)',
                  lineHeight: 1.3,
                  textShadow: '0 0 14px rgba(25,213,138,0.55)',
                  transform: i === 1
                    ? 'rotate(-6deg) translateX(-4px)'
                    : i === 2
                    ? 'rotate(-8deg) translateX(-6px)'
                    : 'rotate(-5deg)',
                  display: 'block',
                }}
              >
                {word}
              </span>
            ))}
          </div>

        </div>

        {/* ── RIGHT: What I Do panel + location below it ── */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '10px',
            /* Only 5px from container right edge */
            marginRight: '0',
            paddingRight: '0',
          }}
        >
          <div
            className='hero-panel'
            style={{
              background: 'rgba(8, 24, 18, 0.90)',
              border: '1px solid var(--line)',
              borderRadius: '14px',
              padding: '16px 18px',
              width: '310px',
              position: 'relative',
              zIndex: 4,
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
            }}
          >
          <h3 style={{ color: 'var(--tx)', fontSize: '13px', fontWeight: '700', marginBottom: '12px' }}>
            What I Do
          </h3>

          {[
            {
              label: 'Web Application Development',
              desc: 'Modern, scalable, and responsive web apps using React, Next.js, and Node.js.',
              icon: (
                <svg width='17' height='17' fill='none' stroke='var(--ac)' strokeWidth='2' viewBox='0 0 24 24'>
                  <polyline points='16 18 22 12 16 6' /><polyline points='8 6 2 12 8 18' />
                </svg>
              ),
            },
            {
              label: 'Mobile App Development',
              desc: 'Cross-platform mobile apps with React Native.',
              icon: (
                <svg width='17' height='17' fill='none' stroke='var(--ac)' strokeWidth='2' viewBox='0 0 24 24'>
                  <rect x='5' y='2' width='14' height='20' rx='2' />
                  <line x1='12' y1='18' x2='12.01' y2='18' />
                </svg>
              ),
            },
            {
              label: 'NGO & Business Platforms',
              desc: 'Digital solutions for social impact and business growth.',
              icon: (
                <svg width='17' height='17' fill='none' stroke='var(--ac)' strokeWidth='2' viewBox='0 0 24 24'>
                  <path d='M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2' />
                  <circle cx='9' cy='7' r='4' />
                  <path d='M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75' />
                </svg>
              ),
            },
            {
              label: 'AI Integration',
              desc: 'Smart features and automation with AI/ML and modern APIs.',
              icon: (
                <svg width='17' height='17' fill='none' stroke='var(--ac)' strokeWidth='2' viewBox='0 0 24 24'>
                  <path d='M12 2L2 7l10 5 10-5-10-5z' />
                  <path d='M2 17l10 5 10-5M2 12l10 5 10-5' />
                </svg>
              ),
            },
          ].map((item, i) => (
            <div key={item.label} style={{
              borderTop: i === 0 ? 'none' : '1px solid var(--line)',
              paddingTop: i === 0 ? '0' : '10px',
              paddingBottom: '10px',
              display: 'flex', gap: '11px', alignItems: 'flex-start',
            }}>
              {/* Filled green square icon containers — matching reference */}
              <div style={{
                width: '34px', height: '34px',
                borderRadius: '9px',
                background: 'rgba(25,213,138,0.18)',
                border: '1px solid rgba(25,213,138,0.35)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                {item.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--tx)', marginBottom: '2px', lineHeight: 1.3 }}>
                  {item.label}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--mu)', lineHeight: '1.4' }}>
                  {item.desc}
                </div>
              </div>
            </div>
          ))}
          </div>{/* end hero-panel */}

          {/* Location label — bottom-right corner below the panel */}
          <div style={{
            fontSize: '11px',
            textAlign: 'right',
            zIndex: 4,
            paddingRight: '2px',
          }}>
            <div style={{ color: 'var(--mu)', marginBottom: '2px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '4px' }}>
              <FaMapMarkerAlt size={11} style={{ color: 'var(--ac)', flexShrink: 0 }} />
              Based in
            </div>
            <div style={{ color: 'var(--tx)', fontWeight: '700' }}>Addis Ababa, Ethiopia</div>
          </div>

        </div>{/* end right wrapper */}

      </div>
    </div>

    <style>{`
      .btn-outlined:hover { border-color: var(--ac) !important; }
      .social-link:hover  { color: var(--ac) !important; }

      /* ── Responsive ── */
      @media (max-width: 1100px) {
        #home {
          height: auto !important;
          min-height: auto !important;
          padding-top: 80px !important;
          padding-bottom: 60px !important;
        }
        .hero-grid {
          grid-template-columns: 1fr !important;
          gap: 32px 0 !important;
        }
        .hero-photo-col {
          order: -1;
          height: 300px !important;
        }
        .hero-portrait-img {
          position: relative !important;
          bottom: auto !important;
          left: auto !important;
          transform: none !important;
          height: 300px !important;
          display: block;
          margin: 0 auto;
        }
        .hero-panel {
          width: 100% !important;
          max-width: 540px;
        }
      }
      
      /* Mobile-only fixes (below 640px) */
      @media (max-width: 640px) {
        /* Hide code overlay and script text */
        .hero-photo-col > div[aria-hidden="true"] {
          display: none !important;
        }
        
        /* Full-width stacked buttons */
        .hero-cta-buttons {
          flex-direction: column !important;
          width: 100%;
        }
        .hero-cta-buttons > a {
          width: 100%;
          justify-content: center;
          padding: 14px 22px !important;
          font-size: 14px !important;
        }
        
        /* Social links: icons only, centered row */
        .hero-social-links {
          justify-content: center;
          gap: 24px !important;
        }
        .social-link {
          font-size: 0 !important;
          gap: 0 !important;
        }
        .social-link svg {
          font-size: 20px !important;
          width: 20px !important;
          height: 20px !important;
        }
      }
      
      @media (max-width: 540px) {
        .hero-portrait-img { height: 240px !important; }
        .hero-photo-col    { height: 240px !important; }
        #home h1           { font-size: 26px !important; }
      }
    `}</style>
  </section>
);

export default Hero;
