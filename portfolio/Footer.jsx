import React from 'react';
import { SOCIAL_LINKS } from './src/data';
import { FaGithub, FaLinkedin, FaTelegram, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: '1px solid var(--line)',
      padding: '22px 0',
      background: 'var(--bg)'
    }}>
      <div className='container'>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          fontSize: '12px',
          color: 'var(--mu)'
        }}>
          {/* Left: Logo + Name */}
          <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
            <span style={{color: 'var(--ac)', fontSize: '18px', fontWeight: '700'}}>{'</>'}</span>
            <span style={{fontWeight: '600', color: 'var(--tx)'}}>Abraham Berhanu</span>
          </div>

          {/* Center: Info */}
          <div style={{display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center'}}>
            <span>Full-Stack Developer</span>
            <span>·</span>
            <span>Addis Ababa, Ethiopia</span>
            <span>·</span>
            <span>Remote</span>
          </div>

          {/* Right: Copyright + Social Icons */}
          <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
            <span>© {currentYear} Abraham Berhanu. All rights reserved.</span>
            
            <div style={{display: 'flex', gap: '10px'}}>
              <a href='https://github.com/Abrithub' target='_blank' rel='noopener noreferrer' style={{color: 'var(--mu)', transition: 'color 0.2s'}} className='footer-social'>
                <FaGithub size={16} />
              </a>
              <a href='https://www.linkedin.com/in/abraham-berhanu-7b4a883158' target='_blank' rel='noopener noreferrer' style={{color: 'var(--mu)', transition: 'color 0.2s'}} className='footer-social'>
                <FaLinkedin size={16} />
              </a>
              <a href='https://twitter.com/yourusername' target='_blank' rel='noopener noreferrer' style={{color: 'var(--mu)', transition: 'color 0.2s'}} className='footer-social'>
                <FaXTwitter size={16} />
              </a>
              <a href='https://t.me/ForBetterment' target='_blank' rel='noopener noreferrer' style={{color: 'var(--mu)', transition: 'color 0.2s'}} className='footer-social'>
                <FaTelegram size={16} />
              </a>
              <a href='https://wa.me/251965485715' target='_blank' rel='noopener noreferrer' style={{color: 'var(--mu)', transition: 'color 0.2s'}} className='footer-social'>
                <FaWhatsapp size={16} />
              </a>
              <a href='mailto:abbetterment@gmail.com' style={{color: 'var(--mu)', transition: 'color 0.2s'}} className='footer-social'>
                <FaEnvelope size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-social:hover {
          color: var(--ac);
        }
        @media (max-width: 768px) {
          footer > div > div {
            flex-direction: column;
            text-align: center;
          }
        }
        
        /* Mobile-only fixes (below 640px) */
        @media (max-width: 640px) {
          footer > div > div {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 12px !important;
          }
          
          /* Stack: logo, then role+location (no dangling dots), then social, then copyright */
          footer > div > div > div:nth-child(2) {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 8px;
          }
          
          /* Hide middle dots that cause dangling */
          footer > div > div > div:nth-child(2) > span:nth-child(2),
          footer > div > div > div:nth-child(2) > span:nth-child(4) {
            display: none;
          }
          
          /* Copyright + social section */
          footer > div > div > div:last-child {
            flex-direction: column-reverse !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
