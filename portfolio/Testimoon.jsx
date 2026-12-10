import React, { useState } from 'react';

import {
  SiReact, SiNextdotjs, SiJavascript, SiHtml5,
  SiTailwindcss, SiNodedotjs, SiExpress, SiMongodb,
  SiMysql, SiPostgresql, SiJsonwebtokens, SiCloudinary,
  SiExpo, SiPython, SiGit, SiGithub, SiVite,
  SiVercel, SiRender, SiRailway, SiFigma, SiSocketdotio,
} from 'react-icons/si';
import { TbBrandReactNative } from 'react-icons/tb';
import { FaLayerGroup } from 'react-icons/fa';

const STACK = [
  // Frontend
  { id: 'react',    Icon: SiReact,            color: '#61DAFB', label: 'React',          category: 'frontend', desc: 'Component-based UIs, hooks, routing, role-based auth' },
  { id: 'next',     Icon: SiNextdotjs,        color: '#fff',    label: 'Next.js',         category: 'frontend', desc: 'SSR, file-based routing, API routes' },
  { id: 'js',       Icon: SiJavascript,       color: '#F7DF1E', label: 'JavaScript',      category: 'frontend', desc: 'ES6+, async/await, DOM, REST integration' },
  { id: 'html',     Icon: SiHtml5,            color: '#E34F26', label: 'HTML5',           category: 'frontend', desc: 'Semantic markup, accessibility, SEO structure' },
  { id: 'tailwind', Icon: SiTailwindcss,      color: '#06B6D4', label: 'Tailwind CSS',    category: 'frontend', desc: 'Utility-first responsive design, dark mode' },
  { id: 'figma',    Icon: SiFigma,            color: '#F24E1E', label: 'Figma',           category: 'frontend', desc: 'Wireframes, prototypes, component systems' },
  { id: 'uiux',     Icon: FaLayerGroup,       color: '#a78bfa', label: 'UI/UX Design',    category: 'frontend', desc: 'User flows, interfaces, design handoff' },
  { id: 'vite',     Icon: SiVite,             color: '#646CFF', label: 'Vite',            category: 'frontend', desc: 'Fast dev builds, HMR, production bundling' },
  // Backend
  { id: 'node',     Icon: SiNodedotjs,        color: '#339933', label: 'Node.js',         category: 'backend',  desc: 'REST APIs, middleware, auth guards, error handling' },
  { id: 'express',  Icon: SiExpress,          color: '#fff',    label: 'Express',         category: 'backend',  desc: 'Route architecture, middleware, structured APIs' },
  { id: 'mongo',    Icon: SiMongodb,          color: '#47A248', label: 'MongoDB',         category: 'backend',  desc: 'Schema design, Mongoose ORM, aggregation' },
  { id: 'mysql',    Icon: SiMysql,            color: '#4479A1', label: 'MySQL',           category: 'backend',  desc: 'Relational DB design, joins, Node.js integration' },
  { id: 'postgres', Icon: SiPostgresql,       color: '#4169E1', label: 'PostgreSQL',      category: 'backend',  desc: 'Structured storage, SQL queries, ORM integration' },
  { id: 'jwt',      Icon: SiJsonwebtokens,    color: '#d63aff', label: 'Auth & Security', category: 'backend',  desc: 'JWT, bcrypt, RBAC, CORS, env variable management' },
  { id: 'socket',   Icon: SiSocketdotio,      color: '#fff',    label: 'Socket.io',       category: 'backend',  desc: 'Real-time events, rooms, bidirectional messaging' },
  { id: 'cloudinary',Icon: SiCloudinary,      color: '#3448C5', label: 'Cloudinary',      category: 'backend',  desc: 'Image & file uploads via Multer + Cloudinary' },
  // Mobile
  { id: 'rn',       Icon: TbBrandReactNative, color: '#61DAFB', label: 'React Native',    category: 'mobile',   desc: 'Cross-platform apps, navigation, AsyncStorage, Expo AV' },
  { id: 'expo',     Icon: SiExpo,             color: '#fff',    label: 'Expo',            category: 'mobile',   desc: 'Expo SDK, managed workflow, OTA updates' },
  // AI
  { id: 'python',   Icon: SiPython,           color: '#3776AB', label: 'Python',          category: 'ai',       desc: 'Scripting, data structures, ML/NLP model building' },
  // Tools
  { id: 'git',      Icon: SiGit,              color: '#F05032', label: 'Git',             category: 'tools',    desc: 'Branching, PRs, code review, collaborative dev' },
  { id: 'github',   Icon: SiGithub,           color: '#fff',    label: 'GitHub',          category: 'tools',    desc: 'Repositories, Actions, project management' },
  { id: 'vercel',   Icon: SiVercel,           color: '#fff',    label: 'Vercel',          category: 'tools',    desc: 'Frontend deployment, edge functions, CI/CD' },
  { id: 'render',   Icon: SiRender,           color: '#46E3B7', label: 'Render',          category: 'tools',    desc: 'Backend hosting, environment config, auto-deploy' },
  { id: 'railway',  Icon: SiRailway,          color: '#fff',    label: 'Railway',         category: 'tools',    desc: 'Database hosting, one-click deploys' },
];

