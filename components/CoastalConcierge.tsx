
import React, { useState } from 'react';
import { Anchor, Sparkles, Send, Waves } from 'lucide-react';
import { getGlacierRecommendation } from '../geminiService';

const CoastalConcierge: React.FC = () => {
  const [craving, setCraving] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!craving.trim()) return;
    setLoading(true);
    const result = await getGlacierRecommendation(craving);
    setResponse(result || null);
    setLoading(false);
  };

  return (
    <section className="py-40 px-6 bg-sky-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_#ffffff_1px,_transparent_1px)] [background-size:60px_60px]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="inline-flex p-4 border border-white/20 rounded-3xl mb-10 text-white animate-pulse">
          <Anchor size={40} strokeWidth={1} />
        </div>
        <h2 className="text-5xl md:text-7xl font-retro text-white mb-6">Coastal <span className="text-sky-300">Concierge</span></h2>
        <p className="text-sky-200/60 font-black uppercase tracking-[0.4em] text-[10px] mb-20">AI Flavor Matching for your Spit Adventure</p>

        <div className="bg-white p-8 md:p-20 rounded-[4rem] shadow-2xl relative">
          <form onSubmit={handleAsk} className="relative mb-12">
            <input 
              type="text" 
              value={craving}
              onChange={(e) => setCraving(e.target.value)}
              placeholder="What are you in the mood for?"
              className="w-full bg-transparent border-b-2 border-sky-100 py-6 text-2xl text-slate-800 placeholder:text-slate-300 focus:outline-none focus:border-sky-500 transition-all font-bold italic"
            />
            <button 
              type="submit" 
              disabled={loading}
              className="absolute right-0 bottom-6 text-sky-500 hover:text-orange-500 transition-colors disabled:opacity-30"
            >
              <Send size={28} />
            </button>
          </form>

          {loading ? (
            <div className="flex flex-col items-center gap-6 py-12">
              <div className="w-16 h-16 border-4 border-sky-100 border-t-sky-500 rounded-full animate-spin"></div>
              <p className="text-[10px] font-black uppercase tracking-[0.5em] text-sky-500 animate-pulse">Firing Up The Grill...</p>
            </div>
          ) : response ? (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-1000">
               <div className="relative p-10 bg-sky-50 rounded-[3rem] border border-sky-100">
                  <Sparkles className="absolute -top-3 -left-3 text-orange-500" size={32} />
                  <p className="text-2xl text-slate-800 leading-relaxed font-bold italic">
                    "{response}"
                  </p>
               </div>
               <button 
                onClick={() => {setResponse(null); setCraving('');}} 
                className="mt-12 text-[10px] font-black uppercase tracking-[0.3em] text-slate-300 hover:text-sky-500 transition-colors"
               >
                 Try Another Combo
               </button>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-4">
              {['Classic Seafood', 'The Meaty Burger', 'Spicy Kick', 'Something Sweet'].map(hint => (
                <button 
                  key={hint}
                  onClick={() => setCraving(hint)}
                  className="px-6 py-3 border border-sky-100 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-sky-500 hover:text-sky-500 transition-all"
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

export default CoastalConcierge;
