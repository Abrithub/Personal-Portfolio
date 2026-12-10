import React, { useEffect, useRef } from 'react';
import {
  LuMonitorSmartphone,
  LuSmartphone,
  LuPenTool,
  LuChartNoAxesCombined,
  LuBrainCircuit,
  LuWorkflow,
  LuSearch,
  LuCode,
  LuRocket,
} from 'react-icons/lu';

/* ─── helpers ─────────────────────────────────────────────── */

/** Scroll to a section by id */
const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
};

/** Link that scrolls to the Projects section.
 *  Displays as a styled link. href="#projects" gives keyboard / right-click support. */
const ProjectLink = ({ label, inDev }) => (
  <a
    href="#projects"
    onClick={(e) => { e.preventDefault(); scrollTo('projects'); }}
    style={{
      color: 'var(--tx)',
      fontWeight: 600,
      textDecoration: 'none',
      borderBottom: '1px solid var(--ac)',
      transition: 'color 0.2s',
    }}
    onMouseEnter={e => e.currentTarget.style.color = 'var(--ac)'}
    onMouseLeave={e => e.currentTarget.style.color = 'var(--tx)'}
  >
    {label}
  </a>
);

/* ─── data ─────────────────────────────────────────────────── */

const SERVICES = [
  {
    num: '01',
    Icon: LuMonitorSmartphone,
    title: 'Web Application Development',
    desc: 'Responsive websites and full web apps, from landing pages to ordering systems with user accounts and admin areas.',
    tags: ['React', 'Node.js', 'MongoDB'],
    projects: [
      { label: 'Black & Brown Coffee', id: 'black-and-brown-coffee' },
      { label: 'Visit Jimma',          id: 'visit-jimma' },
      { label: 'Tesfa',                id: 'tesfa-website' },
    ],
  },
  {
    num: '02',
    Icon: LuSmartphone,
    title: 'Mobile App Development',
    desc: 'Mobile apps built for real-world use — reporting incidents, donating and ordering.',
    tags: ['React Native'],
    projects: [
      { label: 'SafeSpeak',   id: 'safespeak' },
      { label: 'Tesfa Cares', id: 'tesfa-cares', note: 'in development' },
    ],
  },
  {
    num: '03',
    Icon: LuPenTool,
    title: 'UI/UX & Product Design',
    desc: 'User flows, wireframes, clickable prototypes and polished interfaces, so you see the product before it is built.',
    tags: ['Figma', 'Wireframes', 'Prototypes'],
    projects: [
      { label: 'SafeSpeak',       id: 'safespeak' },
      { label: 'Green House Café', id: 'green-house-cafe' },
    ],
  },
  {
    num: '04',
    Icon: LuChartNoAxesCombined,
    title: 'Business Dashboards & Integrations',
    desc: 'Admin dashboards for orders, products and reports, connected to the services your business already uses.',
    tags: ['Admin panels', 'Integrations'],
    projects: [
      { label: 'Black & Brown Coffee', id: 'black-and-brown-coffee' },
      { label: 'SafeSpeak',            id: 'safespeak' },
    ],
  },
  {
    num: '05',
    Icon: LuBrainCircuit,
    title: 'AI & Multilingual Features',
    desc: 'AI support chat and multilingual interfaces integrated into practical applications.',
    tags: ['AI chat', 'NLP', '3 languages'],
    projects: [
      { label: 'SafeSpeak', id: 'safespeak' },
    ],
  },
  {
    num: '06',
    Icon: LuWorkflow,
    title: 'Product Strategy & Technical Planning',
    desc: 'Proposals, scope and platform plans for organizations that know the problem but not yet the product.',
    tags: ['Proposals', 'Scoping', 'Roadmaps'],
    projects: [
      { label: 'Tesfa Cares', id: 'tesfa-cares', note: 'proposal' },
      { label: 'NESTIQ',      id: null,          note: 'concept' },
    ],
  },
];

const STEPS = [
  { num: '01', Icon: LuSearch,  title: 'Discover', desc: 'We talk through your goals, users and budget.' },
  { num: '02', Icon: LuPenTool, title: 'Design',   desc: 'Wireframes and a clickable prototype to approve.' },
  { num: '03', Icon: LuCode,    title: 'Build',    desc: 'Clean, tested code with regular progress updates.' },
  { num: '04', Icon: LuRocket,  title: 'Launch',   desc: 'Deployment, handover and support after go-live.' },
];

/* ─── reveal hook ───────────────────────────────────────────── */

