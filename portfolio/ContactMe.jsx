import React, { useState } from 'react';
import {
  LuGlobe, LuSmartphone, LuPenTool,
  LuLayoutDashboard, LuBrainCircuit, LuCircleHelp,
  LuMail, LuSend, LuClock,
} from 'react-icons/lu';
import {
  FaWhatsapp, FaTelegramPlane, FaMapMarkerAlt,
  FaCheckCircle, FaCopy, FaCheck,
} from 'react-icons/fa';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

/* ─── config ───────────────────────────────────────────────── */
const FORM_ENDPOINT = 'https://formspree.io/f/mjgnkboy';
const EMAIL         = 'abbetterment@gmail.com';
const PHONE_DISPLAY = '+251 965 485 715';
const PHONE_RAW     = '251965485715';
const TG_HANDLE     = '@ForBetterment';
const WA_PREFILL    = encodeURIComponent(
  'Hello Abraham, I visited your portfolio and I\'d like to discuss a project.'
);

/* ─── project type tiles ───────────────────────────────────── */
const PROJECT_TYPES = [
  { id: 'web',      Icon: LuGlobe,         label: 'Web application'  },
  { id: 'mobile',   Icon: LuSmartphone,    label: 'Mobile app'       },
  { id: 'uiux',     Icon: LuPenTool,       label: 'UI/UX design'     },
  { id: 'platform', Icon: LuLayoutDashboard, label: 'Business platform' },
  { id: 'ai',       Icon: LuBrainCircuit,  label: 'AI integration'   },
  { id: 'unsure',   Icon: LuCircleHelp,    label: 'Not sure yet'     },
];

const TIMELINES = [
  { id: 'asap',    label: 'As soon as possible' },
  { id: 'month',   label: 'Within a month'      },
  { id: 'explore', label: 'Just exploring'      },
];

