import React, { useRef } from 'react';
import { PROJECTS } from './src/data';

const ArrowLeft = () => (
  <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" /></svg>
);
const ArrowRight = () => (
  <svg width="24" height="24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg>
);

const Project = () => {
  const scrollRef = useRef(null);
  const wrapperRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    
    const { scrollLeft, clientWidth } = scrollRef.current;
    const scrollAmount = clientWidth; // Scroll exactly one viewport width
    const singleLoopWidth = scrollRef.current.scrollWidth / 2;
    let newScrollLeft;
    
    if (direction === 'next') {
      newScrollLeft = scrollLeft + scrollAmount;
      
      // If we're at or near the end, wrap to beginning
      if (newScrollLeft >= singleLoopWidth - 100) {
        newScrollLeft = 0;
      }
    } else {
      newScrollLeft = scrollLeft - scrollAmount;
      
      // If we're at or near the start, wrap to end
      if (newScrollLeft <= 0) {
        newScrollLeft = singleLoopWidth - clientWidth;
      }
    }
    
    scrollRef.current.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth',
    });
  };

  // Animation duration based on number of projects available
  const animationDuration = PROJECTS.length * 7;

  return (
    <>
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 0.5rem));
          }
        }
        .scrolling-wrapper {
          animation: scroll ${animationDuration}s linear infinite;
          display: flex;
        }
        .scrolling-container:hover .scrolling-wrapper {
          animation-play-state: paused;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <section id='projects' className='mt-8 py-4 bg-gray-50'>
        <div className='container mx-auto px-2 sm:px-4 md:px-8 lg:px-10'>
          <h4 className='section-title text-center'>Recent Projects</h4>
          <p className='text-xs sm:text-sm text-center mt-4 leading-4'>From concept to development, these projects showcase my technical experience. I focus on clean code, performance, and user experience.</p>
        </div>
        <div className='relative mt-6 mx-auto max-w-7xl'>
          <div className='scrolling-container overflow-hidden relative px-10'>
            {/* Left Arrow that helps to move a side for projects */}
            <button
              onClick={() => scroll('prev')}
              className='absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-green-900 hover:bg-green-700 rounded-full p-2 shadow transition'
              aria-label='Scroll Left'
            >
              <ArrowLeft />
            </button>
            {/* Project Cards Row that contains project view with short description and tedchnology i have used on it.*/}
            <div
              ref={scrollRef}
              className='flex pb-4 no-scrollbar overflow-x-auto'
            >
              <div 
                ref={wrapperRef}
                className='flex scrolling-wrapper'
              >
                {[...PROJECTS, ...PROJECTS].map((project, index) => (
                  <div 
                    key={`${project.id}-${index}`} 
                    className='min-w-[220px] sm:min-w-[260px] md:min-w-[280px] max-w-xs bg-white p-2 sm:p-4 rounded-lg shadow-md flex flex-col mr-4 last:mr-0'
                  >
                    <img src={project.image} alt={project.title} className='w-full h-40 sm:h-48 md:h-52 object-cover rounded mb-2 sm:mb-4' />
                    <h3 className='text-base sm:text-lg font-semibold mb-1 sm:mb-2'>{project.title}</h3>
                    <p className='text-gray-600 text-xs sm:text-sm flex-1'>{project.description}</p>
                    <div className='mt-2 sm:mt-4 flex gap-2 sm:gap-4'>
                      <a href={project.link} target='_blank' rel='noopener noreferrer' className='text-blue-600 hover:underline text-xs sm:text-sm'></a>
                      <a href={project.github} target='_blank' rel='noopener noreferrer' className='text-gray-800 hover:underline text-xs sm:text-sm rounded-3xl-te'>GitHub</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right Arrow that helps to scroll a side for */}
            <button
              onClick={() => scroll('next')}
              className='absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-green-900 hover:bg-green-700 rounded-full p-2 shadow transition'
              aria-label='Scroll Right'
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default Project;