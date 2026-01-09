import React, { useState, useEffect } from 'react';
import { AppleIcon } from './Icons';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: '사과', href: '#home' },
  { label: '이야기', href: '#about' },
  { label: '연락처', href: '#contact' },
];

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Find the main scroll container
      const container = document.getElementById('main-container');
      if (container) {
        setScrolled(container.scrollTop > 50);
      }
    };

    const container = document.getElementById('main-container');
    container?.addEventListener('scroll', handleScroll);
    return () => container?.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a 
          href="#home" 
          onClick={(e) => scrollToSection(e, '#home')}
          className={`flex items-center gap-2 font-bold text-2xl transition-colors ${
            scrolled ? 'text-apple-red' : 'text-white'
          }`}
        >
          <AppleIcon className="w-8 h-8" />
          <span>APPLE.</span>
        </a>

        <ul className="flex gap-8">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`text-sm font-semibold tracking-wide uppercase transition-colors hover:text-apple-red ${
                  scrolled ? 'text-gray-800' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;