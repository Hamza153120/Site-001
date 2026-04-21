import React from 'react';
import { motion } from 'motion/react';
import { PhoneOff, TrendingDown, Users, AlertTriangle } from 'lucide-react';
import { Card } from '../ui/Card';

export const Problem = () => {
  return (
    <section id="the-problem" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center mb-32">
          <div className="lg:w-1/2">
             <span className="text-danger font-bold tracking-widest uppercase mb-4 block">THE GOLDEN GOOSE PARADOX</span>
             <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
               You Can't Buy Growth<br />
               While Holding The Drill.
             </h2>
             <div className="space-y-6 text-gray-400 text-lg">
                <p>
                  You do your best work under the microscope. Full-arch reconstructive surgery takes 4–6 hours of absolute focus.
                </p>
                <p>
                  During those blocks, <span className="text-white font-semibold">you are functionally offline.</span> Your staff is busy, the phone rings, and the patient hangs up.
                </p>
                <div className="p-6 bg-danger/5 border-l-4 border-danger rounded-r-xl mt-8">
                   <p className="text-white font-bold italic italic">
                     "In the full-arch world, one missed call is a $30,000 loss in 60 seconds."
                   </p>
                </div>
             </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <Card hover={false} className="relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <AlertTriangle className="w-48 h-48 text-danger" />
              </div>
              <div className="relative z-10">
                 <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-electric">Operational MRI Dashboard</span>
                    <span className="text-danger flex items-center gap-2 text-xs font-bold animate-pulse">
                       <TrendingDown className="w-4 h-4" /> REVENUE LEAK DETECTED
                    </span>
                 </div>
                 
                 <div className="space-y-8">
                    <div className="p-6 bg-white/5 rounded-2xl border border-white/10 group-hover:border-danger/30 transition-colors">
                       <div className="flex items-center gap-3 mb-3">
                          <PhoneOff className="w-5 h-5 text-danger" />
                          <span className="font-bold">Missed All-on-X Inquiry</span>
                       </div>
                       <div className="text-3xl font-display font-extrabold text-white mb-2">$30,000</div>
                       <div className="text-sm text-gray-500">Lost to: Front desk busy / surgery block</div>
                    </div>

                    <div className="space-y-4">
                       <div className="flex justify-between text-xs font-mono uppercase text-gray-500">
                          <span>Bleeding Rate</span>
                          <span className="text-danger">38% Of Incoming Calls</span>
                       </div>
                       <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            whileInView={{ width: '38%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                            className="h-full bg-gradient-to-r from-danger to-orange-500"
                          />
                       </div>
                    </div>
                 </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <Card border="danger" delay={0.1}>
              <PhoneOff className="w-10 h-10 text-danger mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">The $30k Missed Call</h3>
              <p className="text-gray-400">
                Full-arch patients are research-heavy and high-intent. They don't leave voicemails. They hang up and call the next surgeon.
              </p>
           </Card>
           <Card border="danger" delay={0.2}>
              <Users className="w-10 h-10 text-danger mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">The Staffing Hell</h3>
              <p className="text-gray-400">
                Overworked front desks burn out chasing unqualified tire-kickers. Turnover kills your conversion consistency.
              </p>
           </Card>
           <Card border="danger" delay={0.3}>
              <TrendingDown className="w-10 h-10 text-danger mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">The Marketing Scam</h3>
              <p className="text-gray-400">
                Agencies sell "leads" with bad credit and no intent. They pour water into a bucket full of holes.
              </p>
           </Card>
        </div>
      </div>
    </section>
  );
};
