import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingDown, AlertTriangle, DollarSign, Calculator, Lock, ArrowRight } from 'lucide-react';

export const ROICalculator = () => {
  const [caseValue, setCaseValue] = useState(30000);
  const [missedCalls, setMissedCalls] = useState(3);
  const [conversion, setConversion] = useState(20);
  const [annualBleed, setAnnualBleed] = useState(0);

  useEffect(() => {
    const bleed = missedCalls * 52 * (conversion / 100) * caseValue;
    setAnnualBleed(bleed);
  }, [caseValue, missedCalls, conversion]);

  return (
    <section className="py-32 bg-midnight relative overflow-hidden" id="roi-calculator">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-white/5 via-white/5 to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-electric/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 space-y-4">
           <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-lg">
              <Calculator className="w-4 h-4 text-gray-500" />
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Revenue Leak Diagnostic</span>
           </div>
           <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
             Map Your <span className="text-gradient-danger italic">Annual Bleed</span>
           </h2>
           <p className="text-gray-500 text-lg max-w-2xl mx-auto">
             Enter your current practice vitals to see the exact dollar amount slipping through your phone lines while you operate.
           </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Controls */}
          <div className="space-y-10 glass-panel p-10 md:p-12 rounded-[2.5rem] border-white/[0.05]">
             <div className="space-y-6">
                <div className="flex justify-between items-end">
                   <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Avg All-on-X Case Value</label>
                   <span className="text-3xl font-display font-bold text-electric">${caseValue.toLocaleString()}</span>
                </div>
                <input 
                   type="range" min="15000" max="60000" step="1000" value={caseValue}
                   onChange={(e) => setCaseValue(parseInt(e.target.value))}
                   className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-electric"
                />
             </div>

             <div className="space-y-6">
                <div className="flex justify-between items-end">
                   <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Missed High-Ticket Calls / Week</label>
                   <span className="text-3xl font-display font-bold text-electric">{missedCalls} <span className="text-lg text-gray-600">Calls</span></span>
                </div>
                <input 
                   type="range" min="1" max="15" step="1" value={missedCalls}
                   onChange={(e) => setMissedCalls(parseInt(e.target.value))}
                   className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-electric"
                />
             </div>

             <div className="space-y-6">
                <div className="flex justify-between items-end">
                   <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Consult-to-Case Conversion</label>
                   <span className="text-3xl font-display font-bold text-electric">{conversion}%</span>
                </div>
                <input 
                   type="range" min="5" max="50" step="1" value={conversion}
                   onChange={(e) => setConversion(parseInt(e.target.value))}
                   className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-electric"
                />
             </div>

             <div className="pt-6 border-t border-white/5">
                <div className="flex gap-4 items-center p-4 bg-yellow-500/5 border border-yellow-500/10 rounded-xl">
                   <AlertTriangle className="text-yellow-500 shrink-0" />
                   <p className="text-[11px] text-yellow-500/80 leading-relaxed font-mono uppercase">
                      Most practices under-report missed calls by 40%. The true bleed is often higher than shown.
                   </p>
                </div>
             </div>
          </div>

          {/* Results */}
          <div className="relative">
             <div className="absolute inset-0 bg-danger/10 blur-[100px] rounded-full animate-pulse-glow" />
             <div className="relative glass-panel p-10 md:p-16 rounded-[3rem] border border-white/[0.08] text-center space-y-8 shadow-[0_40px_100px_rgba(255,59,48,0.15)] group overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-danger to-transparent opacity-40" />
                
                <div className="space-y-2">
                   <span className="text-xs font-black uppercase tracking-[0.3em] text-danger/80">Documented Annual Revenue Loss</span>
                   <AnimatePresence mode="wait">
                      <motion.h3 
                        key={annualBleed}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="text-5xl md:text-8xl font-black tracking-tighter text-white"
                      >
                         ${annualBleed.toLocaleString()}
                      </motion.h3>
                   </AnimatePresence>
                </div>

                <div className="max-w-md mx-auto space-y-4">
                   <p className="text-gray-400 text-lg leading-relaxed">
                      This revenue is currently being gift-wrapped for your competitors. Our <span className="text-white font-bold italic">Protocol</span> recovers this by keeping your business online while you operate.
                   </p>
                   <div className="flex justify-center flex-col items-center gap-6">
                      <button className="px-10 py-6 bg-white text-danger font-black rounded-2xl text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_15px_40px_rgba(255,255,255,0.2)] flex items-center gap-3">
                         Deploy Recovery Protocol
                         <ArrowRight className="w-6 h-6" />
                      </button>
                      <div className="flex items-center gap-2 text-[10px] text-gray-600 uppercase font-bold tracking-widest">
                         <Lock className="w-3 h-3" /> Data Secured & Diagnostic Verified
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
