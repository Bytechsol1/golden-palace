
import React, { useState, useEffect } from 'react';
import { Menu, X, Wind, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        
        <div className="hidden lg:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.3em] text-jade">
          <a href="#menu" className="hover:text-vermillion transition-colors">Menu</a>
          <a href="#tradition" className="hover:text-vermillion transition-colors">Heritage</a>
        </div>

        <div className="flex flex-col items-center group cursor-pointer">
          <div className="flex items-center gap-2">
            <Wind size={20} className="text-vermillion group-hover:rotate-180 transition-transform duration-700" />
            <span className="font-serif text-2xl md:text-3xl text-jade font-medium tracking-tight">Golden Palace</span>
          </div>
          <span className="text-[7px] uppercase tracking-[0.6em] text-ochre font-black mt-1">Authentic Wasilla Kitchen</span>
        </div>

        <div className="hidden lg:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.3em] text-jade">
          <a href="#location" className="hover:text-vermillion transition-colors">Location</a>
          <a href="tel:9073764178" className="flex items-center gap-2 bg-vermillion text-white px-6 py-2.5 rounded-full hover:bg-jade transition-all shadow-md">
            <Phone size={12} /> (907) 376-4178
          </a>
        </div>

        <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden text-jade">
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-jade z-[110] transition-all duration-500 flex flex-col items-center justify-center space-y-12 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <button onClick={() => setMobileMenuOpen(false)} className="absolute top-8 right-8 text-white/40 hover:text-white">
          <X size={32} />
        </button>
        <span className="font-serif text-4xl text-white italic">The Palace Gateway</span>
        <div className="flex flex-col items-center space-y-8 font-semibold uppercase tracking-[0.3em] text-white/70 text-sm">
          <a href="#menu" onClick={() => setMobileMenuOpen(false)}>Treasures</a>
          <a href="#tradition" onClick={() => setMobileMenuOpen(false)}>Our Story</a>
          <a href="#location" onClick={() => setMobileMenuOpen(false)}>Find Us</a>
          <a href="#sage" className="text-vermillion" onClick={() => setMobileMenuOpen(false)}>Ask The Sage</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
