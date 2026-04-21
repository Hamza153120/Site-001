import React from 'react';
import { motion } from 'motion/react';
import { MinusCircle, PlusCircle, ArrowRight, ShieldCheck, PhoneForwarded, Mail, UserCheck, Calendar } from 'lucide-react';

export const TransformationSection = () => {
  return (
    <section className="py-32 relative bg-deep-space overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24 space-y-4">
           <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
             The Practice <span className="text-gradient-blue italic">Metamorphosis</span>
           </h2>
           <p className="text-gray-500 text-lg max-w-2xl mx-auto">
             How we transform a chaotic surgical center into a predictable revenue powerhouse using the Protocol layer.
           </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-px bg-white/5 rounded-[4rem] overflow-hidden border border-white/5">
           {/* Before */}
           <div className="p-12 md:p-16 bg-deep-space relative">
              <div className="absolute top-8 right-8">
                 <MinusCircle className="w-12 h-12 text-gray-800" />
              </div>
              <h3 className="text-2xl font-bold text-gray-500 mb-10 flex items-center gap-3">
                 <span className="w-2 h-2 rounded-full bg-danger animate-pulse" />
                 Surgical Status: CHAOTIC
              </h3>

              <div className="space-y-8">
                 <div className="p-6 bg-white/[0.02] rounded-2xl border border-white/5 space-y-3 opacity-60">
                    <div className="flex justify-between items-center">
                       <span className="text-xs font-bold uppercase tracking-widest text-gray-600">12:30 PM INTAKE</span>
                       <span className="text-danger font-mono text-[10px]">[MISSED]</span>
                    </div>
                    <p className="text-gray-400 text-sm">Lead: $30k Implant Patient</p>
                    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                       <div className="h-full w-3/4 bg-danger/50" />
                    </div>
                 </div>

                 <ul className="space-y-4 text-gray-600">
                    <li className="flex items-center gap-3">
                       <span className="text-danger">✕</span>
                       <span>Staff overwhelmed by Medicaid shoppers.</span>
                    </li>
                    <li className="flex items-center gap-3">
                       <span className="text-danger">✕</span>
                       <span>Phones go to voicemail during surgery.</span>
                    </li>
                    <li className="flex items-center gap-3">
                       <span className="text-danger">✕</span>
                       <span>Zero data on patient acquisition costs.</span>
                    </li>
                    <li className="flex items-center gap-3">
                       <span className="text-danger">✕</span>
                       <span>40% consultation no-show rate.</span>
                    </li>
                 </ul>
              </div>
           </div>

           {/* After */}
           <div className="p-12 md:p-16 bg-midnight relative group">
              <div className="absolute inset-0 bg-electric/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[80px]" />
              <div className="absolute top-8 right-8">
                 <PlusCircle className="w-12 h-12 text-electric" />
              </div>
              <h3 className="text-2xl font-bold text-electric mb-10 flex items-center gap-3 relative z-10">
                 <ShieldCheck className="w-6 h-6" />
                 Surgical Status: OPTIMIZED
              </h3>

              <div className="space-y-8 relative z-10">
                 <motion.div 
                    whileInView={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="p-6 glass-panel rounded-2xl border-electric/20 space-y-3 shadow-2xl shadow-electric/10"
                 >
                    <div className="flex justify-between items-center">
                       <span className="text-xs font-bold uppercase tracking-widest text-electric">AI AGENT ACTIVE</span>
                       <span className="text-green-500 font-mono text-[10px] animate-pulse">[SECURED]</span>
                    </div>
                    <div className="flex gap-4">
                       <div className="flex -space-x-2">
                          <div className="w-8 h-8 bg-gray-800 rounded-full border border-white/10 flex items-center justify-center text-[10px]">TC</div>
                          <div className="w-8 h-8 bg-electric rounded-full border border-white/20 flex items-center justify-center text-[10px]">AI</div>
                       </div>
                       <div>
                          <p className="text-white text-sm font-bold">Protocol Active: 100% Speed-to-Lead</p>
                          <p className="text-[10px] text-gray-500">Qualifying budget & credit via SMS...</p>
                       </div>
                    </div>
                 </motion.div>

                 <ul className="space-y-4 text-gray-300">
                    <li className="flex items-center gap-3">
                       <span className="text-electric">✓</span>
                       <span className="font-semibold">AI filters all non-credit inquiries automatically.</span>
                    </li>
                    <li className="flex items-center gap-3">
                       <span className="text-electric">✓</span>
                       <span className="font-semibold">Missed calls are saved instantly by AI fallback.</span>
                    </li>
                    <li className="flex items-center gap-3">
                       <span className="text-electric">✓</span>
                       <span className="font-semibold">1:1 ROI attribution for every surgical case.</span>
                    </li>
                    <li className="flex items-center gap-3">
                       <span className="text-electric">✓</span>
                       <span className="font-semibold">90% Show-up rate with 'Authority' sequence.</span>
                    </li>
                 </ul>
              </div>
           </div>
        </div>

        <div className="mt-20 text-center">
           <div className="inline-block p-1 rounded-full bg-white/5 border border-white/10">
              <div className="flex items-center gap-4 px-6 py-3">
                 <span className="text-gray-500 text-sm italic">"Before: A hectic job."</span>
                 <ArrowRight className="w-4 h-4 text-gray-700" />
                 <span className="text-white text-sm font-bold">"After: A scalable surgical enterprise."</span>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
