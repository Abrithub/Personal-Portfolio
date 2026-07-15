import React from 'react';
import { SOCIAL_LINKS } from './src/data';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-6">
          {SOCIAL_LINKS.map(social => {
            const IconComponent = social.icon;
            return (
              <a
                key={social.id}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-green-400 transition"
                title={social.name}
              >
                <IconComponent size={28} />
              </a>
            );
          })}
        </div>
        <p className="text-base text-gray-400">&copy; {currentYear} Abraham Berhanu. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