function useReveal(reducedMotion) {
  const ref = useRef(null);
  useEffect(() => {
    if (reducedMotion || !ref.current) return;
    const el = ref.current;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('srv-in');
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);
  return ref;
}

/* ─── sub-components ────────────────────────────────────────── */

const IconBox = ({ Icon }) => (
  <div className="srv-icon-box" style={{
    width: 44, height: 44,
    borderRadius: 12,
    display: 'grid', placeItems: 'center',
    background: 'color-mix(in srgb, var(--ac) 14%, transparent)',
    color: 'var(--ac)',
    flexShrink: 0,
    marginBottom: 12,
  }}>
    <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
  </div>
);

const ServiceCard = ({ service, index, reducedMotion }) => {
  const ref = useReveal(reducedMotion);
  const [isOpen, setIsOpen] = React.useState(index === 0);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Mobile accordion mode
  if (isMobile) {
    return (
      <div 
        ref={ref} 
        className="srv-accordion-item srv-rv" 
        style={{ '--delay': `${index * 50}ms` }}
      >
        <button
          className="srv-accordion-header"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls={`service-${index}`}
        >
          <div className="srv-icon-box" style={{
            width: 36, height: 36,
            borderRadius: 10,
            display: 'flex', 
            alignItems: 'center',
            justifyContent: 'center',
            background: 'color-mix(in srgb, var(--ac) 14%, transparent)',
            color: 'var(--ac)',
            flexShrink: 0,
            marginBottom: 0,
          }}>
            <service.Icon size={18} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <h3 style={{ fontSize: 15, margin: 0, flex: 1, textAlign: 'left', fontWeight: 700 }}>
            {service.title}
          </h3>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s',
              color: 'var(--ac)',
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
        <div
          id={`service-${index}`}
          className="srv-accordion-body"
          style={{
            maxHeight: isOpen ? '800px' : '0',
            opacity: isOpen ? 1 : 0,
          }}
        >
          <p style={{ color: 'var(--mu)', lineHeight: 1.5, margin: '0 0 12px', fontSize: 14 }}>
            {service.desc}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
            {service.tags.map(tag => (
              <span key={tag} style={{
                fontSize: 11.5,
                padding: '3px 9px',
                borderRadius: 999,
                border: '1px solid var(--line)',
                color: 'var(--mu)',
              }}>
                {tag}
              </span>
            ))}
          </div>
          <div style={{
            fontSize: 12.5,
            lineHeight: 1.55,
            color: 'var(--mu)',
            borderTop: '1px dashed var(--line)',
            paddingTop: 10,
          }}>
            <span style={{
              display: 'block',
              fontSize: 11,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: 3,
            }}>
              Project examples:
            </span>
            {service.projects.map((p, i) => (
              <React.Fragment key={p.label}>
                {i > 0 && ', '}
                {p.id ? (
                  <ProjectLink label={p.label} />
                ) : (
                  <span style={{ color: 'var(--tx)', fontWeight: 600 }}>{p.label}</span>
                )}
                {p.note && (
                  <span style={{ color: 'var(--mu)', fontWeight: 400 }}> ({p.note})</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    );
  }
  
  // Desktop card mode (unchanged)
  return (
    <article
      ref={ref}
      className="srv-card srv-rv"
      style={{ '--delay': `${(index % 3) * 80}ms` }}
      tabIndex={0}
    >
      <span className="srv-num" aria-hidden="true">{service.num}</span>

      <IconBox Icon={service.Icon} />

      <h3 style={{ fontSize: 17, lineHeight: 1.25, margin: '0 0 6px', color: 'var(--tx)' }}>
        {service.title}
      </h3>

      <p style={{ color: 'var(--mu)', lineHeight: 1.5, margin: '0 0 10px', fontSize: 14 }}>
        {service.desc}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 12 }}>
        {service.tags.map(tag => (
          <span key={tag} style={{
            fontSize: 11.5,
            padding: '3px 9px',
            borderRadius: 999,
            border: '1px solid var(--line)',
            color: 'var(--mu)',
          }}>
            {tag}
          </span>
        ))}
      </div>

      <div style={{
        fontSize: 12.5,
        lineHeight: 1.55,
        color: 'var(--mu)',
        borderTop: '1px dashed var(--line)',
        paddingTop: 10,
      }}>
        <span style={{
          display: 'block',
          fontSize: 11,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          marginBottom: 3,
        }}>
          Project examples:
        </span>
        {service.projects.map((p, i) => (
          <React.Fragment key={p.label}>
            {i > 0 && ', '}
            {p.id ? (
              <ProjectLink label={p.label} />
            ) : (
              <span style={{ color: 'var(--tx)', fontWeight: 600 }}>{p.label}</span>
            )}
            {p.note && (
              <span style={{ color: 'var(--mu)', fontWeight: 400 }}> ({p.note})</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </article>
  );
};

/* ─── main component ────────────────────────────────────────── */

const Services = () => {
  /* detect reduced-motion preference once */
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const headRef  = useReveal(reducedMotion);
  const howRef   = useReveal(reducedMotion);
  const ctaRef   = useReveal(reducedMotion);

  return (
    <section
      id="skills"
      style={{
        borderTop: '1px solid var(--line)',
        background: 'var(--bg)',
      }}
    >
      {/* ── scoped styles ── */}
      <style>{`
        /* reveal animation */
        .srv-rv {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity .6s var(--delay, 0ms), transform .6s var(--delay, 0ms);
        }
        .srv-rv.srv-in {
          opacity: 1;
          transform: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .srv-rv { opacity: 1; transform: none; transition: none; }
          .srv-card, .srv-btn { transition: none !important; }
        }

        /* card */
        .srv-card {
          position: relative;
          overflow: hidden;
          background: linear-gradient(180deg, var(--card2, #10291f), var(--card));
          border: 1px solid var(--line);
          border-radius: 20px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          transition: transform .35s, border-color .35s, box-shadow .35s;
          outline-offset: 3px;
        }
        .srv-card:focus-visible {
          outline: 2px solid var(--ac);
          border-radius: 22px;
        }
        .srv-card::before {
          content: "";
          position: absolute;
          right: -60px; top: -60px;
          width: 180px; height: 180px;
          border-radius: 50%;
          background: radial-gradient(var(--ac), transparent 70%);
          opacity: .12;
          transition: opacity .35s;
        }
        .srv-card:hover,
        .srv-card:focus-within {
          transform: translateY(-5px);
          border-color: var(--ac);
          box-shadow: 0 18px 40px rgba(0,0,0,.3);
        }
        .srv-card:hover::before,
        .srv-card:focus-within::before {
          opacity: .26;
        }

        /* card number */
        .srv-num {
          position: absolute;
          right: 18px; top: 16px;
          font-size: 12px;
          color: var(--mu);
          font-weight: 600;
        }

        /* eyebrow */
        .srv-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: var(--ac);
          letter-spacing: .08em;
          text-transform: uppercase;
        }
        .srv-eyebrow::before {
          content: "";
          width: 28px; height: 2px;
          background: var(--ac);
          border-radius: 2px;
        }

        /* process line – desktop */
        .srv-process {
          list-style: none;
          margin: 0; padding: 0;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          position: relative;
        }
        .srv-process::before {
          content: "";
          position: absolute;
          left: 12.5%; right: 12.5%;
          top: 24px;
          height: 2px;
          background: linear-gradient(90deg, var(--line), var(--ac), var(--line));
        }

        /* step dot */
        .srv-dot {
          width: 48px; height: 48px;
          border-radius: 50%;
          margin: 0 auto 12px;
          display: grid;
          place-items: center;
          background: var(--card);
          border: 2px solid var(--ac);
          color: var(--ac);
          position: relative;
          z-index: 1;
        }

        /* CTA button */
        .srv-btn {
          display: inline-block;
          background: #04150d;
          color: #e8f5ee;
          text-decoration: none;
          font-weight: 700;
          padding: 13px 24px;
          border-radius: 999px;
          transition: transform .25s;
          white-space: nowrap;
          border: none;
          cursor: pointer;
          font-family: inherit;
          font-size: 15px;
        }
        .srv-btn:hover { transform: scale(1.05); }
        .srv-btn:focus-visible {
          outline: 2px solid #04150d;
          outline-offset: 3px;
        }

        /* mobile process */
        @media (max-width: 620px) {
          .srv-process {
            grid-template-columns: 1fr;
            gap: 26px;
            padding-left: 4px;
          }
          .srv-process::before {
            left: 23px; right: auto;
            top: 24px; bottom: 24px;
            width: 2px; height: auto;
            background: linear-gradient(var(--line), var(--ac), var(--line));
          }
          .srv-step {
            display: grid;
            grid-template-columns: 48px 1fr;
            column-gap: 16px;
            text-align: left !important;
          }
          .srv-dot { grid-row: 1 / 4; margin: 0; }
          .srv-step p { margin: 0; max-width: none; }
        }
      `}</style>

      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '48px 24px 72px' }}>

        {/* ── Header ── */}
        <div
          ref={headRef}
          className="srv-rv"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
            flexWrap: 'wrap',
            marginBottom: 32,
          }}
        >
          <div>
            <span className="srv-eyebrow">Services</span>
            <h2 style={{
              fontSize: 'clamp(26px, 3.6vw, 40px)',
              lineHeight: 1.08,
              margin: '10px 0 10px',
              maxWidth: '18ch',
              color: 'var(--tx)',
            }}>
              What I can build{' '}
              <em style={{ fontStyle: 'normal', color: 'var(--ac)' }}>for you</em>
            </h2>
            <p style={{
              color: 'var(--mu)',
              fontSize: 15,
              lineHeight: 1.55,
              maxWidth: '58ch',
              margin: 0,
            }}>
              I turn business ideas and organizational needs into practical digital products,
              from planning and design to development and deployment.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[
              { bold: 'End-to-end development', sub: 'Design, build and launch' },
              { bold: '3 languages', sub: 'English, Amharic, Afaan Oromo in SafeSpeak' },
            ].map(f => (
              <div key={f.bold} style={{
                border: '1px solid var(--line)',
                background: 'var(--card)',
                borderRadius: 14,
                padding: '10px 16px',
              }}>
                <b style={{ display: 'block', fontSize: 14, color: 'var(--ac)' }}>{f.bold}</b>
                <span style={{ fontSize: 12, color: 'var(--mu)' }}>{f.sub}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Service cards ── */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
        }}
          className="srv-cards-grid"
        >
          {SERVICES.map((svc, i) => (
            <ServiceCard key={svc.num} service={svc} index={i} reducedMotion={reducedMotion} />
          ))}
        </div>

        {/* responsive grid override */}
        <style>{`
          @media (max-width: 960px) { 
            .srv-cards-grid { 
              grid-template-columns: repeat(2, 1fr); 
            } 
          }
          @media (max-width: 640px) { 
            .srv-cards-grid { 
              display: block !important;
            }
            /* Hide desktop cards on mobile */
            .srv-cards-grid > .srv-card {
              display: none !important;
            }
            /* Show accordion items on mobile */
            .srv-cards-grid > .srv-accordion-item {
              display: block !important;
            }
            /* Better mobile padding */
            #skills {
              padding-left: 16px !important;
              padding-right: 16px !important;
            }
            #skills > div {
              padding-left: 0 !important;
              padding-right: 0 !important;
            }
          }
          
          /* Mobile accordion styles */
          @media (max-width: 640px) {
            .srv-cards-grid {
              display: block !important;
            }
            .srv-card {
              display: none !important;
            }
            .srv-accordion-item {
              display: block !important;
              border-bottom: 1px solid var(--line);
              background: var(--bg);
            }
            .srv-accordion-item:first-child {
              border-top: 1px solid var(--line);
            }
            .srv-accordion-header {
              width: 100%;
              min-height: 68px;
              display: flex;
              align-items: center;
              gap: 12px;
              padding: 12px 16px;
              background: var(--bg);
              border: none;
              cursor: pointer;
              transition: background 0.2s;
              font-family: inherit;
              text-align: left;
            }
            .srv-accordion-header:hover {
              background: var(--card);
            }
            .srv-accordion-header .srv-icon-box {
              margin-bottom: 0 !important;
            }
            .srv-accordion-body {
              overflow: hidden;
              transition: max-height 0.4s ease-out, opacity 0.4s ease-out;
              padding: 0 16px;
            }
            .srv-accordion-body > *:first-child {
              padding-top: 0;
            }
            .srv-accordion-body > *:last-child {
              padding-bottom: 16px;
            }
          }
        `}</style>

        {/* ── How I work ── */}
        <div ref={howRef} className="srv-rv" style={{ marginTop: 56 }}>
          <h3 style={{ fontSize: 22, margin: '0 0 22px', color: 'var(--tx)' }}>How I work</h3>

          <ol className="srv-process">
            {STEPS.map((step) => (
              <li key={step.num} className="srv-step" style={{ position: 'relative', textAlign: 'center' }}>
                <div className="srv-dot">
                  <step.Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </div>
                <i style={{ fontStyle: 'normal', fontSize: 12, fontWeight: 700, color: 'var(--ac)' }}>
                  {step.num}
                </i>
                <h4 style={{ margin: '2px 0 6px', fontSize: 17, color: 'var(--tx)' }}>{step.title}</h4>
                <p style={{ margin: '0 auto', color: 'var(--mu)', fontSize: 14, lineHeight: 1.5, maxWidth: '22ch' }}>
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* ── CTA ── */}
        <div
          ref={ctaRef}
          className="srv-rv"
          style={{
            marginTop: 48,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
            flexWrap: 'wrap',
            padding: '28px 32px',
            borderRadius: 22,
            background: 'linear-gradient(120deg, var(--acd, #0b7a4f), var(--ac))',
            color: '#04150d',
          }}
        >
          <div>
            <h3 style={{ margin: '0 0 4px', fontSize: 24, color: '#04150d' }}>
              Have a project in mind?
            </h3>
            <p style={{ margin: 0, color: 'rgba(4,21,13,0.8)', fontSize: 15 }}>
              Tell me what you need and let's discuss how to build it.
            </p>
          </div>

          <button
            className="srv-btn"
            onClick={() => scrollTo('contact')}
            aria-label="Hire me — go to contact section"
          >
            Hire me →
          </button>
        </div>

      </div>
    </section>
  );
};

export default Services;