/* ─── CopyButton ───────────────────────────────────────────── */
const CopyButton = ({ value }) => {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className="ct-copy-btn"
      onClick={() => {
        navigator.clipboard.writeText(value);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      title={copied ? 'Copied!' : 'Copy'}
      aria-label="Copy"
    >
      {copied ? <FaCheck size={10} /> : <FaCopy size={10} />}
    </button>
  );
};

/* ─── ContactRow ───────────────────────────────────────────── */
const ContactRow = ({ icon, label, purpose, value, href, copyValue }) => (
  <a
    href={href}
    target={href?.startsWith('http') ? '_blank' : undefined}
    rel="noopener noreferrer"
    className="ct-row"
    style={{ textDecoration: 'none' }}
  >
    <div className="ct-row-icon">{icon}</div>
    <div className="ct-row-body">
      <span className="ct-row-label">{label}</span>
      <span className="ct-row-purpose">{purpose}</span>
      <span className="ct-row-value">{value}</span>
    </div>
    {copyValue && <CopyButton value={copyValue} />}
  </a>
);

/* ─── main component ───────────────────────────────────────── */
const ContactMe = () => {
  const [types,     setTypes]     = useState([]);
  const [desc,      setDesc]      = useState('');
  const [name,      setName]      = useState('');
  const [email,     setEmail]     = useState('');
  const [timeline,  setTimeline]  = useState('');
  const [honey,     setHoney]     = useState('');
  const [errors,    setErrors]    = useState({});
  const [status,    setStatus]    = useState('idle'); // idle | loading | error
  const [submitted, setSubmitted] = useState(false);
  const [errMsg,    setErrMsg]    = useState('');

  const toggleType = (id) =>
    setTypes(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );

  const validate = () => {
    const e = {};
    if (!name.trim())                              e.name  = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Please enter a valid email.';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    if (honey) return;
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('loading');
    setErrMsg('');
    try {
      const selectedLabels = types
        .map(id => PROJECT_TYPES.find(p => p.id === id)?.label)
        .filter(Boolean)
        .join(', ') || 'Not specified';

      const timelineLabel = TIMELINES.find(t => t.id === timeline)?.label || 'Not specified';

      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name,
          email,
          project_types:  selectedLabels,
          project_details: desc || '(not provided)',
          timeline:        timelineLabel,
          _replyto:        email,
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setStatus('idle');
      } else {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.errors?.[0]?.message || 'Server error');
      }
    } catch (err) {
      setStatus('error');
      setErrMsg(`Something went wrong. Email me directly at ${EMAIL}`);
    }
  };

  return (
    <section id="contact" style={{ borderTop: '1px solid var(--line)', background: 'var(--bg)' }}>
      <style>{`
        .ct-wrap {
          max-width: 1180px; margin: 0 auto; padding: 72px 24px 80px;
        }

        /* eyebrow */
        .ct-eyebrow {
          font-size: 11px; font-weight: 700; letter-spacing: .1em;
          text-transform: uppercase; color: var(--mu);
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 48px;
        }
        .ct-eyebrow::before { content: "05"; color: var(--ac); font-weight: 700; }
        .ct-eyebrow::after  { content: ""; flex: 1; height: 1px; background: var(--line); }

        /* two-column */
        .ct-layout {
          display: grid; grid-template-columns: 300px 1fr;
          gap: 60px; align-items: start;
        }

        /* ── LEFT ── */
        .ct-sec-label {
          font-size: 11px; font-weight: 700; letter-spacing: .08em;
          text-transform: uppercase; color: var(--ac);
          display: flex; align-items: center; gap: 8px; margin-bottom: 12px;
        }
        .ct-sec-label::before { content: "/"; color: var(--mu); }

        .ct-heading {
          font-size: clamp(22px, 2.6vw, 30px);
          font-weight: 700; line-height: 1.18;
          color: var(--tx); margin: 0 0 12px; max-width: 26ch;
        }
        .ct-heading em { font-style: normal; color: var(--ac); }

        .ct-lead {
          font-size: 14px; color: var(--mu); line-height: 1.65; margin: 0 0 20px;
        }

        .ct-avail {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 12px; font-weight: 600; color: var(--ac);
          background: rgba(25,213,138,.1); border: 1px solid rgba(25,213,138,.25);
          border-radius: 999px; padding: 5px 14px; margin-bottom: 32px;
        }
        .ct-avail-dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--ac); box-shadow: 0 0 6px rgba(25,213,138,.7);
          animation: ct-pulse 2s ease-in-out infinite;
        }
        @keyframes ct-pulse {
          0%,100% { box-shadow: 0 0 4px rgba(25,213,138,.6); }
          50%      { box-shadow: 0 0 10px rgba(25,213,138,1); }
        }

        /* contact rows */
        .ct-row {
          display: flex; align-items: center; gap: 14px;
          padding: 13px 15px; border: 1px solid var(--line);
          border-radius: 12px; background: var(--card); margin-bottom: 10px;
          transition: border-color .2s;
        }
        .ct-row:hover { border-color: var(--ac); }
        .ct-row-icon {
          width: 36px; height: 36px; border-radius: 10px;
          background: rgba(25,213,138,.12); color: var(--ac);
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .ct-row-body { flex: 1; min-width: 0; }
        .ct-row-label {
          display: block; font-size: 10px; font-weight: 700;
          letter-spacing: .08em; text-transform: uppercase;
          color: var(--mu); margin-bottom: 1px;
        }
        .ct-row-purpose {
          display: block; font-size: 11px; color: var(--mu);
          margin-bottom: 2px; line-height: 1.3;
        }
        .ct-row-value {
          display: block; font-size: 13px; font-weight: 600; color: var(--tx);
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .ct-copy-btn {
          background: none; border: 1px solid var(--line); border-radius: 6px;
          padding: 5px 7px; color: var(--mu); cursor: pointer; flex-shrink: 0;
          transition: color .15s, border-color .15s;
        }
        .ct-copy-btn:hover { color: var(--ac); border-color: var(--ac); }

        /* ── RIGHT — form card ── */
        .ct-card {
          border: 1px solid var(--line); border-radius: 18px;
          background: var(--card); padding: 32px;
        }
        .ct-form-title { font-size: 17px; font-weight: 700; color: var(--tx); margin: 0 0 4px; }
        .ct-form-sub   { font-size: 13px; color: var(--mu); margin: 0 0 28px; }

        /* step label */
        .ct-step {
          font-size: 10px; font-weight: 700; letter-spacing: .1em;
          text-transform: uppercase; color: var(--ac); margin-bottom: 6px;
          display: flex; align-items: center; gap: 6px;
        }
        .ct-step::before {
          content: attr(data-n); font-size: 10px; color: var(--mu);
        }

        /* ── compact icon tiles — 2-col grid ── */
        .ct-tiles {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 8px; margin-bottom: 24px;
        }
        .ct-tile {
          display: flex; align-items: center; gap: 10px;
          padding: 11px 14px; border-radius: 10px;
          border: 1px solid var(--line); background: var(--bg);
          cursor: pointer; transition: border-color .18s, background .18s;
          font-family: inherit; text-align: left;
          color: var(--mu); font-size: 13px; font-weight: 600;
          position: relative;
        }
        .ct-tile:hover {
          border-color: rgba(25,213,138,.5);
          color: var(--tx);
        }
        .ct-tile.on {
          border-color: var(--ac);
          background: rgba(25,213,138,.08);
          color: var(--tx);
        }
        .ct-tile-icon {
          color: var(--ac); flex-shrink: 0;
          display: flex; align-items: center;
        }
        .ct-tile-check {
          position: absolute; top: 7px; right: 9px;
          width: 14px; height: 14px; border-radius: 50%;
          background: var(--ac);
          display: flex; align-items: center; justify-content: center;
          color: var(--onac);
        }

        /* timeline radios */
        .ct-timelines {
          display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 22px;
        }
        .ct-tl {
          display: flex; align-items: center; gap: 7px;
          padding: 7px 14px; border-radius: 999px;
          border: 1px solid var(--line); background: none;
          cursor: pointer; font-family: inherit; font-size: 12px;
          font-weight: 600; color: var(--mu); transition: all .18s;
        }
        .ct-tl:hover { border-color: rgba(25,213,138,.5); color: var(--tx); }
        .ct-tl.on { border-color: var(--ac); background: rgba(25,213,138,.08); color: var(--tx); }
        .ct-tl-dot {
          width: 8px; height: 8px; border-radius: 50%;
          border: 2px solid var(--ac); flex-shrink: 0; transition: background .18s;
        }
        .ct-tl.on .ct-tl-dot { background: var(--ac); }

        /* fields */
        .ct-field { margin-bottom: 16px; }
        .ct-label {
          display: block; font-size: 12px; font-weight: 600;
          color: var(--mu); margin-bottom: 6px;
        }
        .ct-label span { font-size: 11px; color: var(--mu); opacity: .6; margin-left: 4px; }
        .ct-input, .ct-textarea {
          width: 100%; background: var(--bg);
          border: 1px solid var(--line); border-radius: 10px;
          padding: 11px 14px; font-size: 14px; color: var(--tx);
          font-family: inherit; outline: none;
          transition: border-color .2s; box-sizing: border-box;
        }
        .ct-input:focus, .ct-textarea:focus { border-color: var(--ac); }
        .ct-input.err, .ct-textarea.err { border-color: #ef4444; }
        .ct-textarea { resize: vertical; min-height: 100px; }
        .ct-err  { font-size: 11.5px; color: #ef4444; margin-top: 4px; }
        .ct-honey { display: none; }

        .ct-fields-row {
          display: grid; grid-template-columns: 1fr 1fr; gap: 14px;
        }

        /* divider */
        .ct-divider {
          height: 1px; background: var(--line);
          margin: 24px 0;
        }

        /* submit */
        .ct-submit {
          width: 100%; padding: 13px 20px;
          background: var(--ac); color: var(--onac);
          border: none; border-radius: 999px;
          font-size: 14px; font-weight: 700;
          cursor: pointer; transition: opacity .2s;
          font-family: inherit;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }
        .ct-submit:hover    { opacity: .88; }
        .ct-submit:disabled { opacity: .55; cursor: not-allowed; }
        .ct-submit-note {
          text-align: center; font-size: 11.5px; color: var(--mu); margin-top: 10px;
        }

        /* server error */
        .ct-srv-err {
          font-size: 13px; color: #ef4444;
          background: rgba(239,68,68,.08);
          border: 1px solid rgba(239,68,68,.2);
          border-radius: 10px; padding: 10px 14px; margin-bottom: 14px;
        }

        /* success */
        .ct-success {
          display: flex; flex-direction: column;
          align-items: center; text-align: center; gap: 14px; padding: 16px 0;
        }
        .ct-success-icon {
          width: 60px; height: 60px; border-radius: 50%;
          background: rgba(25,213,138,.14);
          display: flex; align-items: center; justify-content: center;
          color: var(--ac);
        }
        .ct-success h3 { font-size: 20px; font-weight: 700; color: var(--tx); margin: 0; }
        .ct-success p  { font-size: 14px; color: var(--mu); line-height: 1.6; margin: 0; max-width: 34ch; }
        .ct-send-again {
          margin-top: 4px; padding: 10px 24px;
          background: none; border: 1px solid var(--line);
          border-radius: 999px; font-size: 13px; font-weight: 600;
          color: var(--mu); cursor: pointer;
          transition: border-color .2s, color .2s; font-family: inherit;
        }
        .ct-send-again:hover { border-color: var(--ac); color: var(--ac); }

        /* responsive */
        @media (max-width: 860px) {
          .ct-layout { grid-template-columns: 1fr; gap: 40px; }
          .ct-card   { padding: 24px 18px; }
          .ct-fields-row { grid-template-columns: 1fr; }
        }
        @media (max-width: 540px) {
          .ct-wrap { padding: 48px 18px 60px; }
          .ct-tiles { grid-template-columns: 1fr; }
        }
        
        /* Mobile-only fixes (below 640px) */
        @media (max-width: 640px) {
          /* Help options: 2-column grid of compact chips */
          .ct-tiles {
            grid-template-columns: 1fr 1fr !important;
            gap: 8px;
          }
        }

        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin .8s linear infinite; display: inline-flex; }
      `}</style>

      <div className="ct-wrap">
        <div className="ct-eyebrow">Let's Talk</div>

        <div className="ct-layout">

          {/* ══ LEFT ══ */}
          <div>
            <p className="ct-sec-label">get in touch</p>
            <h2 className="ct-heading">
              Have an idea?<br />
              <em>Let's make it happen.</em>
            </h2>
            <p className="ct-lead">
              Tell me what you're trying to build, what problem you're facing, or what you'd like to improve.
              You don't need to have everything figured out — we'll work through it together.
            </p>
            <div className="ct-avail">
              <span className="ct-avail-dot" />
              Available for project discussions
            </div>

            <ContactRow
              icon={<LuMail size={15} />}
              label="Email"
              purpose="Detailed proposals and project briefs"
              value={EMAIL}
              href={`mailto:${EMAIL}`}
              copyValue={EMAIL}
            />
            <ContactRow
              icon={<FaWhatsapp size={15} />}
              label="WhatsApp"
              purpose="Quick questions and fast back-and-forth"
              value={PHONE_DISPLAY}
              href={`https://wa.me/${PHONE_RAW}?text=${WA_PREFILL}`}
            />
            <ContactRow
              icon={<FaTelegramPlane size={15} />}
              label="Telegram"
              purpose="Direct messaging alternative"
              value={TG_HANDLE}
              href="https://t.me/ForBetterment"
            />
            <ContactRow
              icon={<FaMapMarkerAlt size={14} />}
              label="Based in"
              purpose="Available remotely worldwide"
              value="Addis Ababa, Ethiopia"
            />
          </div>

          {/* ══ RIGHT — form ══ */}
          <div className="ct-card">
            {submitted ? (
              <div className="ct-success">
                <div className="ct-success-icon">
                  <FaCheckCircle size={28} />
                </div>
                <h3>Message sent ✓</h3>
                <p>
                  Thanks for reaching out. I'll review your inquiry and reply within 24 hours.
                </p>
                <button className="ct-send-again" onClick={() => {
                  setSubmitted(false);
                  setTypes([]); setDesc(''); setName('');
                  setEmail(''); setTimeline(''); setErrors({});
                }}>
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <p className="ct-form-title">Tell me about your project</p>
                <p className="ct-form-sub">A few details help me understand what you need.</p>

                {/* honeypot */}
                <div className="ct-honey">
                  <input
                    type="text" value={honey} tabIndex={-1} autoComplete="off"
                    onChange={e => setHoney(e.target.value)}
                  />
                </div>

                {/* Step 1 — project type tiles */}
                <div className="ct-step" data-n="01 ">What do you need help with?</div>
                <p style={{ fontSize: '12px', color: 'var(--mu)', margin: '-2px 0 10px' }}>
                  Select all that apply.
                </p>
                <div className="ct-tiles">
                  {PROJECT_TYPES.map(({ id, Icon, label }) => {
                    const on = types.includes(id);
                    return (
                      <button
                        key={id} type="button"
                        className={`ct-tile${on ? ' on' : ''}`}
                        onClick={() => toggleType(id)}
                        aria-pressed={on}
                      >
                        <span className="ct-tile-icon"><Icon size={16} strokeWidth={1.8} /></span>
                        {label}
                        {on && (
                          <span className="ct-tile-check">
                            <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                              <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Step 2 — project description */}
                <div className="ct-step" data-n="02 ">Tell me about it</div>
                <div className="ct-field" style={{ marginTop: '8px' }}>
                  <textarea
                    className="ct-textarea"
                    value={desc}
                    onChange={e => setDesc(e.target.value)}
                    placeholder="Describe your idea, the problem you're trying to solve, or the features you have in mind…"
                    rows={4}
                  />
                  <p style={{ fontSize: '11px', color: 'var(--mu)', marginTop: '4px' }}>
                    Optional — but the more context you give, the better I can prepare.
                  </p>
                </div>

                {/* Timeline */}
                <div className="ct-field">
                  <label className="ct-label">
                    When would you like to start?
                    <span>(optional)</span>
                  </label>
                  <div className="ct-timelines">
                    {TIMELINES.map(t => (
                      <button
                        key={t.id} type="button"
                        className={`ct-tl${timeline === t.id ? ' on' : ''}`}
                        onClick={() => setTimeline(prev => prev === t.id ? '' : t.id)}
                        aria-pressed={timeline === t.id}
                      >
                        <span className="ct-tl-dot" />
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ct-divider" />

                {/* Step 3 — contact info */}
                <div className="ct-step" data-n="03 " style={{ marginBottom: '14px' }}>
                  Your contact information
                </div>
                <div className="ct-fields-row">
                  <div className="ct-field" style={{ marginBottom: 0 }}>
                    <label className="ct-label" htmlFor="ct-name">Your name</label>
                    <input
                      id="ct-name" type="text" name="name"
                      value={name} onChange={e => { setName(e.target.value); setErrors(p => ({...p, name: ''})); }}
                      className={`ct-input${errors.name ? ' err' : ''}`}
                      placeholder="Abraham Berhanu"
                      autoComplete="name"
                    />
                    {errors.name && <p className="ct-err">{errors.name}</p>}
                  </div>
                  <div className="ct-field" style={{ marginBottom: 0 }}>
                    <label className="ct-label" htmlFor="ct-email">Email address</label>
                    <input
                      id="ct-email" type="email" name="email"
                      value={email} onChange={e => { setEmail(e.target.value); setErrors(p => ({...p, email: ''})); }}
                      className={`ct-input${errors.email ? ' err' : ''}`}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                    {errors.email && <p className="ct-err">{errors.email}</p>}
                  </div>
                </div>

                {status === 'error' && (
                  <p className="ct-srv-err" style={{ marginTop: '16px' }}>{errMsg}</p>
                )}

                <button
                  type="submit" className="ct-submit"
                  disabled={status === 'loading'}
                  style={{ marginTop: '24px' }}
                >
                  {status === 'loading'
                    ? <><span className="spin"><AiOutlineLoading3Quarters size={15} /></span> Sending…</>
                    : <><LuSend size={14} /> Send project inquiry</>
                  }
                </button>
                <p className="ct-submit-note">
                  Your details are only used to reply to your message.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactMe;
