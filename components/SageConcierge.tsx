
import React, { useState } from 'react';
import { Sparkles, Send, Leaf } from 'lucide-react';
import { getGoldenSageRecommendation } from '../geminiService';

const SageConcierge: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    const result = await getGoldenSageRecommendation(input);
    setResponse(result || null);
    setLoading(false);
  };

  return (
    <section className="py-40 px-6 bg-jade relative overflow-hidden" id="sage">
      {/* Subtle Ornaments */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="45" stroke="white" strokeWidth="0.5" strokeDasharray="4 4" />
          <circle cx="50" cy="50" r="30" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <div className="mb-16 space-y-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-white/5 border border-white/10 rounded-full mb-4">
            <Leaf className="text-vermillion" size={24} strokeWidth={1.5} />
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-white">Ask The <span className="italic text-vermillion">Sage</span></h2>
          <p className="text-white/40 font-bold tracking-[0.3em] text-[10px] uppercase italic">Wisdom from the Palace Kitchens</p>
        </div>

        <div className="bg-silk p-8 md:p-16 rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] relative">
          <form onSubmit={handleAsk} className="relative mb-12">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What path shall your taste take today?"
              className="w-full bg-transparent border-b border-jade/10 px-4 py-6 text-xl md:text-2xl text-jade focus:outline-none focus:border-vermillion transition-all italic font-serif placeholder:text-jade/20"
            />
            <button 
              type="submit" 
              disabled={loading}
              className="absolute right-0 bottom-6 text-vermillion hover:text-jade transition-colors disabled:opacity-30"
            >
              <Send size={24} />
            </button>
          </form>

          {loading ? (
            <div className="flex flex-col items-center gap-6 py-12">
              <div className="w-10 h-10 border-2 border-vermillion border-t-transparent rounded-full animate-spin"></div>
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-jade/40">The Sage Meditates...</p>
            </div>
          ) : response ? (
            <div className="animate-up">
               <div className="relative p-8 md:p-12 bg-white rounded-2xl border border-jade/5 italic">
                  <Sparkles className="absolute -top-3 -right-3 text-ochre" size={24} />
                  <p className="text-xl md:text-2xl text-jade leading-relaxed font-serif">
                    "{response}"
                  </p>
               </div>
               <button 
                onClick={() => {setResponse(null); setInput('');}} 
                className="mt-12 text-[9px] font-bold uppercase tracking-[0.4em] text-jade/30 hover:text-vermillion transition-colors"
               >
                 Seek New Counsel
               </button>
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-3">
              {['A Spicy Legend', 'Something Comforting', 'The $1 Treasure', 'Chef\'s Wisdom'].map(hint => (
                <button 
                  key={hint}
                  onClick={() => setInput(hint)}
                  className="px-6 py-2 border border-jade/5 rounded-full text-[9px] font-bold uppercase tracking-widest text-jade/40 hover:bg-jade hover:text-white transition-all"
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

export default SageConcierge;
