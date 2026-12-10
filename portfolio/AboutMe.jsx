import React from 'react';
import { FaDownload } from 'react-icons/fa';

const BACKGROUND = [
  {
    label: 'Education',
    title: 'BSc in Information Technology',
    sub: 'Jimma University, Ethiopia.',
  },
  {
    label: 'Professional Experience',
    title: 'Client & Organizational Projects',
    sub: 'Contributed to design and development for Black and Brown Coffee, Green House Café, Tesfa.et. Currently working on TesfaCare mobile app for TSDA.',
  },
  {
    label: 'Internship',
    title: 'Frontend & UI/UX Intern',
    sub: 'Helder Technologies and Solutions — React, Tailwind CSS and Figma.',
  },
];

const STEPS = [
  { num: '01', title: 'Understand', desc: 'The problem comes before the technology.' },
  { num: '02', title: 'Plan',       desc: 'Define the user experience and technical direction.' },
  { num: '03', title: 'Build',      desc: 'Practical, maintainable solutions.' },
  { num: '04', title: 'Improve',    desc: 'Test, refine and polish the product.' },
];

const AboutMe = () => (
  <section id="about" style={{ borderTop: '1px solid var(--line)', background: 'var(--bg)' }}>
    <style>{`
      .ab-wrap {
        max-width: 1180px;
        margin: 0 auto;
        padding: 72px 24px 80px;
      }
      .ab-eyebrow {
        font-size: 11px; font-weight: 700; letter-spacing: .1em;
        text-transform: uppercase; color: var(--mu);
        display: flex; align-items: center; gap: 10px;
        margin-bottom: 48px;
      }
      .ab-eyebrow::before { content: "04"; color: var(--ac); font-size: 11px; font-weight: 700; }
      .ab-eyebrow::after  { content: ""; flex: 1; height: 1px; background: var(--line); }
      .ab-layout {
        display: grid;
        grid-template-columns: 280px 1fr;
        gap: 60px;
        align-items: start;
      }
      .ab-left {
        position: sticky;
        top: 80px;
      }
      .ab-photo-frame {
        position: relative;
        width: 100%;
        aspect-ratio: 1 / 1;
        border-radius: 4px;
        overflow: hidden;
        background: #0a2e1e;
        margin-bottom: 24px;
      }
      .ab-photo-frame::after {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(10, 180, 100, 0.22);
        mix-blend-mode: color;
        pointer-events: none;
      }
      .ab-photo-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        filter: grayscale(100%);
      }
      .ab-corner {
        position: absolute;
        width: 16px; height: 16px;
        border-color: var(--ac);
        border-style: solid;
        z-index: 2;
      }
      .ab-corner-tl { top: 10px;    left: 10px;  border-width: 2px 0 0 2px; }
      .ab-corner-br { bottom: 10px; right: 10px; border-width: 0 2px 2px 0; }
      .ab-id-label-row {
        font-size: 10px; font-weight: 700; letter-spacing: .12em;
        text-transform: uppercase; color: var(--ac);
        display: flex; align-items: center; gap: 6px;
        margin-bottom: 16px;
      }
      .ab-id-label-row::before { content: "/"; color: var(--mu); }
      .ab-id-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0 16px;
      }
      .ab-id-key {
        font-size: 10px; font-weight: 700; letter-spacing: .1em;
        text-transform: uppercase; color: var(--mu); margin-bottom: 4px;
      }
      .ab-id-val {
        font-size: 13px; color: var(--tx); font-weight: 600; line-height: 1.4;
      }
      .ab-status-wrap { display: flex; align-items: center; gap: 6px; }
      .ab-status-dot  {
        width: 7px; height: 7px; border-radius: 50%;
        background: var(--ac); flex-shrink: 0;
        box-shadow: 0 0 6px rgba(25,213,138,.7);
      }
      .ab-sec-label {
        font-size: 11px; font-weight: 700; letter-spacing: .08em;
        text-transform: uppercase; color: var(--ac);
        display: flex; align-items: center; gap: 8px;
        margin-bottom: 14px;
      }
      .ab-sec-label::before { content: "/"; color: var(--mu); }
      .ab-heading {
        font-size: clamp(20px, 2.4vw, 28px);
        font-weight: 700; line-height: 1.2;
        color: var(--tx); margin: 0 0 16px; max-width: 38ch;
      }
      .ab-body {
        font-size: 14px; color: var(--mu);
        line-height: 1.7; margin: 0 0 12px;
      }
      .ab-tags { display: flex; gap: 8px; flex-wrap: wrap; margin: 20px 0 48px; }
      .ab-tag  {
        font-size: 10.5px; font-weight: 700; letter-spacing: .07em;
        text-transform: uppercase; color: var(--ac);
        border: 1px solid var(--line); border-radius: 6px; padding: 5px 12px;
      }
      .ab-bg { margin-bottom: 48px; }
      .ab-bg-item {
        display: flex; gap: 20px;
        padding: 0 0 28px;
        position: relative;
      }
      .ab-bg-item:last-child { padding-bottom: 0; }
      .ab-bg-item:not(:last-child)::before {
        content: "";
        position: absolute;
        left: 7px; top: 16px; bottom: 0;
        width: 1px; background: var(--line);
      }
      .ab-bg-dot {
        width: 15px; height: 15px; border-radius: 50%;
        border: 2px solid var(--ac); background: var(--bg);
        flex-shrink: 0; margin-top: 2px; position: relative; z-index: 1;
      }
      .ab-bg-key {
        font-size: 10px; font-weight: 700; letter-spacing: .1em;
        text-transform: uppercase; color: var(--ac); margin-bottom: 4px;
      }
      .ab-bg-title { font-size: 14px; font-weight: 700; color: var(--tx); margin-bottom: 4px; }
      .ab-bg-sub   { font-size: 13px; color: var(--mu); line-height: 1.55; }
      .ab-steps {
        display: grid; grid-template-columns: repeat(4,1fr);
        gap: 14px; margin-bottom: 48px;
      }
      .ab-step {
        border: 1px solid var(--line); border-radius: 12px;
        padding: 18px; background: var(--card);
        transition: border-color .25s, transform .25s;
      }
      .ab-step:hover { border-color: var(--ac); transform: translateY(-3px); }
      .ab-step-num   {
        font-size: 11px; font-weight: 700; color: var(--ac);
        letter-spacing: .06em; margin-bottom: 8px;
      }
      .ab-step-title { font-size: 14px; font-weight: 700; color: var(--tx); margin-bottom: 5px; }
      .ab-step-desc  { font-size: 12px; color: var(--mu); line-height: 1.5; }
      .ab-drives {
        border-top: 1px solid var(--line); padding-top: 36px;
        display: flex; justify-content: space-between;
        align-items: flex-end; gap: 24px; flex-wrap: wrap;
      }
      .ab-drives-title {
        font-size: clamp(18px, 1.8vw, 22px);
        font-weight: 700; color: var(--tx); margin: 0 0 8px;
      }
      .ab-drives-body {
        font-size: 13.5px; color: var(--mu); line-height: 1.65; max-width: 52ch;
      }
      .ab-cta-group  { display: flex; gap: 10px; flex-shrink: 0; flex-wrap: wrap; }
      .ab-btn-primary {
        display: inline-flex; align-items: center; gap: 7px;
        background: var(--ac); color: var(--onac);
        border: none; border-radius: 999px; padding: 10px 20px;
        font-size: 13px; font-weight: 700; text-decoration: none;
        cursor: pointer; white-space: nowrap; transition: opacity .2s;
        font-family: inherit;
      }
      .ab-btn-primary:hover { opacity: .88; }
      .ab-btn-outline {
        display: inline-flex; align-items: center; gap: 7px;
        background: transparent; color: var(--tx);
        border: 1px solid var(--line); border-radius: 999px;
        padding: 10px 20px; font-size: 13px; font-weight: 600;
        text-decoration: none; cursor: pointer; white-space: nowrap;
        transition: border-color .2s, color .2s; font-family: inherit;
      }
      .ab-btn-outline:hover { border-color: var(--ac); color: var(--ac); }
      @media (max-width: 900px) {
        .ab-layout { grid-template-columns: 1fr; gap: 40px; }
        .ab-left   { position: static; }
        .ab-photo-frame { max-width: 300px; }
        .ab-steps  { grid-template-columns: repeat(2,1fr); }
        .ab-drives { flex-direction: column; align-items: flex-start; }
      }
      @media (max-width: 540px) {
        .ab-wrap  { padding: 48px 18px 60px; }
        .ab-steps { grid-template-columns: 1fr; }
        .ab-cta-group { flex-direction: column; width: 100%; }
        .ab-btn-primary, .ab-btn-outline { justify-content: center; }
      }
      
      /* Mobile-only fixes (below 640px) */
      @media (max-width: 640px) {
        /* About photo: object-fit cover to remove black bars */
        .ab-photo-frame img {
          object-fit: cover !important;
        }
        
        /* Approach cards: 2x2 grid */
        .ab-steps {
          grid-template-columns: repeat(2, 1fr) !important;
        }
      }
    `}</style>

    <div className="ab-wrap">
      <div className="ab-eyebrow">About</div>

      <div className="ab-layout">

        {/* LEFT — sticky */}
        <div className="ab-left">
          <div className="ab-photo-frame">
            <img src="/images/aboutme.jpg" alt="Abraham Berhanu" />
            <div className="ab-corner ab-corner-tl" />
            <div className="ab-corner ab-corner-br" />
          </div>

          <div className="ab-id-label-row">identity</div>
          <div className="ab-id-grid">
            <div>
              <div className="ab-id-key">Location</div>
              <div className="ab-id-val">Addis Ababa, Ethiopia</div>
            </div>
            <div>
              <div className="ab-id-key">Status</div>
              <div className="ab-status-wrap">
                <div className="ab-status-dot" />
                <div className="ab-id-val">Available for freelance</div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — scrolling */}
        <div>
          <div className="ab-sec-label" style={{ marginBottom: '12px' }}>beyond the code</div>
          <h2 className="ab-heading">Building digital products that solve real problems.</h2>
          <p className="ab-body">
            I'm Abraham, a Full-Stack Developer based in Addis Ababa, Ethiopia. I build web and mobile applications by bringing together frontend development, backend engineering and user-focused design.
          </p>
          <p className="ab-body">
            I enjoy understanding the challenges behind a product and turning ideas into practical digital solutions. Through my work with businesses and organizations, I've contributed to projects ranging from business websites and web applications to organizational platforms and mobile solutions.
          </p>
          <p className="ab-body" style={{ marginBottom: 0 }}>
            I'm particularly interested in building complete digital products, creating thoughtful user experiences and integrating AI where it adds genuine value.
          </p>
          <div className="ab-tags">
            {['Full-Stack Development', 'UI/UX Design', 'Product Thinking'].map(t => (
              <span key={t} className="ab-tag">{t}</span>
            ))}
          </div>

          <div className="ab-sec-label">background</div>
          <div className="ab-bg">
            {BACKGROUND.map(item => (
              <div key={item.label} className="ab-bg-item">
                <div className="ab-bg-dot" />
                <div>
                  <div className="ab-bg-key">{item.label}</div>
                  <div className="ab-bg-title">{item.title}</div>
                  <div className="ab-bg-sub">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="ab-sec-label">how i approach work</div>
          <div className="ab-steps">
            {STEPS.map(s => (
              <div key={s.num} className="ab-step">
                <div className="ab-step-num">{s.num}</div>
                <div className="ab-step-title">{s.title}</div>
                <div className="ab-step-desc">{s.desc}</div>
              </div>
            ))}
          </div>

          <div className="ab-drives">
            <div>
              <div className="ab-sec-label" style={{ marginBottom: '10px' }}>what drives me</div>
              <h3 className="ab-drives-title">Turning ideas into useful technology.</h3>
              <p className="ab-drives-body">
                I enjoy products that connect technology with real needs, whether that's business software, organizational platforms or AI-powered features.
              </p>
            </div>
            <div className="ab-cta-group">
              <a href="/ABRAHAM-BERHANU-CV.pdf" download className="ab-btn-primary">
                <FaDownload size={11} /> Download CV
              </a>
              <button
                className="ab-btn-outline"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Let's talk →
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
);

export default AboutMe;
