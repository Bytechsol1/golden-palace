
import React, { useState } from 'react';
import { nameMyBurger } from '../geminiService';
import { ChefHat, Sparkles, RotateCcw, Flame } from 'lucide-react';

const OPTIONS = {
  protein: ['Beef', 'Grilled Chicken', 'Crispy Chicken', 'Veggie Patty'],
  cheese: ['Cheddar', 'Swiss', 'Pepper Jack', 'Provolone'],
  wildcard: ['Candied Bacon', 'Fried Egg', 'Grilled Pineapple', 'Avocado', 'Jalapeños']
};

const BurgerLab: React.FC = () => {
  const [selected, setSelected] = useState({ protein: '', cheese: '', wildcard: '' });
  const [result, setResult] = useState<{name: string, note: string} | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!selected.protein || !selected.cheese) return;
    setLoading(true);
    const data = await nameMyBurger([selected.protein, selected.cheese, selected.wildcard]);
    setResult(data);
    setLoading(false);
  };

  const reset = () => {
    setSelected({ protein: '', cheese: '', wildcard: '' });
    setResult(null);
  };

  return (
    <section className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#E31837_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            
            <div className="lg:w-1/2 space-y-8">
              <div className="inline-flex items-center gap-2 bg-red-600/20 text-red-500 px-4 py-1 rounded-full border border-red-600/30">
                <ChefHat size={16} />
                <span className="text-xs font-black uppercase tracking-widest">Experimental Kitchen</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-bungee text-white leading-none">
                THE <span className="text-yellow-400">BURGER</span> <br />LAB
              </h2>
              <p className="text-slate-400 text-lg font-medium leading-relaxed">
                Design your own masterpiece. Pick your layers, and our AI Chef will name it and write the menu description for you.
              </p>

              <div className="space-y-6">
                <div>
                  <label className="text-white text-xs font-black uppercase tracking-tighter mb-3 block opacity-50">1. Select Protein</label>
                  <div className="flex flex-wrap gap-2">
                    {OPTIONS.protein.map(p => (
                      <button 
                        key={p} 
                        onClick={() => setSelected({...selected, protein: p})}
                        className={`px-4 py-2 rounded-xl border-2 transition-all font-bold text-sm ${selected.protein === p ? 'bg-red-600 border-red-600 text-white' : 'border-white/10 text-slate-400 hover:border-white/30'}`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-white text-xs font-black uppercase tracking-tighter mb-3 block opacity-50">2. The Melt</label>
                  <div className="flex flex-wrap gap-2">
                    {OPTIONS.cheese.map(c => (
                      <button 
                        key={c} 
                        onClick={() => setSelected({...selected, cheese: c})}
                        className={`px-4 py-2 rounded-xl border-2 transition-all font-bold text-sm ${selected.cheese === c ? 'bg-yellow-400 border-yellow-400 text-red-900' : 'border-white/10 text-slate-400 hover:border-white/30'}`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-white text-xs font-black uppercase tracking-tighter mb-3 block opacity-50">3. The Wildcard</label>
                  <div className="flex flex-wrap gap-2">
                    {OPTIONS.wildcard.map(w => (
                      <button 
                        key={w} 
                        onClick={() => setSelected({...selected, wildcard: w})}
                        className={`px-4 py-2 rounded-xl border-2 transition-all font-bold text-sm ${selected.wildcard === w ? 'bg-white border-white text-slate-900' : 'border-white/10 text-slate-400 hover:border-white/30'}`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex gap-4">
                  <button 
                    disabled={!selected.protein || !selected.cheese || loading}
                    onClick={handleCreate}
                    className="flex-grow bg-red-600 hover:bg-red-700 text-white py-5 rounded-2xl font-black uppercase tracking-widest text-lg shadow-xl shadow-red-600/20 disabled:opacity-50 transition-all flex items-center justify-center gap-3"
                  >
                    {loading ? "Chef is thinking..." : "Flame Sear It"}
                    {!loading && <Flame size={20} />}
                  </button>
                  <button onClick={reset} className="p-5 bg-white/5 text-white rounded-2xl hover:bg-white/10 transition-colors">
                    <RotateCcw size={24} />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <div className={`h-[500px] rounded-[3rem] border-2 border-dashed border-white/10 flex flex-col items-center justify-center p-10 text-center transition-all ${result ? 'bg-white border-solid' : 'bg-transparent'}`}>
                {!result ? (
                  <div className="space-y-4">
                    <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto animate-bounce-slow">
                      <ChefHat size={48} className="text-slate-600" />
                    </div>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Your Creation Will Appear Here</p>
                  </div>
                ) : (
                  <div className="animate-in fade-in zoom-in duration-500">
                    <Sparkles size={48} className="text-yellow-400 mx-auto mb-6" />
                    <h3 className="text-4xl font-bungee text-slate-900 mb-6 leading-tight">{result.name}</h3>
                    <div className="h-1 w-20 bg-red-600 mx-auto mb-8"></div>
                    <p className="text-xl text-slate-600 leading-relaxed font-medium italic">"{result.note}"</p>
                    <button className="mt-12 bg-slate-900 text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-red-600 transition-all">
                      Add to Order
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default BurgerLab;
