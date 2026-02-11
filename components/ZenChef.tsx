
import React, { useState } from 'react';
import { Sparkles, Send, Coffee, Wind } from 'lucide-react';
import { getZenRecommendation } from '../geminiService';

const ZenChef: React.FC = () => {
  const [vibe, setVibe] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vibe.trim()) return;
    setLoading(true);
    const result = await getZenRecommendation(vibe);
    setResponse(result || null);
    setLoading(false);
  };

  return (
    <section className="py-40 px-8 bg-emerald-950 relative overflow-hidden" id="zen-chef">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_#ffffff_1px,_transparent_1px)] [background-size:40px_40px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="inline-flex p-4 border border-white/10 rounded-full mb-10 text-white">
          <Wind className="animate-pulse" size={32} strokeWidth={1} />
        </div>
        <h2 className="text-5xl md:text-7xl font-serif italic text-white mb-6">The <span className="text-emerald-400">Zen Chef</span></h2>
        <p className="text-white/40 font-light uppercase tracking-[0.4em] text-[10px] mb-20">Artificially Intelligent, Spiritually Curated</p>

        <div className="bg-white/5 backdrop-blur-xl p-10 md:p-20 rounded-[3rem] border border-white/10 zen-shadow">
          <form onSubmit={handleConsult} className="relative mb-12">
            <input 
              type="text" 
              value={vibe}
              onChange={(e) => setVibe(e.target.value)}
              placeholder="Describe your current energy (e.g., 'Adventurous & Bold')"
              className="w-full bg-transparent border-b border-white/20 py-6 text-2xl text-white placeholder:text-white/20 focus:outline-none focus:border-emerald-400 transition-all italic font-serif"
            />
            <button 
              type="submit" 
              disabled={loading}
              className="absolute right-0 bottom-6 text-emerald-400 hover:text-white transition-colors disabled:opacity-30"
            >
              <Send size={24} />
            </button>
          </form>

          {loading ? (
            <div className="flex flex-col items-center gap-6 py-12">
              <div className="w-12 h-12 border border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin"></div>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-emerald-400 animate-pulse">Consulting the Kitchen</p>
            </div>
          ) : response ? (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
               <div className="relative p-10 bg-emerald-900/30 rounded-2xl border border-emerald-400/10">
                  <Sparkles className="absolute -top-3 -left-3 text-emerald-400" size={24} />
                  <p className="text-2xl text-white/90 leading-relaxed font-serif italic">
                    "{response}"
                  </p>
               </div>
               <button 
                onClick={() => {setResponse(null); setVibe('');}} 
                className="mt-12 text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 hover:text-emerald-400 transition-colors"
               >
                 New Discovery
               </button>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-4">
              {['Spicy Mood', 'Rainy Day Zen', 'Celebration', 'Light & Fresh'].map(hint => (
                <button 
                  key={hint}
                  onClick={() => setVibe(hint)}
                  className="px-6 py-2 border border-white/10 rounded-full text-[9px] font-bold uppercase tracking-widest text-white/40 hover:border-emerald-400 hover:text-emerald-400 transition-all"
                >
                  {hint}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ZenChef;
