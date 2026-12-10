import React, { useState, useRef } from 'react';
import { PROJECTS } from './src/data';
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Project = () => {
  const [filter, setFilter] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const filters = ['All', 'Web', 'Mobile', 'AI', 'Deployed', 'In development'];

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => {
        if (filter === 'Web') return p.tags.includes('React') || p.tags.includes('Next.js');
        if (filter === 'Mobile') return p.tags.includes('React Native') || p.tags.includes('Android');
        if (filter === 'AI') return p.tags.includes('AI') || p.tags.includes('AI/ML') || p.tags.includes('NLP');
        if (filter === 'Deployed') return p.link && p.link !== '#';
        if (filter === 'In development') return p.status;
        return true;
      });

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const featured = PROJECTS[selectedIndex];
  
  // Debug logging
  if (selectedIndex === 0) {
    console.log('SafeSpeak project data:', {
      title: featured.title,
      caseStudyUrl: featured.caseStudyUrl,
      hasCaseStudy: !!featured.caseStudyUrl
    });
  }

  return (
    <section id='projects' style={{paddingTop: '50px', paddingBottom: '50px', background: 'var(--bg)', borderTop: '1px solid var(--line)'}}>
      <div className='container'>
        
        {/* Header */}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px'}}>
          <div>
            <h2 style={{fontSize: '28px', fontWeight: '700', color: 'var(--tx)', marginBottom: '6px'}}>
              Projects
            </h2>
            <p style={{color: 'var(--mu)', fontSize: '13px'}}>
              Web projects on desktop, mobile projects on a phone. Pick one to see it in detail.
            </p>
          </div>

          {/* Filter Pills */}
          <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '6px 14px',
                  borderRadius: '999px',
                  fontSize: '12px',
                  fontWeight: '600',
                  border: 'none',
                  background: filter === f ? 'var(--ac)' : 'rgba(255,255,255,0.05)',
                  color: filter === f ? 'var(--onac)' : 'var(--mu)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                className='filter-btn'
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Main Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 300px',
          gap: '20px'
        }}
        className='projects-main-grid'>
          
          {/* LEFT: Featured SafeSpeak */}
          <div style={{
            border: '1px solid var(--ac)',
            borderRadius: '14px',
            padding: '0',
            background: 'var(--card)',
            position: 'relative',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '400px 1fr',
            alignItems: 'center',
            minHeight: '340px'
          }}
          className='featured-main-card'>
            {/* LEFT CONTENT: Project Info */}
            <div style={{padding: '28px', borderRight: '1px solid var(--line)'}}>
              <div style={{background: 'lime', color: 'black', padding: '20px', marginBottom: '10px', fontWeight: 'bold', fontSize: '18px', border: '5px solid red'}}>
                ⚡ VERSION: {Date.now()} ⚡ FILE IS LOADING ⚡
              </div>              {/* Badges */}
              <div style={{display: 'flex', gap: '8px', marginBottom: '14px'}}>
                {featured.link && featured.link !== '#' ? (
                  <div style={{
                    display: 'inline-block',
                    background: 'rgba(34,197,94,0.15)',
                    color: '#22c55e',
                    fontSize: '10px',
                    fontWeight: '700',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    border: '1px solid rgba(34,197,94,0.3)'
                  }}>
                    Deployed
                  </div>
                ) : featured.status ? (
                  <div style={{
                    display: 'inline-block',
                    background: 'rgba(234,179,8,0.15)',
                    color: '#fbbf24',
                    fontSize: '10px',
                    fontWeight: '700',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    border: '1px solid rgba(234,179,8,0.3)'
                  }}>
                    {featured.status}
                  </div>
                ) : null}
                <div style={{
                  display: 'inline-block',
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--mu)',
                  fontSize: '10px',
                  fontWeight: '600',
                  padding: '4px 10px',
                  borderRadius: '999px'
                }}>
                  {featured.tags.includes('React Native') || featured.tags.includes('Android') ? 'Mobile' : 'Web'}
                </div>
              </div>

              {/* Title */}
              <h3 style={{fontSize: '26px', fontWeight: '700', color: 'var(--tx)', marginBottom: '12px', lineHeight: '1.2'}}>
                {featured.title}
              </h3>

              {/* Description */}
              <p style={{fontSize: '13px', color: 'var(--mu)', lineHeight: '1.6', marginBottom: '18px'}}>
                {featured.description}
              </p>

              {/* Tags */}
              <div style={{display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px'}}>
                {featured.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'var(--mu)'
                  }}>
                    {tag}
                  </span>
                ))}
                {featured.id === '01' && (
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '600',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'var(--mu)'
                  }}>
                    NLP
                  </span>
                )}
              </div>

              {/* Buttons */}
              <div style={{display: 'flex', gap: '10px', flexDirection: 'column'}}>
                <div style={{fontSize: '10px', color: 'red'}}>
                  DEBUG: id={featured.id}, hasUrl={!!featured.caseStudyUrl}, url={featured.caseStudyUrl}
                </div>
                {(featured.caseStudyUrl || featured.id === '01') ? (
                  <a
                    href={featured.caseStudyUrl || '/safespeak-case-study.html'}
                    target='_blank'
                    rel='noopener noreferrer'
                    style={{
                      background: 'var(--ac)',
                      color: 'var(--onac)',
                      border: 'none',
                      padding: '9px 18px',
                      borderRadius: '999px',
                      fontSize: '12px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.2s'
                    }}
                    className='btn-primary'
                  >
                    View case study
                  </a>
                ) : (
                  <button style={{
                    background: 'rgba(255,255,255,0.1)',
                    color: 'var(--mu)',
                    border: 'none',
                    padding: '9px 18px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'not-allowed',
                    transition: 'all 0.2s',
                    opacity: 0.5
                  }}
                  disabled>
                    Case study coming soon
                  </button>
                )}
                <a
                  href={featured.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  style={{
                    background: 'transparent',
                    color: 'var(--tx)',
                    border: '1px solid var(--line)',
                    padding: '9px 18px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: '600',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    transition: 'all 0.2s'
                  }}
                  className='btn-secondary'
                >
                  Live demo
                </a>
              </div>
            </div>

            {/* RIGHT CONTENT: Device Mockup */}
            <div style={{
              position: 'relative',
              height: '340px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'radial-gradient(circle at 50% 50%, rgba(25,213,138,0.05), transparent 70%)'
            }}>
              {featured.link !== '#' && featured.imageType === 'screenshot' ? (
                <>
                  {/* Mobile Phone - Left */}
                  <div style={{
                    width: '140px',
                    height: '280px',
                    background: '#000',
                    borderRadius: '22px',
                    border: '7px solid #0a0a0a',
                    overflow: 'hidden',
                    position: 'absolute',
                    left: '50px',
                    zIndex: 2,
                    boxShadow: '0 20px 50px rgba(0,0,0,0.6)'
                  }}>
                    <div style={{width: '45px', height: '4px', background: '#1a1a1a', margin: '10px auto 6px', borderRadius: '3px'}}></div>
                    <iframe
                      src={featured.image}
                      style={{width: '280px', height: '560px', border: 'none', transform: 'scale(0.5)', transformOrigin: 'top left', pointerEvents: 'none'}}
                      title={`${featured.title} Mobile`}
                    />
                  </div>

                  {/* Desktop/Laptop - Right, overlapping */}
                  <div style={{
                    width: '380px',
                    height: '230px',
                    background: '#1a1a1a',
                    borderRadius: '14px 14px 0 0',
                    border: '7px solid #0a0a0a',
                    borderBottom: 'none',
                    overflow: 'hidden',
                    position: 'absolute',
                    right: '30px',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                    zIndex: 1
                  }}>
                    <iframe
                      src={featured.image}
                      style={{width: '100%', height: '100%', border: 'none', pointerEvents: 'none'}}
                      title={`${featured.title} Desktop`}
                    />
                  </div>
                  {/* Laptop Base */}
                  <div style={{
                    width: '420px',
                    height: '12px',
                    background: 'linear-gradient(to bottom, #0a0a0a, #040404)',
                    borderRadius: '0 0 10px 10px',
                    position: 'absolute',
                    right: '10px',
                    bottom: 'calc(50% - 127px)',
                    zIndex: 0
                  }}></div>
                </>
              ) : (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: '16px',
                  opacity: 0.3
                }}>
                  <div style={{fontSize: '80px'}}>
                    {featured.tags.includes('Mobile') || featured.tags.includes('Android') ? '📱' : '💻'}
                  </div>
                  <div style={{fontSize: '14px', color: 'var(--mu)', textAlign: 'center'}}>
                    Preview not available
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Project List */}
          <div style={{
            border: '1px solid var(--line)',
            borderRadius: '14px',
            padding: '18px',
            background: 'var(--card)',
            alignSelf: 'start'
          }}>
            <h3 style={{fontSize: '14px', fontWeight: '700', color: 'var(--tx)', marginBottom: '14px'}}>
              All Projects
            </h3>
            {filteredProjects.slice(0, 5).map((project, index) => (
              <div
                key={project.id}
                onClick={() => setSelectedIndex(PROJECTS.indexOf(project))}
                style={{
                  paddingTop: index === 0 ? '0' : '12px',
                  paddingBottom: '12px',
                  borderTop: index === 0 ? 'none' : '1px solid var(--line)',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                className='project-list-item'
              >
                <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px'}}>
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: selectedIndex === PROJECTS.indexOf(project) ? 'var(--ac)' : 'var(--mu)',
                    flexShrink: 0
                  }}></span>
                  <h4 style={{fontSize: '13px', fontWeight: '700', color: selectedIndex === PROJECTS.indexOf(project) ? 'var(--ac)' : 'var(--tx)'}}>
                    {project.title}
                  </h4>
                </div>
                <p style={{fontSize: '11.5px', color: 'var(--mu)', marginLeft: '14px', lineHeight: '1.4'}}>
                  {project.tags.slice(0, 2).join(' + ')}
                  {project.link && project.link !== '#' ? ' • Deployed' : ''}
                </p>
                {project.status && (
                  <div style={{
                    display: 'inline-block',
                    marginLeft: '14px',
                    marginTop: '5px',
                    fontSize: '9px',
                    fontWeight: '700',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    background: 'rgba(234,179,8,0.15)',
                    color: '#fbbf24',
                    border: '1px solid rgba(234,179,8,0.3)'
                  }}>
                    {project.status}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* All Projects Horizontal Scroll */}
        <div style={{position: 'relative', marginTop: '20px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px'}}>
            <h3 style={{fontSize: '16px', fontWeight: '700', color: 'var(--tx)'}}>
              View case
            </h3>
            <div style={{display: 'flex', gap: '6px'}}>
              <button
                onClick={() => scroll('left')}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '1px solid var(--line)',
                  background: 'var(--card)',
                  color: 'var(--tx)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                className='scroll-btn'
              >
                <FaChevronLeft size={12} />
              </button>
              <button
                onClick={() => scroll('right')}
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '1px solid var(--line)',
                  background: 'var(--card)',
                  color: 'var(--tx)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                className='scroll-btn'
              >
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>

          {/* Horizontal Scroll Container */}
          <div
            ref={scrollContainerRef}
            style={{
              display: 'flex',
              gap: '12px',
              overflowX: 'auto',
              scrollBehavior: 'smooth',
              paddingBottom: '8px'
            }}
            className='projects-scroll'
          >
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedIndex(PROJECTS.indexOf(project))}
                style={{
                  minWidth: '220px',
                  border: '1px solid var(--line)',
                  borderRadius: '12px',
                  background: 'var(--card)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  flexShrink: 0
                }}
                className='project-card'
              >
                {/* Screenshot/Preview */}
                <div style={{
                  height: '130px',
                  background: '#0a0a0a',
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {project.link !== '#' && project.imageType === 'screenshot' ? (
                    <iframe
                      src={project.image}
                      style={{
                        width: '200%',
                        height: '200%',
                        border: 'none',
                        transform: 'scale(0.5)',
                        transformOrigin: 'top left',
                        pointerEvents: 'none'
                      }}
                      title={project.title}
                    />
                  ) : (
                    <div style={{fontSize: '40px', opacity: 0.2}}>
                      {project.tags.includes('Mobile') || project.tags.includes('Android') ? '📱' : '💻'}
                    </div>
                  )}
                  
                  {/* Status Badge */}
                  {project.status && (
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'rgba(234,179,8,0.9)',
                      color: 'white',
                      fontSize: '9px',
                      fontWeight: '700',
                      padding: '3px 8px',
                      borderRadius: '999px'
                    }}>
                      {project.status}
                    </div>
                  )}
                  {!project.status && project.link !== '#' && (
                    <div style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      background: 'rgba(34,197,94,0.9)',
                      color: 'white',
                      fontSize: '9px',
                      fontWeight: '700',
                      padding: '3px 8px',
                      borderRadius: '999px'
                    }}>
                      Deployed
                    </div>
                  )}
                </div>

                {/* Info */}
                <div style={{padding: '12px'}}>
                  <h4 style={{fontSize: '13px', fontWeight: '700', color: 'var(--tx)', marginBottom: '5px'}}>
                    {project.title}
                  </h4>
                  <p style={{fontSize: '11px', color: 'var(--mu)', marginBottom: '10px', lineHeight: '1.4'}}>
                    {project.tags.slice(0, 2).join(' • ')}
                  </p>
                  {project.link !== '#' && (
                    <a
                      href={project.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      style={{
                        fontSize: '11px',
                        fontWeight: '600',
                        color: 'var(--ac)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                      className='view-link'
                    >
                      View <FaArrowRight size={9} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .filter-btn:hover {
          background: var(--ac);
          color: var(--onac);
        }
        .btn-primary:hover {
          opacity: 0.9;
        }
        .btn-secondary:hover {
          border-color: var(--ac);
        }
        .project-list-item:hover h4 {
          color: var(--ac);
        }
        .scroll-btn:hover {
          border-color: var(--ac);
          background: rgba(25,213,138,0.1);
        }
        .project-card:hover {
          border-color: var(--ac);
          transform: translateY(-2px);
        }
        .view-link:hover {
          text-decoration: underline;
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
        .featured-main-card {
          grid-template-columns: 400px 1fr !important;
        }
        @media (max-width: 1020px) {
          .projects-main-grid {
            grid-template-columns: 1fr !important;
          }
          .featured-main-card {
            grid-template-columns: 1fr !important;
          }
        }
        
        /* Mobile-only fixes (below 640px) */
        @media (max-width: 640px) {
          /* Header: stack title and filters */
          #projects > div > div:first-child {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 16px;
          }
          
          /* Filter pills: horizontal scrollable row, no wrapping */
          #projects > div > div:first-child > div:last-child {
            width: 100%;
            overflow-x: auto;
            overflow-y: hidden;
            flex-wrap: nowrap !important;
            padding-bottom: 8px;
            -webkit-overflow-scrolling: touch;
          }
          #projects > div > div:first-child > div:last-child::-webkit-scrollbar {
            height: 4px;
          }
          #projects > div > div:first-child > div:last-child::-webkit-scrollbar-thumb {
            background: var(--ac);
            border-radius: 2px;
          }
          .filter-btn {
            flex-shrink: 0 !important;
            white-space: nowrap;
          }
          
          /* Hide "All Projects" sidebar list */
          .projects-main-grid > div:last-child {
            display: none !important;
          }
          
          /* Featured card: single column, status badge in body */
          .featured-main-card {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .featured-main-card > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid var(--line);
          }
          
          /* Move status badge into card body, not over image */
          .featured-main-card > div:last-child > div[style*="position: absolute"][style*="top: 8px"] {
            position: static !important;
            display: inline-block;
            margin-left: 0 !important;
            margin-right: 8px;
          }
          
          /* Carousel thumbnails: 16:10 aspect ratio with object-fit: contain */
          .project-card > div:first-child {
            height: 0 !important;
            padding-bottom: 62.5% !important; /* 16:10 = 10/16 = 0.625 */
            position: relative;
            background: #0a0a0a !important;
          }
          .project-card > div:first-child > iframe,
          .project-card > div:first-child > div {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: contain;
          }
          
          /* Carousel scroll: show carousel only */
          #projects > div > div:nth-child(2) {
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Project;
