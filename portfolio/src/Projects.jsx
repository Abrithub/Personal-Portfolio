import React, { useState, useRef, useCallback } from 'react';
import { projects } from './data/projects';
import ProjectDevices from './component/devices/ProjectDevices';
import CaseStudyTesfa from './component/CaseStudyTesfa';
import CaseStudySafespeak from './component/CaseStudySafespeakFull';
import CaseStudyVisitJimma from './component/CaseStudyVisitJimma';
import CaseStudyBlackBrown from './component/CaseStudyBlackBrown';
import CaseStudyGreenHouse from './component/CaseStudyGreenHouse';
import CaseStudyTesfaCares from './component/CaseStudyTesfaCares';
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa';

/* ─── filter helpers ─────────────────────────────────────────────────── */
const FILTERS = ['All', 'Web', 'Mobile', 'Deployed', 'In development'];

function matchesFilter(project, filter) {
  if (filter === 'All') return true;
  if (filter === 'Web') return project.type === 'web' || project.type === 'both';
  if (filter === 'Mobile') return project.type === 'mobile' || project.type === 'both';
  if (filter === 'Deployed') return project.status === 'deployed';
  if (filter === 'In development') return project.status === 'in-development';
  return true;
}

/* ─── status badge helper ─────────────────────────────────────────────── */
function StatusBadge({ status }) {
  if (status === 'deployed') {
    return (
      <span style={{
        display: 'inline-block',
        background: 'rgba(34,197,94,0.15)',
        color: '#22c55e',
        fontSize: '10px',
        fontWeight: 700,
        padding: '3px 10px',
        borderRadius: '999px',
        border: '1px solid rgba(34,197,94,0.3)',
      }}>
        Deployed
      </span>
    );
  }
  if (status === 'in-development') {
    return (
      <span style={{
        display: 'inline-block',
        background: 'rgba(234,179,8,0.15)',
        color: '#fbbf24',
        fontSize: '10px',
        fontWeight: 700,
        padding: '3px 10px',
        borderRadius: '999px',
        border: '1px solid rgba(234,179,8,0.3)',
      }}>
        In Development
      </span>
    );
  }
  return null;
}

/* ─── type badge helper ───────────────────────────────────────────────── */
function TypeBadge({ type }) {
  const label = type === 'both' ? 'Web + Mobile' : type === 'mobile' ? 'Mobile' : 'Web';
  return (
    <span style={{
      display: 'inline-block',
      background: 'rgba(255,255,255,0.05)',
      color: 'var(--mu)',
      fontSize: '10px',
      fontWeight: 600,
      padding: '3px 10px',
      borderRadius: '999px',
    }}>
      {label}
    </span>
  );
}

/* ─── case study map ──────────────────────────────────────────────────── */
// Maps project id → which case study component to open
const CASE_STUDIES = { 
  'tesfa-website': 'tesfa', 
  'safespeak': 'safespeak',
  'visit-jimma': 'visit-jimma',
  'black-and-brown-coffee': 'black-and-brown',
  'green-house-cafe': 'green-house',
  'tesfa-cares': 'tesfa-cares'
};

