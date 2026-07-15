import React, { useState } from 'react';
import { TiThMenu } from "react-icons/ti";
import { IoMdClose } from "react-icons/io";

const scrollToContact = () => {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const openMenu  = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  const handleNavClick = (id) => {
    closeMenu();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <>
      {/* Main Navbar */}
      <div className='fixed top-0 left-0 w-full z-30 h-[80px] flex justify-between items-center px-4 py-0 bg-white shadow-md'>

        {/* Logo — clicks back to home */}
        <div className='flex items-center ml-2'>
          <img
            className='h-20 w-36 cursor-pointer'
            src='src/images/logo-transparent-svg.svg'
            alt='Logo'
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              closeMenu();
            }}
          />
        </div>

        {/* Desktop Navigation */}
        <div className='hidden md:flex justify-center flex-1'>
          <ul className='flex gap-[15px]'>
            <li><a href='#home'     className='px-2 py-1 hover:text-blue-500 transition-colors'>Home</a></li>
            <li><a href='#skills'   className='px-2 py-1 hover:text-blue-500 transition-colors'>Skills</a></li>
            <li><a href='#about'    className='px-2 py-1 hover:text-blue-500 transition-colors'>About Me</a></li>
            <li><a href='#projects' className='px-2 py-1 hover:text-blue-500 transition-colors'>Projects</a></li>
            <li><a href='#contact'  className='px-2 py-1 hover:text-blue-500 transition-colors'>Contact</a></li>
          </ul>
        </div>

        {/* Desktop Let's Talk Button */}
        <button
          onClick={scrollToContact}
          className='hidden md:block mr-4 px-5 py-2 bg-blue-500 text-white rounded-md border border-blue-500 hover:bg-white hover:text-black hover:border-black transition-colors duration-300 cursor-pointer'
        >
          Let's Talk
        </button>

        {/* Mobile Menu Button */}
        {!isMenuOpen && (
          <button
            className='md:hidden p-2 text-3xl text-gray-700 focus:outline-none'
            onClick={openMenu}
            aria-label="Open menu"
          >
            <TiThMenu />
          </button>
        )}
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className='md:hidden fixed inset-0 bg-white z-40 pt-[80px] px-4'>
          <button
            className='absolute top-4 right-4 p-2 text-3xl text-gray-700 focus:outline-none'
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <IoMdClose />
          </button>

          <div className='flex flex-col space-y-4 py-4'>
            <a href='#home'     onClick={() => handleNavClick('home')}     className='py-3 px-4 text-lg hover:bg-gray-100 rounded-md transition-colors'>Home</a>
            <a href='#skills'   onClick={() => handleNavClick('skills')}   className='py-3 px-4 text-lg hover:bg-gray-100 rounded-md transition-colors'>Skills</a>
            <a href='#about'    onClick={() => handleNavClick('about')}    className='py-3 px-4 text-lg hover:bg-gray-100 rounded-md transition-colors'>About Me</a>
            <a href='#projects' onClick={() => handleNavClick('projects')} className='py-3 px-4 text-lg hover:bg-gray-100 rounded-md transition-colors'>Projects</a>
            <a href='#contact'  onClick={() => handleNavClick('contact')}  className='py-3 px-4 text-lg hover:bg-gray-100 rounded-md transition-colors'>Contact</a>
            <button
              onClick={scrollToContact}
              className='mt-4 px-4 py-3 bg-blue-500 text-white rounded-md border hover:bg-white hover:text-black hover:border-black transition-colors duration-300'
            >
              Let's Talk
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
