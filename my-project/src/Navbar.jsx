import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ['home', 'shop', 'about', 'contact'];

  return (
    <nav className="absolute top-0 left-0 w-full z-50 flex items-center p-8 md:p-12 lg:pl-16 lg:pt-16">
      {/* Hamburger Icon for Mobile */}
      <div className="md:hidden mr-8">
        <button onClick={() => setIsOpen(true)} className="focus:outline-none">
          <img src="/images/icon-hamburger.svg" alt="menu" className="w-5 h-4" />
        </button>
      </div>

      {/* Logo */}
      <div className="flex-shrink-0">
        <h1 className="text-white text-3xl font-semibold lowercase tracking-tighter">room</h1>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex ml-14 space-x-8">
        {navLinks.map((link) => (
          <li key={link} className="relative group cursor-pointer">
            <span className="text-white font-medium lowercase transition-all duration-300">
              {link}
            </span>
            {/* Animated Underline */}
            <span className="absolute -bottom-2 left-1/2 w-0 h-[2px] bg-white transition-all duration-300 group-hover:w-1/2 group-hover:left-[25%]"></span>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div
          className={`bg-white w-full h-28 flex items-center px-8 transition-transform duration-300 transform ${
            isOpen ? 'translate-y-0' : '-translate-y-full'
          }`}
          onClick={(e) => e.stopPropagation()} // منع إغلاق القائمة عند الضغط داخلها
        >
          <button onClick={() => setIsOpen(false)} className="mr-auto">
            <img src="/images/icon-close.svg" alt="close" />
          </button>
          
          <ul className="flex space-x-6 items-center">
            {navLinks.map((link) => (
              <li key={link} className="text-black font-bold lowercase hover:opacity-50">
                {link}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;