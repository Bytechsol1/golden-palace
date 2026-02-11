
import React from 'react';
import { Instagram, Facebook, Mail, Wind } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-silk py-24 px-6 md:px-12 border-t border-jade/5 paper-texture">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16">
        <div className="col-span-2 space-y-10">
          <div className="flex items-center gap-3">
            <Wind size={32} className="text-vermillion" />
            <div className="flex flex-col">
              <span className="font-serif text-3xl text-jade font-medium">Golden Palace</span>
              <span className="text-[9px] uppercase tracking-[0.6em] text-ochre font-black">Wasilla Kitchen</span>
            </div>
          </div>
          <p className="text-jade/50 font-light text-lg leading-relaxed max-w-sm">
            Honoring tradition through every stir-fry, every roll, and every welcome. Wasilla's neighborhood kitchen for over a generation.
          </p>
          <div className="flex gap-6">
            {[Instagram, Facebook, Mail].map((Icon, i) => (
              <a key={i} href="#" className="w-10 h-10 border border-jade/5 rounded-full flex items-center justify-center text-jade/40 hover:text-vermillion hover:border-vermillion transition-all">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-jade">Palace Links</h4>
          <ul className="space-y-4 font-medium text-sm text-jade/50">
            <li><a href="#menu" className="hover:text-vermillion transition-colors">The Treasures</a></li>
            <li><a href="#tradition" className="hover:text-vermillion transition-colors">Our Heritage</a></li>
            <li><a href="#location" className="hover:text-vermillion transition-colors">Find Us</a></li>
            <li><a href="#sage" className="hover:text-vermillion transition-colors">Ask The Sage</a></li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="text-[9px] font-bold uppercase tracking-[0.4em] text-jade">Join the Story</h4>
          <p className="text-jade/50 font-light text-sm italic">Be the first to know of new treasures and seasonal specials.</p>
          <form className="flex flex-col gap-4">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="bg-white border border-jade/5 px-6 py-4 rounded-sm text-sm focus:outline-none focus:border-vermillion transition-all italic font-serif" 
            />
            <button className="bg-jade text-white py-4 rounded-sm font-bold uppercase text-[9px] tracking-[0.4em] hover:bg-vermillion transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-24 mt-24 border-t border-jade/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[8px] font-bold uppercase tracking-[0.5em] text-jade/20">
        <p>© 2024 Golden Palace Restaurant. Built for Wasilla.</p>
        <div className="flex gap-12">
          <a href="#" className="hover:text-vermillion transition-colors">Privacy</a>
          <a href="#" className="hover:text-vermillion transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
