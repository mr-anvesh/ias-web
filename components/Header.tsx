"use client"; // Add this directive at the top of the file

// Remove unused Link import or use it in your component
// If you're not using Link, remove it from imports
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12", 
        scrolled ? "py-2 bg-black/80 backdrop-blur-sm" : "py-6 bg-transparent"
      )}
    >
      <nav className="flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="text-white font-bold text-xl">
            IAS
          </Link>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/" className="text-white hover:text-gray-300 transition-colors">
            Home
          </Link>
          <Link href="/programs" className="text-white hover:text-gray-300 transition-colors">
            Programs
          </Link>
          <Link href="/visits" className="text-white hover:text-gray-300 transition-colors">
            Visits
          </Link>
          <Link href="/test" className="text-white hover:text-gray-300 transition-colors">
            Test
          </Link>
        </div>

        <div className="md:hidden">
          <button className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
