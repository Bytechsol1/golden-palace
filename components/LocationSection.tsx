
import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

const LocationSection: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-white" id="location">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-12">
          <div className="space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-vermillion">On The Parks Hwy</span>
            <h2 className="text-5xl font-serif text-jade leading-tight font-medium">Find Your Way <br /><span className="italic">To The Palace</span></h2>
            <p className="text-jade/60 font-light text-lg leading-relaxed max-w-md italic">
              A haven of authentic flavors conveniently located for Wasilla's busy days and cozy nights.
            </p>
          </div>

          <div className="space-y-10">
            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 bg-silk text-vermillion rounded-full flex items-center justify-center shrink-0 border border-jade/5">
                <MapPin size={18} />
              </div>
              <div>
                <h3 className="font-bold text-[9px] uppercase tracking-[0.2em] text-jade/30 mb-2">Sanctuary Address</h3>
                <p className="text-lg font-medium text-jade">551 W Parks Hwy, Wasilla, AK 99654</p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="w-10 h-10 bg-silk text-vermillion rounded-full flex items-center justify-center shrink-0 border border-jade/5">
                <Clock size={18} />
              </div>
              <div>
                <h3 className="font-bold text-[9px] uppercase tracking-[0.2em] text-jade/30 mb-2">Kitchen Hours</h3>
                <p className="text-lg font-medium text-jade">Open Daily for Dine-In & Takeout</p>
                <p className="text-sm text-jade/40">Contact us for current seasonal hours.</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <a href="https://www.google.com/maps/dir/?api=1&destination=551+W+Parks+Hwy+Wasilla+AK+99654" target="_blank" className="bg-jade text-white px-10 py-4 rounded-sm font-bold uppercase text-[9px] tracking-[0.2em] shadow-lg hover:bg-vermillion transition-all flex items-center gap-3">
                <Navigation size={12} /> Directions
              </a>
              <a href="tel:9073764178" className="bg-silk border border-jade/5 text-jade px-10 py-4 rounded-sm font-bold uppercase text-[9px] tracking-[0.2em] hover:bg-white transition-all flex items-center gap-3">
                <Phone size={12} /> (907) 376-4178
              </a>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -top-6 -right-6 w-32 h-32 border-r border-t border-ochre opacity-20"></div>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop" 
              className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000" 
              alt="Golden Palace Atmosphere"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-jade/60 to-transparent"></div>
            <div className="absolute bottom-10 left-10 text-white">
               <h4 className="font-serif text-3xl mb-2 italic">Wasilla Heritage</h4>
               <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">Neighborhood Favorite Since Day One</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
