import React from 'react';
import { ABOUT_ME, SOCIAL_LINKS } from './src/data';

const AboutMe = () => {
  // Social media brand colors
  const socialColors = {
    'GitHub': 'text-gray-800 hover:text-gray-900',
    'Twitter': 'text-blue-400 hover:text-blue-500',
    'LinkedIn': 'text-blue-600 hover:text-blue-700',
    'Facebook': 'text-blue-600 hover:text-blue-700',
    'Instagram': 'text-pink-500 hover:text-pink-600',
    'WhatsApp': 'text-green-500 hover:text-green-600',
    'Email': 'text-red-500 hover:text-red-600',
    'Telegram': 'text-blue-500 hover:text-blue-600'
  };

  return (
    <section id='about' className='continaier mx-auto px-8 py-16'>
      <h4 className='section-title block lg:hidden text-left mb-16'>About Me</h4>
      <div className='flex flex-col lg:flex-row gap-16 items-start justify-between'>
        <div >
          <img className='w-100 h-150 ml-40' src='src\images\abr.jpg'></img>
        </div>
        <div className='flex-1'>
          <h4 className='hidden lg:block w-[200px] section-title text-left'>
            About Me
          </h4>
          <p className='text-sm text-justify leading-6 whitespace-pre-line mt-4 '>{ABOUT_ME.content}</p>

          {/* Social Media Icons */}
          <div className='flex gap-4 mt-8'>
            {SOCIAL_LINKS.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.id}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${socialColors[social.name]} transition-colors duration-300 p-2 rounded-full hover:bg-gray-100`}
                  title={social.name}
                >
                  <IconComponent size={24} />
                </a>
              );
            })}
          </div>
        </div>

        <div className='flex flex-col gap-4 mt-8'>

        </div>
        <div id='social media icons' className='flex gap-4 mt-8'>  
          <div className=''></div>

        </div>
      </div>
    </section>
  );
}

export default AboutMe;
