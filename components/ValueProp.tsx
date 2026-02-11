import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';

const ValueProp: React.FC = () => {
  return (
    <section className="relative py-32 bg-ink text-silk overflow-hidden" id="about">
      {/* Background Texture & Grain */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/stardust.png")' }}></div>
      
      {/* Abstract Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-jade/10 -skew-x-12 transform origin-top-right"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-vermillion/5 rounded-full blur-[100px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Text Content */}
          <div className="space-y-10">
            <div className="inline-flex items-center gap-3 border-l-2 border-vermillion pl-4">
              <span className="text-vermillion font-bold tracking-[0.3em] uppercase text-xs">The Wasilla Gateway</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-serif leading-[0.9] text-silk">
              Palace of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-vermillion to-ochre italic">
                Flavors.
              </span>
            </h2>

            <p className="text-silk/70 text-lg leading-relaxed max-w-lg font-light border-l border-white/10 pl-6">
              Since opening our doors on Parks Hwy, Golden Palace has been the heartbeat of Wasilla's culinary scene. We believe in the power of tradition, high-heat wok cooking, and making luxury flavors accessible to all.
            </p>

            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-serif text-ochre italic">$1.00</span>
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-silk/50 mt-1">Famous Spring Rolls</div>
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-serif text-ochre italic">Fresh</span>
                  <Flame size={20} className="text-vermillion animate-pulse" />
                </div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-silk/50 mt-1">Daily Wok Fired</div>
              </div>
            </div>

            <div className="pt-4">
              <a href="#menu" 
                 className="group inline-flex items-center gap-3 bg-vermillion text-white px-8 py-4 font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-white hover:text-ink transition-all duration-300 transform hover:translate-x-2">
                Order Online
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Image Composition */}
          <div className="relative">
            {/* Border frame */}
            <div className="absolute -inset-4 border-2 border-vermillion/20 z-0 translate-x-4 translate-y-4"></div>
            
            <div className="relative z-10 bg-ink aspect-[4/5] overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-60 z-20"></div>
              <img 
                src="https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=2029&auto=format&fit=crop" 
                alt="Wok Cooking Action" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 hover:opacity-100"
              />
              
              {/* Floating text on image */}
              <div className="absolute bottom-8 left-8 z-30">
                 <p className="text-silk font-serif text-2xl italic">"Wok Hei"</p>
                 <p className="text-vermillion text-xs uppercase tracking-widest font-bold mt-1">The Breath of the Wok</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ValueProp;
