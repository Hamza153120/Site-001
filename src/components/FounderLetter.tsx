import React from 'react';
import { motion } from 'motion/react';

export const FounderLetter = () => {
  return (
    <section className="py-32 bg-midnight relative overflow-hidden" id="origin">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-electric/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="p-12 md:p-20 rounded-[3rem] glass-panel border-white/[0.05] relative overflow-hidden"
        >
           {/* Quote Icon */}
           <div className="absolute top-10 left-10 text-white/5 font-serif text-[200px] leading-none pointer-events-none select-none">"</div>

           <div className="relative z-10 space-y-8">
              <h3 className="text-3xl font-bold tracking-tight text-white/90">A Letter to the Elite Surgeon</h3>
              
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed font-light">
                 <p>
                    You are an elite surgeon. You spent years mastering the All-on-X procedure. You obsess over 
                    every tenth of a millimetre in the surgical suite. You know the exact torque needed for a 
                    multi-unit abutment and the precise density of the mandibular bone.
                 </p>
                 <p>
                    But while you are under the microscope, your business is bleeding. 
                 </p>
                 <p>
                    Your front desk is overwhelmed. They are dealing with billing, current patients, and the daily 
                    chaos of a high-volume practice. They miss calls worth $30,000 during your four-hour surgery blocks. 
                    They forget to follow up with the lead who has a $600/month budget and a 720 credit score.
                 </p>
                 <p>
                    <span className="text-white font-bold italic underline decoration-electric/30">You do not need more leads.</span> Traditional marketing agencies will try to sell you 
                    ever-increasing 'lead volume' that only serves to frustrate your front desk even further. You 
                    need to stop the leaks in your bucket.
                 </p>
                 <p>
                    Our protocol finds the hidden fortune in your missed calls so you can focus on being a 
                    surgeon—not a lead-chasing administrative slave. We build the architecture that keeps you 
                    online while you are doing the work that matters.
                 </p>
              </div>

              <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                 <div>
                    <p className="text-white font-bold text-xl tracking-tight">The FlowState Team</p>
                    <p className="text-gray-600 text-sm uppercase tracking-widest font-bold">Architects of Surgical Infrastructure</p>
                 </div>
                 <div className="text-electric font-mono text-[10px] tracking-widest uppercase">
                    [SIGNED_VERIFIED_PROTOCOL]
                 </div>
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
};
