
import React from 'react';
import { Users, Timer, ArrowRight } from 'lucide-react';

const WaitlistPulse: React.FC = () => {
  return (
    <div className="hidden lg:block fixed bottom-8 left-8 z-[90]">
      <div className="glass p-6 rounded-[2.5rem] shadow-2xl border border-white/20 flex items-center gap-6 group hover:translate-x-2 transition-all cursor-pointer">
        <div className="relative">
          <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center text-white">
            <Users size={24} />
          </div>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-ping"></span>
        </div>
        
        <div>
          <h4 className="font-black text-slate-900 text-sm uppercase tracking-widest mb-1">Live Pulse</h4>
          <div className="flex items-center gap-2 text-slate-500 font-bold text-xs">
            <Timer size={14} />
            Est. Wait: <span className="text-red-600">15-20 mins</span>
          </div>
        </div>

        <div className="w-10 h-10 bg-slate-900 text-white rounded-full flex items-center justify-center group-hover:bg-red-600 transition-colors">
          <ArrowRight size={18} />
        </div>
      </div>
    </div>
  );
};

export default WaitlistPulse;
