import React, { useState, useEffect } from 'react';
import { TiThMenu } from "react-icons/ti";
import { IoMdClose } from "react-icons/io";

const scrollToContact = () => {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');
  const [theme, setTheme] = useState(() => {
    // Check localStorage or default to 'dark'
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'dark';
  });

  // Apply theme on mount
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, []);

  const openMenu  = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  };

  const handleNavClick = (id) => {
    setActiveLink(id);
    closeMenu();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Services' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <style jsx>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 60px;
          background: rgba(6, 20, 15, 0.88);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--line);
          z-index: 1000;
          display: flex;
          align-items: center;
        }
        [data-theme="light"] .navbar {
          background: rgba(255, 255, 255, 0.92);
          box-shadow: 0 1px 3px rgba(10, 29, 22, 0.08);
        }
        .nav-container {
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 24px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          text-decoration: none;
        }
        .logo-icon {
          color: var(--ac);
          font-size: 22px;
          font-weight: 700;
        }
        .logo-text {
          color: var(--tx);
          font-size: 14px;
          font-weight: 600;
        }
        .nav-links {
          display: flex;
          gap: 28px;
          align-items: center;
        }
        .nav-link {
          color: var(--mu);
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          position: relative;
          transition: color 0.2s;
        }
        .nav-link:hover {
          color: var(--ac);
        }
        .nav-link.active {
          color: var(--ac);
        }
        .nav-link.active::after {
          content: '';
          position: absolute;
          bottom: -6px;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--ac);
        }
        .hire-btn {
          background: transparent;
          color: var(--ac);
          border: 1px solid var(--ac);
          border-radius: 999px;
          padding: 7px 16px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }
        .hire-btn:hover {
          background: rgba(25, 213, 138, 0.1);
        }
        .theme-toggle {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: transparent;
          border: 1px solid var(--line);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          margin-left: 12px;
          transition: all 0.2s;
        }
        .theme-toggle:hover {
          border-color: var(--ac);
          background: rgba(25, 213, 138, 0.05);
        }
        @media (max-width: 1020px) {
          .nav-links {
            display: none !important;
          }
          .hire-btn {
            display: none !important;
          }
        }
        .mobile-menu-btn {
          display: none;
        }
        @media (max-width: 1020px) {
          .mobile-menu-btn {
            display: block;
            background: none;
            border: none;
            color: var(--ac);
            font-size: 24px;
            cursor: pointer;
            margin-left: 12px;
          }
        }
      `}</style>

      {/* Main Navbar */}
      <div className='navbar'>
        <div className='nav-container'>
          {/* Logo */}
          <a 
            href='#home'
            className='logo'
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              closeMenu();
            }}
          >
            <img 
              src='/images/logo-transparent-svg.svg' 
              alt='abbran logo' 
              style={{
                height: '44px', 
                width: 'auto', 
                filter: theme === 'dark' ? 'brightness(0) invert(1)' : 'none'
              }}
            />
          </a>

          {/* Desktop Navigation */}
          <div className='nav-links'>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${activeLink === link.id ? 'active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Side */}
          <div style={{display: 'flex', alignItems: 'center'}}>
            <button
              onClick={scrollToContact}
              className='hire-btn'
            >
              Hire Me
            </button>
            <button className='theme-toggle' title='Toggle theme' onClick={toggleTheme}>
              <span style={{fontSize: '16px'}}>{theme === 'dark' ? '☀' : '☾'}</span>
            </button>

            {/* Mobile Menu Button */}
            {!isMenuOpen && (
              <button
                className='mobile-menu-btn'
                onClick={openMenu}
                aria-label="Open menu"
              >
                <TiThMenu />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'var(--bg)',
          zIndex: 1100,
          paddingTop: '80px',
          paddingLeft: '24px',
          paddingRight: '24px'
        }}>
          <button
            style={{
              position: 'absolute',
              top: '12px',
              right: '24px',
              background: 'none',
              border: 'none',
              color: 'var(--ac)',
              fontSize: '28px',
              cursor: 'pointer'
            }}
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <IoMdClose />
          </button>

          <div style={{display: 'flex', flexDirection: 'column', gap: '16px', paddingTop: '16px'}}>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                style={{
                  padding: '12px 16px',
                  fontSize: '16px',
                  color: activeLink === link.id ? 'var(--ac)' : 'var(--mu)',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  transition: 'all 0.2s'
                }}
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={scrollToContact}
              style={{
                marginTop: '16px',
                padding: '12px 16px',
                background: 'var(--ac)',
                color: 'var(--onac)',
                border: 'none',
                borderRadius: '999px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Hire Me
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
