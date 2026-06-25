import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Expertise', path: '/expertise' },
    { name: 'Packages', path: '/packages' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-[100] px-12 md:px-20 py-8 flex justify-between items-center mix-blend-difference pointer-events-none">
      
      {/* Logo */}
      <Link to="/" className="text-2xl font-bold tracking-tighter uppercase text-white pointer-events-auto hover:opacity-70 transition-opacity">
        DESIGN ALLY
      </Link>
      
      {/* Horizontal Menu with Underline Reveal */}
      <nav className="hidden md:flex gap-10 pointer-events-auto">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className="relative group uppercase text-sm tracking-[0.2em] py-2"
          >
            <span className={location.pathname === item.path ? 'opacity-100' : 'opacity-70 group-hover:opacity-100 transition-opacity'}>
              {item.name}
            </span>
            
            {/* Underline Reveal Animation */}
            <span className={`absolute bottom-0 left-0 w-0 h-[1px] bg-white transition-all duration-500 ease-out group-hover:w-full ${location.pathname === item.path ? 'w-full' : ''}`} />
          </Link>
        ))}
      </nav>
    </header>
  );
}