const TABS = [
  { label: 'All',      value: 'all'      },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend',  value: 'backend'  },
  { label: 'Mobile',   value: 'mobile'   },
  { label: 'AI',       value: 'ai'       },
  { label: 'Tools',    value: 'tools'    },
];

const Testimoon = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [hovered,   setHovered]   = useState(null);
  const [showAll,   setShowAll]   = useState(false);
  const [isMobile,  setIsMobile]  = useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 640px)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const filtered = activeTab === 'all'
    ? STACK
    : STACK.filter(s => s.category === activeTab);

  // On mobile with 'All' selected, show first 9 unless "Show all" clicked
  const displayedSkills = (isMobile && activeTab === 'all' && !showAll)
    ? filtered.slice(0, 9)
    : filtered;

  return (
    <section
      id="technical-skills"
      style={{ borderTop: '1px solid var(--line)', background: 'var(--bg)' }}
    >
      <style>{`
        .ts-wrap {
          max-width: 1180px; margin: 0 auto; padding: 72px 24px 80px;
        }
        .ts-eyebrow {
          font-size: 11px; font-weight: 700; letter-spacing: .1em;
          text-transform: uppercase; color: var(--mu);
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 48px;
        }
        .ts-eyebrow::before { content: "03"; color: var(--ac); font-size: 11px; font-weight: 700; }
        .ts-eyebrow::after  { content: ""; flex: 1; height: 1px; background: var(--line); }
        .ts-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 60px;
          align-items: start;
        }
        .ts-left { position: sticky; top: 80px; }
        .ts-sec-label {
          font-size: 11px; font-weight: 700; letter-spacing: .08em;
          text-transform: uppercase; color: var(--ac);
          display: flex; align-items: center; gap: 8px;
          margin-bottom: 12px;
        }
        .ts-sec-label::before { content: "/"; color: var(--mu); }
        .ts-heading {
          font-size: clamp(22px, 2.6vw, 30px);
          font-weight: 700; line-height: 1.18;
          color: var(--tx); margin: 0 0 14px;
        }
        .ts-lead {
          font-size: 14px; color: var(--mu); line-height: 1.65; margin: 0 0 28px;
        }
        .ts-counts { display: flex; flex-direction: column; gap: 8px; }
        .ts-count-row {
          display: flex; align-items: center; justify-content: space-between;
          font-size: 12px; color: var(--mu);
          padding: 8px 0;
          border-bottom: 1px solid var(--line);
        }
        .ts-count-row:last-child { border-bottom: none; }
        .ts-count-label { font-weight: 600; }
        .ts-count-num   {
          font-size: 11px; font-weight: 700; color: var(--ac);
          background: rgba(25,213,138,.12); border-radius: 999px;
          padding: 2px 8px;
        }
        .ts-tabs {
          display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 24px;
        }
        .ts-tab {
          font-size: 12px; font-weight: 600;
          padding: 6px 16px; border-radius: 999px;
          border: 1px solid var(--line);
          background: none; color: var(--mu);
          cursor: pointer; transition: all .2s;
          font-family: inherit;
        }
        .ts-tab.on { background: var(--ac); color: var(--onac); border-color: var(--ac); }
        .ts-tab:not(.on):hover { border-color: var(--ac); color: var(--ac); }
        .ts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
          gap: 12px;
        }
        .ts-card {
          border: 1px solid var(--line);
          border-radius: 14px;
          background: var(--card);
          padding: 18px 14px;
          display: flex; flex-direction: column;
          align-items: center; gap: 10px;
          cursor: default;
          transition: border-color .25s, transform .25s, box-shadow .25s;
          position: relative; overflow: hidden;
        }
        .ts-card:hover {
          border-color: var(--ac);
          transform: translateY(-3px);
          box-shadow: 0 8px 24px rgba(0,0,0,.35);
        }
        .ts-card::before {
          content: ""; position: absolute; right: -40px; top: -40px;
          width: 100px; height: 100px; border-radius: 50%;
          background: radial-gradient(var(--ac), transparent 70%);
          opacity: 0; transition: opacity .3s;
        }
        .ts-card:hover::before { opacity: .1; }
        .ts-icon-wrap {
          width: 48px; height: 48px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255,255,255,.04); flex-shrink: 0;
        }
        .ts-name {
          font-size: 12px; font-weight: 700; color: var(--tx);
          text-align: center; line-height: 1.3;
        }
        .ts-tooltip {
          position: absolute;
          bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%);
          background: #0a1d14;
          border: 1px solid var(--line); border-radius: 10px;
          padding: 10px 12px; font-size: 11.5px; color: var(--mu);
          line-height: 1.5; max-width: 220px; white-space: normal;
          z-index: 20; box-shadow: 0 8px 24px rgba(0,0,0,.5);
          pointer-events: none;
        }
        .ts-tooltip::after {
          content: ""; position: absolute; top: 100%; left: 50%;
          transform: translateX(-50%);
          border: 6px solid transparent; border-top-color: var(--line);
        }
        @media (max-width: 900px) {
          .ts-layout { grid-template-columns: 1fr; gap: 36px; }
          .ts-left   { position: static; }
        }
        @media (max-width: 540px) {
          .ts-wrap { padding: 48px 18px 60px; }
          .ts-grid { grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; }
        }
        
        /* Mobile-only fixes (below 640px) */
        @media (max-width: 640px) {
          /* Hide the category list (Frontend 8, Backend 8...) */
          .ts-counts {
            display: none !important;
          }
          
          /* Show first 9 tiles with 'All' selected */
          .ts-grid.show-limited {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
          }
          
          /* Show all button */
          .ts-show-all-btn {
            display: block;
            width: 100%;
            margin-top: 16px;
            padding: 12px;
            background: transparent;
            border: 1px solid var(--line);
            border-radius: 10px;
            color: var(--ac);
            font-size: 13px;
            font-weight: 600;
            font-family: inherit;
            cursor: pointer;
            transition: all 0.2s;
          }
          .ts-show-all-btn:hover {
            border-color: var(--ac);
            background: rgba(25,213,138,0.1);
          }
        }
      `}</style>

      <div className="ts-wrap">
        <div className="ts-eyebrow">Technical Skills</div>

        <div className="ts-layout">

          {/* LEFT — sticky */}
          <div className="ts-left">
            <p className="ts-sec-label">stack</p>
            <h2 className="ts-heading">Technical Proficiency</h2>
            <p className="ts-lead">
              Full-stack developer with hands-on expertise across frontend, backend, mobile and AI — building scalable, real-world applications end to end.
            </p>
            <div className="ts-counts">
              {[
                { label: 'Frontend', value: 'frontend' },
                { label: 'Backend',  value: 'backend'  },
                { label: 'Mobile',   value: 'mobile'   },
                { label: 'AI',       value: 'ai'       },
                { label: 'Tools',    value: 'tools'    },
              ].map(c => (
                <div
                  key={c.value}
                  className="ts-count-row"
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveTab(c.value)}
                >
                  <span className="ts-count-label">{c.label}</span>
                  <span className="ts-count-num">
                    {STACK.filter(s => s.category === c.value).length}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <div className="ts-tabs">
              {TABS.map(t => (
                <button
                  key={t.value}
                  className={`ts-tab${activeTab === t.value ? ' on' : ''}`}
                  onClick={() => setActiveTab(t.value)}
                >
                  {t.label}
                  {t.value !== 'all' && (
                    <span style={{ marginLeft: '5px', opacity: .6, fontSize: '11px' }}>
                      {STACK.filter(s => s.category === t.value).length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="ts-grid">
              {displayedSkills.map(tech => (
                <div
                  key={tech.id}
                  className="ts-card"
                  onMouseEnter={() => setHovered(tech.id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {hovered === tech.id && (
                    <div className="ts-tooltip">{tech.desc}</div>
                  )}
                  <div className="ts-icon-wrap">
                    <tech.Icon size={28} style={{ color: tech.color, flexShrink: 0 }} />
                  </div>
                  <span className="ts-name">{tech.label}</span>
                </div>
              ))}
            </div>

            {/* Show all button for mobile */}
            {isMobile && activeTab === 'all' && !showAll && filtered.length > 9 && (
              <button
                className="ts-show-all-btn"
                onClick={() => setShowAll(true)}
              >
                Show all ({filtered.length} skills)
              </button>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimoon;
