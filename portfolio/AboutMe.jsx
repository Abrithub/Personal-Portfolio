import React from 'react';
import { ABOUT_ME, SOCIAL_LINKS } from './src/data';

const AboutMe = () => {
  const socialColors = {
    'GitHub':    'text-gray-800 hover:text-gray-900',
    'Twitter':   'text-blue-400 hover:text-blue-500',
    'LinkedIn':  'text-blue-600 hover:text-blue-700',
    'Instagram': 'text-pink-500 hover:text-pink-600',
    'WhatsApp':  'text-green-500 hover:text-green-600',
    'Email':     'text-red-500 hover:text-red-600',
    'Telegram':  'text-blue-500 hover:text-blue-600',
  };

  return (
    <section id='about' className='container mx-auto px-4 md:px-8 py-16'>
      <div className='flex flex-col lg:flex-row gap-10 lg:gap-16 items-center lg:items-start justify-between'>

        {/* Photo */}
        <div className='flex-shrink-0 flex justify-center w-full lg:w-auto'>
          <img
            className='w-48 h-60 sm:w-64 sm:h-80 lg:w-80 lg:h-96 object-cover rounded-2xl shadow-lg'
            src='/images/abr.jpg'
            alt='Abraham Berhanu'
          />
        </div>

        {/* Content */}
        <div className='flex-1 text-center lg:text-left'>
          <h4 className='section-title text-center mb-4'>About Me</h4>
          <p className='text-sm leading-7 whitespace-pre-line text-gray-700'>{ABOUT_ME.content}</p>

          {/* Social Icons */}
          <div className='flex flex-wrap justify-center lg:justify-start gap-3 mt-8'>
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
      </div>
    </section>
  );
};

export default AboutMe;
