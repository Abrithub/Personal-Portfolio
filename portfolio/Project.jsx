import React, { useRef } from 'react';
import { PROJECTS } from './src/data';
import { FaGithub, FaExternalLinkAlt, FaWallet, FaChartLine, FaPiggyBank, FaArrowUp, FaArrowDown } from 'react-icons/fa';

const ArrowLeft = () => (
  <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M15 18l-6-6 6-6" />
  </svg>
);
const ArrowRight = () => (
  <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/* ── Animated illustration for Personal Finance Manager ── */
const FinanceIllustration = () => (
  <div className="w-full h-full bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 flex flex-col items-center justify-center gap-3 relative overflow-hidden">
    <style>{`
      @keyframes rise { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(1.25)} }
      @keyframes pulse-slow { 0%,100%{opacity:1} 50%{opacity:0.5} }
      @keyframes float-coin { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
      .bar1{animation:rise 1.8s ease-in-out infinite;}
      .bar2{animation:rise 1.8s ease-in-out infinite 0.3s;}
      .bar3{animation:rise 1.8s ease-in-out infinite 0.6s;}
      .bar4{animation:rise 1.8s ease-in-out infinite 0.9s;}
      .coin{animation:float-coin 2s ease-in-out infinite;}
      .glow{animation:pulse-slow 2s ease-in-out infinite;}
    `}</style>

    {/* Glow bg circle */}
    <div className="absolute w-32 h-32 rounded-full bg-emerald-400 opacity-10 glow" />

    {/* Top: wallet + amount */}
    <div className="coin flex items-center gap-2 z-10">
      <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center shadow-lg">
        <FaWallet className="text-emerald-900 w-5 h-5" />
      </div>
      <div>
        <p className="text-white text-xs font-semibold leading-tight">Balance</p>
        <p className="text-yellow-300 text-sm font-bold">$12,450.00</p>
      </div>
    </div>

    {/* Bar chart */}
    <div className="flex items-end gap-2 h-12 z-10">
      {[40, 65, 50, 80, 55, 90, 70].map((h, i) => (
        <div
          key={i}
          className={`w-4 rounded-t-sm bg-emerald-400 bar${(i % 4) + 1}`}
          style={{ height: `${h}%`, transformOrigin: 'bottom' }}
        />
      ))}
    </div>

    {/* Bottom: income / expense row */}
    <div className="flex gap-4 z-10">
      <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-3 py-1.5">
        <FaArrowDown className="text-green-400 w-3 h-3" />
        <span className="text-white text-[11px] font-medium">Income</span>
        <span className="text-green-300 text-[11px] font-bold">$3,200</span>
      </div>
      <div className="flex items-center gap-1.5 bg-white/10 rounded-lg px-3 py-1.5">
        <FaArrowUp className="text-red-400 w-3 h-3" />
        <span className="text-white text-[11px] font-medium">Expense</span>
        <span className="text-red-300 text-[11px] font-bold">$1,840</span>
      </div>
    </div>

    {/* Savings pill */}
    <div className="flex items-center gap-1.5 bg-yellow-400/20 border border-yellow-400/40 rounded-full px-3 py-1 z-10">
      <FaPiggyBank className="text-yellow-300 w-3.5 h-3.5" />
      <span className="text-yellow-200 text-[11px] font-semibold">Savings goal: 68%</span>
    </div>
  </div>
);

/* ── Animated illustration for Calculator ── */
const CalcIllustration = () => (
  <div className="w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 flex flex-col items-center justify-center gap-2 relative overflow-hidden">
    <style>{`
      @keyframes calcPress { 0%,100%{transform:scale(1)} 50%{transform:scale(0.92)} }
      .btn-press { animation: calcPress 1.5s ease-in-out infinite; }
      .btn-press-2 { animation: calcPress 1.5s ease-in-out infinite 0.3s; }
      .btn-press-3 { animation: calcPress 1.5s ease-in-out infinite 0.6s; }
    `}</style>

    {/* Screen */}
    <div className="w-36 bg-gray-950 rounded-xl px-4 py-3 mb-1 border border-gray-700">
      <p className="text-gray-400 text-[10px] text-right">2 + 3 =</p>
      <p className="text-green-400 text-2xl font-bold text-right tracking-wider">5</p>
    </div>

    {/* Keypad */}
    <div className="grid grid-cols-4 gap-1.5 w-36">
      {['C','±','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','+','='].map((k, i) => (
        <div
          key={i}
          className={`
            flex items-center justify-center rounded-lg text-xs font-bold h-7
            ${k === '=' ? 'bg-green-500 text-white col-span-1' : ''}
            ${['÷','×','−','+'].includes(k) ? 'bg-orange-500 text-white' : ''}
            ${['C','±','%'].includes(k) ? 'bg-gray-600 text-white' : ''}
            ${!['=','÷','×','−','+','C','±','%'].includes(k) ? 'bg-gray-700 text-gray-100' : ''}
            ${i % 3 === 0 ? 'btn-press' : i % 3 === 1 ? 'btn-press-2' : 'btn-press-3'}
          `}
        >
          {k}
        </div>
      ))}
    </div>

    {/* Android label */}
    <div className="absolute bottom-3 flex items-center gap-1 opacity-50">
      <span className="text-green-400 text-[10px] font-semibold">Android · Java · XML</span>
    </div>
  </div>
);
const SitePreview = ({ url, title }) => (
  <div className="w-full h-full relative overflow-hidden bg-gray-100">
    <iframe
      src={url}
      title={title}
      className="w-[200%] h-[200%] origin-top-left pointer-events-none border-0"
      style={{ transform: 'scale(0.5)', transformOrigin: '0 0' }}
      loading="lazy"
      sandbox="allow-scripts allow-same-origin"
    />
    {/* overlay so card hover doesn't interact with iframe */}
    <div className="absolute inset-0" />
  </div>
);

/* ── Decides which image type to render ── */
const CardImage = ({ project }) => {
  if (project.imageType === 'illustration') return <FinanceIllustration />;
  if (project.imageType === 'illustration-calc') return <CalcIllustration />;
  if (project.imageType === 'screenshot') return <SitePreview url={project.image} title={project.title} />;
  // local file image
  return (
    <img
      src={project.image}
      alt={project.title}
      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
    />
  );
};

const Project = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const singleLoopWidth = scrollRef.current.scrollWidth / 2;
    let next;
    if (direction === 'next') {
      next = scrollLeft + clientWidth;
      if (next >= singleLoopWidth - 100) next = 0;
    } else {
      next = scrollLeft - clientWidth;
      if (next <= 0) next = singleLoopWidth - clientWidth;
    }
    scrollRef.current.scrollTo({ left: next, behavior: 'smooth' });
  };

  const animationDuration = PROJECTS.length * 7;

  return (
    <>
      <style>{`
        @keyframes projectScroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 0.75rem)); }
        }
        .proj-wrapper {
          animation: projectScroll ${animationDuration}s linear infinite;
          display: flex;
        }
        .proj-container:hover .proj-wrapper {
          animation-play-state: paused;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <section id='projects' className='mt-8 py-12 bg-gray-50'>
        <div className='container mx-auto px-4 md:px-8'>
          <h4 className='section-title text-center'>Recent Projects</h4>
          <p className='text-sm text-center text-gray-500 mt-4 max-w-xl mx-auto leading-6'>
            From concept to deployment — projects that showcase clean code, real-world problem solving,
            and end-to-end full-stack development.
          </p>
        </div>

        <div className='relative mt-10 mx-auto max-w-7xl'>
          <div className='proj-container overflow-hidden relative px-12'>

            {/* Left Arrow */}
            <button
              onClick={() => scroll('prev')}
              className='absolute left-1 top-1/2 -translate-y-1/2 z-10 bg-green-900 hover:bg-green-700 rounded-full p-2.5 shadow-lg transition'
              aria-label='Scroll Left'
            >
              <ArrowLeft />
            </button>

            {/* Cards */}
            <div ref={scrollRef} className='flex pb-4 no-scrollbar overflow-x-auto'>
              <div className='flex proj-wrapper gap-6'>
                {[...PROJECTS, ...PROJECTS].map((project, index) => (
                  <div
                    key={`${project.id}-${index}`}
                    className='min-w-[270px] max-w-[270px] bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col overflow-hidden border border-gray-100'
                  >
                    {/* Image / Preview / Illustration */}
                    <div className='relative h-44 overflow-hidden bg-gray-100'>
                      <CardImage project={project} />
                      {project.link !== '#' && (
                        <span className='absolute top-3 right-3 bg-green-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow z-10'>
                          Live
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className='flex flex-col flex-1 p-4 gap-3'>
                      <h3 className='text-sm font-bold text-gray-900 leading-tight'>{project.title}</h3>
                      <p className='text-xs text-gray-500 leading-5 flex-1'>{project.description}</p>

                      {/* Tags */}
                      <div className='flex flex-wrap gap-1.5'>
                        {project.tags.map(tag => (
                          <span key={tag} className='text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600'>
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className='flex items-center gap-3 pt-1 border-t border-gray-100'>
                        <a
                          href={project.github}
                          target='_blank'
                          rel='noopener noreferrer'
                          className='flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-black transition'
                        >
                          <FaGithub className='w-3.5 h-3.5' />
                          GitHub
                        </a>
                        {project.link !== '#' && (
                          <a
                            href={project.link}
                            target='_blank'
                            rel='noopener noreferrer'
                            className='flex items-center gap-1.5 text-xs font-medium text-green-700 hover:text-green-900 transition ml-auto'
                          >
                            <FaExternalLinkAlt className='w-3 h-3' />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Arrow */}
            <button
              onClick={() => scroll('next')}
              className='absolute right-1 top-1/2 -translate-y-1/2 z-10 bg-green-900 hover:bg-green-700 rounded-full p-2.5 shadow-lg transition'
              aria-label='Scroll Right'
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Project;
