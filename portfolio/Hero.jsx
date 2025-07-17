import React from 'react';
import { ImHtmlFive } from "react-icons/im";
import { IoLogoCss3 } from "react-icons/io5";
import { FaJs } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { TbBrandTailwind } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { STATS } from './src/data';

const Hero = () => {
  // Function to handle resume download
  const handleDownloadResume = () => {
    // Path to your resume file in the public folder
    const resumeUrl = "/abraham berhanu's cv.pdf";
    
    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = resumeUrl;
    
    // Set the download attribute with the desired file name
    link.download = 'Abraham_Berhanu_Resume.pdf';
    
    // Append to the body, click it, and then remove it
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id='home' className='container mx-auto px-8'>
      <div className='flex flex-col lg:flex-row gap-14 items-center justify-between mt-[80px]'>
        <div className='order-2 lg:order-1 text-center lg:text-left mt-16 lg:mt-0'>
          <h3 className='text-xl lg:text-2xl font-medium text-black '>👋 Hello, I'm Abraham Berhanu </h3>
          <h1 className='w-full lg:w-[480px] text-4xl lg:text-5xl text-green-900 font-bold  mt-3 mb-3'>Building scalable and user Centric Web Apps</h1>
          <p className='w-full lg:w-[500px] text-sm lg:text-base mt-4'>I'm passionate Frontend Developer crafting responsive, accessible and dynamic web experiences using React.Js, and TailwindCSS.</p>
          <div className='flex justify-center lg:justify-start gap-4 md:gap-8 mt-6 '>
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className='flex-1 md:flex-none action-btn-outline btn-scale-outine'
            >
              View My work
            </button>
            <button 
              onClick={handleDownloadResume}
              className='action-btn btn-scale-outine'
            >
              Download Resume
            </button>
          </div>
          {/* Stats Section */}
          <div className='flex justify-center lg:justify-start gap-8 md:gap-16 mt-8'>
            {STATS.map((stat) => (
              <div key={stat.id} className='text-center'>
                <p className='text-3xl font-bold text-green-900'>{stat.count}</p>
                <p className='text-gray-600 text-sm'>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className='w-[300px] md:w-[370px] h-[420px] rounded-4xl relative order-1 lg:order-2 overflow-visible'>
        {/*   image for hero section */}
          <img
            className='w-full h-full object-cover rounded-2xl'
            src='src/images/photo_2025-06-22_23-58-53.jpg'
            alt='Abraham Berhanu'
            style={{
              objectPosition: 'center 30%',
            }}
          />
          {/* Left side icons - positioned at very bottom */}
          <div className='absolute -left-8 -bottom-1 transform rotate-12'>
            <ImHtmlFive className='h-9 w-9 text-orange-500' />
          </div>
          <div className='absolute left-2 -bottom-0 transform -rotate-6'>
            <IoLogoCss3 className='h-9 w-9 text-blue-500' />
          </div>
          <div className='absolute left-10 -bottom-6 transform rotate-0'>
            <FaJs className='h-9 w-9 text-yellow-400' />
          </div>
          {/* Right side icons - positioned at very bottom */}
          <div className='absolute -right-8 -bottom-1 transform rotate-12'>
            <FaReact className='h-9 w-9 text-blue-400 animate-spin-slow' />
          </div>
          <div className='absolute right-2 -bottom-0 transform rotate-6'>
            <VscVscode className='h-9 w-9 text-blue-600' />
          </div>
          <div className='absolute right-8 -bottom-6 transform rotate-0'>
            <TbBrandTailwind className='h-9 w-9 text-cyan-400' />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;