/* ─── main component ──────────────────────────────────────────────────── */
const Projects = () => {
  const [filter, setFilter]             = useState('All');
  const [selectedId, setSelectedId]     = useState('safespeak');
  const [activeWeb, setActiveWeb]       = useState(0);
  const [activeMobile, setActiveMobile] = useState(0);
  const [instant, setInstant]           = useState(false);
  const [openCaseStudy, setOpenCaseStudy] = useState(null); // null | 'tesfa'
  const instantTimer                    = useRef(null);

  const filteredProjects = projects.filter(p => matchesFilter(p, filter));

  const featured =
    projects.find(p => p.id === selectedId) ??
    filteredProjects[0] ??
    projects[0];

  const selectProject = useCallback((project) => {
    // Flash instant — no fade transition while screens swap
    setInstant(true);
    clearTimeout(instantTimer.current);
    instantTimer.current = setTimeout(() => setInstant(false), 50);

    setSelectedId(project.id);
    setActiveWeb(0);
    setActiveMobile(Math.min(1, (project.screens?.mobile?.length ?? 1) - 1));
  }, []);

  return (
    <section
      id="projects"
      style={{
        paddingTop: '60px',
        paddingBottom: '60px',
        background: 'var(--bg)',
        borderTop: '1px solid var(--line)',
      }}
    >
      {/* Case study overlays */}
      {openCaseStudy === 'tesfa' && (
        <CaseStudyTesfa onClose={() => setOpenCaseStudy(null)} />
      )}
      {openCaseStudy === 'safespeak' && (
        <CaseStudySafespeak onClose={() => setOpenCaseStudy(null)} />
      )}
      {openCaseStudy === 'visit-jimma' && (
        <CaseStudyVisitJimma onClose={() => setOpenCaseStudy(null)} />
      )}
      {openCaseStudy === 'black-and-brown' && (
        <CaseStudyBlackBrown onClose={() => setOpenCaseStudy(null)} />
      )}
      {openCaseStudy === 'green-house' && (
        <CaseStudyGreenHouse onClose={() => setOpenCaseStudy(null)} />
      )}
      {openCaseStudy === 'tesfa-cares' && (
        <CaseStudyTesfaCares onClose={() => setOpenCaseStudy(null)} />
      )}
      <div className="container">

        {/* ── Header ── */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '28px',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <div>
            <h2 style={{ fontSize: '28px', fontWeight: 700, color: 'var(--tx)', marginBottom: '6px' }}>
              Projects
            </h2>
            <p style={{ color: 'var(--mu)', fontSize: '13px' }}>
              Web projects on a laptop, mobile-first apps on phones, SafeSpeak on a full desk setup.
            </p>
          </div>

          {/* Filter pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '999px',
                  fontSize: '12px',
                  fontWeight: 600,
                  border: 'none',
                  background: filter === f ? 'var(--ac)' : 'rgba(255,255,255,0.05)',
                  color: filter === f ? 'var(--onac)' : 'var(--mu)',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (filter !== f) e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
                onMouseLeave={e => { if (filter !== f) e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* ── Main two-column layout ── */}
        <div
          className="projects-main-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 290px',
            gap: '20px',
            alignItems: 'start',
          }}
        >

          {/* ── Featured card ── */}
          <div
            className="featured-card"
            style={{
              border: '1px solid var(--ac)',
              borderRadius: '16px',
              background: 'var(--card)',
              overflow: 'hidden',
            }}
          >
            {/* Info row */}
            <div
              className="featured-inner"
              style={{
                display: 'grid',
                gridTemplateColumns: '340px 1fr',
                alignItems: 'center',
                minHeight: '320px',
              }}
            >
              {/* Left: project info */}
              <div style={{
                padding: '28px',
                borderRight: '1px solid var(--line)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
                  <StatusBadge status={featured.status} />
                  <TypeBadge type={featured.type} />
                </div>

                <h3 style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  color: 'var(--tx)',
                  marginBottom: '10px',
                  lineHeight: 1.2,
                  transition: 'all 0.3s',
                }}>
                  {featured.title}
                </h3>

                <p style={{
                  fontSize: '13px',
                  color: 'var(--mu)',
                  lineHeight: 1.6,
                  marginBottom: '16px',
                  transition: 'all 0.3s',
                }}>
                  {featured.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                  {featured.stack.map(tag => (
                    <span key={tag} style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      padding: '3px 10px',
                      borderRadius: '6px',
                      background: 'rgba(255,255,255,0.05)',
                      color: 'var(--mu)',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => {
                      const cs = CASE_STUDIES[featured.id];
                      if (cs) setOpenCaseStudy(cs);
                    }}
                    style={{
                      background: CASE_STUDIES[featured.id] ? 'var(--ac)' : 'rgba(255,255,255,0.06)',
                      color: CASE_STUDIES[featured.id] ? 'var(--onac)' : 'var(--mu)',
                      border: 'none',
                      padding: '9px 18px',
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: CASE_STUDIES[featured.id] ? 'pointer' : 'default',
                      transition: 'opacity 0.2s',
                    }}
                  >
                    {CASE_STUDIES[featured.id] ? 'View case study →' : 'Case study coming soon'}
                  </button>
                  {featured.links?.demo && (
                    <a
                      href={featured.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        background: 'transparent',
                        color: 'var(--tx)',
                        border: '1px solid var(--line)',
                        padding: '9px 18px',
                        borderRadius: '999px',
                        fontSize: '12px',
                        fontWeight: 600,
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        transition: 'border-color 0.2s',
                      }}
                    >
                      Live demo <FaExternalLinkAlt size={10} />
                    </a>
                  )}
                </div>
              </div>

              {/* Right: device mockup */}
              <div style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '320px',
                background: 'radial-gradient(circle at 50% 40%, rgba(25,213,138,0.04), transparent 70%)',
              }}>
                <ProjectDevices
                  project={featured}
                  activeWeb={activeWeb}
                  activeMobile={activeMobile}
                  onWebChange={setActiveWeb}
                  onMobileChange={setActiveMobile}
                  size="full"
                  instant={instant}
                />
              </div>
            </div>
          </div>

          {/* ── Project list sidebar ── */}
          <div style={{
            border: '1px solid var(--line)',
            borderRadius: '16px',
            padding: '18px',
            background: 'var(--card)',
          }}>
            <h3 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--tx)', marginBottom: '14px' }}>
              All Projects
            </h3>

            {(filteredProjects.length === 0 ? projects : filteredProjects).map((project, index) => {
              const isSelected = project.id === featured.id;
              return (
                <div
                  key={project.id}
                  onClick={() => selectProject(project)}
                  style={{
                    paddingTop: index === 0 ? '0' : '12px',
                    paddingBottom: '12px',
                    borderTop: index === 0 ? 'none' : '1px solid var(--line)',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: isSelected ? 'var(--ac)' : 'var(--mu)',
                      flexShrink: 0,
                      transition: 'background 0.2s',
                    }} />
                    <h4 style={{
                      fontSize: '13px',
                      fontWeight: 700,
                      color: isSelected ? 'var(--ac)' : 'var(--tx)',
                      transition: 'color 0.2s',
                    }}>
                      {project.title}
                    </h4>
                  </div>
                  <p style={{
                    fontSize: '11px',
                    color: 'var(--mu)',
                    marginLeft: '14px',
                    lineHeight: 1.4,
                  }}>
                    {project.stack.slice(0, 2).join(' · ')}
                  </p>
                  <div style={{ marginLeft: '14px', marginTop: '5px' }}>
                    <StatusBadge status={project.status} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Thumbnail carousel ── */}
        <div style={{ marginTop: '28px' }}>
          <h3 style={{
            fontSize: '15px',
            fontWeight: 700,
            color: 'var(--tx)',
            marginBottom: '14px',
          }}>
            All projects
          </h3>

          <div
            style={{
              display: 'flex',
              gap: '14px',
              overflowX: 'auto',
              paddingBottom: '8px',
              scrollbarWidth: 'thin',
              scrollbarColor: 'var(--ac) var(--bg2)',
            }}
            className="projects-scroll"
          >
            {filteredProjects.map(project => {
              const isSelected = project.id === featured.id;
              const screens = project.screens?.mobile?.length
                ? project.screens.mobile
                : project.screens?.web ?? [];
              const firstScreen = screens[0];

              return (
                <div
                  key={project.id}
                  onClick={() => selectProject(project)}
                  style={{
                    minWidth: '200px',
                    maxWidth: '200px',
                    border: `1px solid ${isSelected ? 'var(--ac)' : 'var(--line)'}`,
                    borderRadius: '12px',
                    background: 'var(--card)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    flexShrink: 0,
                    transition: 'border-color 0.2s, transform 0.2s',
                    transform: isSelected ? 'translateY(-2px)' : 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--ac)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = isSelected ? 'var(--ac)' : 'var(--line)';
                    e.currentTarget.style.transform = isSelected ? 'translateY(-2px)' : 'none';
                  }}
                >
                  {/* Thumbnail preview */}
                  <div style={{
                    height: '120px',
                    background: '#060f0b',
                    overflow: 'hidden',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    {firstScreen ? (
                      <img
                        src={firstScreen.src}
                        alt={project.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                      />
                    ) : (
                      <span style={{ fontSize: '36px', opacity: 0.2 }}>
                        {project.type === 'mobile' ? '📱' : '💻'}
                      </span>
                    )}

                    {/* status badge overlay */}
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                    }}>
                      <StatusBadge status={project.status} />
                    </div>
                  </div>

                  {/* Card info */}
                  <div style={{ padding: '12px' }}>
                    <h4 style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: isSelected ? 'var(--ac)' : 'var(--tx)',
                      marginBottom: '4px',
                      transition: 'color 0.2s',
                    }}>
                      {project.title}
                    </h4>
                    <p style={{
                      fontSize: '11px',
                      color: 'var(--mu)',
                      lineHeight: 1.4,
                      marginBottom: '8px',
                    }}>
                      {project.stack.slice(0, 2).join(' · ')}
                    </p>
                    {project.links?.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => e.stopPropagation()}
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          color: 'var(--ac)',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        View <FaArrowRight size={9} />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Responsive overrides ── */}
      <style>{`
        .projects-main-grid {
          grid-template-columns: 1fr 290px;
        }
        .featured-inner {
          grid-template-columns: 340px 1fr;
        }
        @media (max-width: 1100px) {
          .projects-main-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 860px) {
          .featured-inner {
            grid-template-columns: 1fr !important;
          }
          .featured-inner > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid var(--line) !important;
          }
        }
        .projects-scroll::-webkit-scrollbar {
          height: 5px;
        }
        .projects-scroll::-webkit-scrollbar-track {
          background: var(--bg2);
          border-radius: 10px;
        }
        .projects-scroll::-webkit-scrollbar-thumb {
          background: var(--ac);
          border-radius: 10px;
        }
      `}</style>
    </section>
  );
};

export default Projects;
