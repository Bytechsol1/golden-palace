
import React from 'react';
import { Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-silk paper-texture pt-20">
      {/* Decorative Light Glows */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-vermillion/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-ochre/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-16">
        <div className="relative z-10 space-y-8 animate-up">
          <div className="inline-flex items-center gap-3 bg-white px-4 py-1.5 rounded-full border border-jade/5 shadow-sm">
            <Sparkles size={14} className="text-ochre" />
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-jade/60">Wasilla's Warmest Welcome</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-serif text-jade leading-[1.1] font-medium">
            Flavors <br />
            <span className="italic text-vermillion">Carved by </span> <br />
            Tradition.
          </h1>
          
          <p className="text-jade/70 text-lg md:text-xl font-light tracking-wide max-w-lg leading-relaxed">
            Experience the artisanal heat of our wok-fired kitchen. From our $1 legendary spring rolls to the boldest pepper steak in Alaska.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 pt-4">
            <a href="#menu" className="w-full sm:w-auto bg-vermillion text-white px-10 py-4 font-bold uppercase text-[10px] tracking-[0.3em] transition-all rounded-sm hover:bg-jade shadow-lg">
              Explore Menu
            </a>
            <a href="#sage" className="w-full sm:w-auto border border-jade/10 text-jade/40 px-10 py-4 font-bold uppercase text-[10px] tracking-[0.3em] transition-all rounded-sm hover:border-vermillion hover:text-vermillion">
              Consult The Sage
            </a>
          </div>
        </div>

        <div className="relative animate-up delay-200">
          <div className="absolute -inset-4 border border-jade/5 rounded-full rotate-6"></div>
          <div className="relative aspect-square rounded-full overflow-hidden border-[12px] border-white shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=2070&auto=format&fit=crop" 
              alt="Artisanal Chinese Dish" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-white p-6 rounded-2xl shadow-xl border border-jade/5 max-w-[180px]">
            <span className="text-[8px] font-bold uppercase tracking-[0.2em] text-ochre block mb-1">Famous Favorite</span>
            <p className="font-serif text-jade text-lg leading-tight">Hand-Rolled Spring Rolls</p>
            <p className="text-vermillion font-bold mt-2">$1.00</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
