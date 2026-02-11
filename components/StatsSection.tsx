
import React from 'react';
import { Coffee, Pizza, Beer, TrendingUp } from 'lucide-react';

const StatsSection: React.FC = () => {
  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div className="text-center group">
            <div className="mb-4 inline-flex p-4 bg-red-50 text-red-600 rounded-3xl group-hover:scale-110 transition-transform">
              <TrendingUp size={32} />
            </div>
            <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">∞</div>
            <p className="text-slate-500 font-black uppercase text-xs tracking-widest">Bottomless Fries Served</p>
          </div>

          <div className="text-center group">
            <div className="mb-4 inline-flex p-4 bg-yellow-50 text-yellow-600 rounded-3xl group-hover:scale-110 transition-transform">
              <Coffee size={32} />
            </div>
            <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">57+</div>
            <p className="text-slate-500 font-black uppercase text-xs tracking-widest">Years of Tradition</p>
          </div>

          <div className="text-center group">
            <div className="mb-4 inline-flex p-4 bg-blue-50 text-blue-600 rounded-3xl group-hover:scale-110 transition-transform">
              <Beer size={32} />
            </div>
            <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">25+</div>
            <p className="text-slate-500 font-black uppercase text-xs tracking-widest">Local Brews on Tap</p>
          </div>

          <div className="text-center group">
            <div className="mb-4 inline-flex p-4 bg-green-50 text-green-600 rounded-3xl group-hover:scale-110 transition-transform">
              <Pizza size={32} />
            </div>
            <div className="text-4xl md:text-5xl font-black text-slate-900 mb-2">1M+</div>
            <p className="text-slate-500 font-black uppercase text-xs tracking-widest">Gourmet Toppings</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StatsSection;
