import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, PhoneOff, Users, TrendingDown, Clock, ShieldX, Wallet, Scale, Brain, UserX, BarChart3, Database, MessageSquareOff, HeartOff, Landmark } from 'lucide-react';

const problems = [
  { icon: Clock, title: "12:00 PM Ghost Hour", desc: "High-value All-on-X calls go straight to voicemail while your staff is at lunch. They never call back." },
  { icon: PhoneOff, title: "The 3rd Ring Exit", desc: "Busy front desks let phone lines ring. Research shows 70% of implant patients hang up after 3 rings and call your competitor." },
  { icon: Users, title: "The Check-In Chaos", desc: "Front desk staff are too busy checking in cleanings to handle a $30,000 surgical inquiry with the focus it requires." },
  { icon: Database, title: "The Lead Attribution Hole", desc: "You spend thousands on Meta/Google but have ZERO idea which specific ad actually led to a closed $30k case." },
  { icon: UserX, title: "Medicaid Tire-Kickers", desc: "Your coordinator wastes 4 hours a day on 'shoppers' who can't qualify for financing, draining your office energy." },
  { icon: Wallet, title: "The Credit Wall", desc: "Potential patients disappear as soon as they hear about the cost, simply because nobody pre-qualified their financing options." },
  { icon: Brain, title: "The Spousal Objection", desc: "Patients say 'I need to talk to my spouse' and vanish because your team lacks a protocol to close the invisible decision maker." },
  { icon: Scale, title: "DSO Price War", desc: "Corporate DSOs are outspending you 10:1 on ads, stealing your patients with 'fake' low prices you can't match." },
  { icon: ShieldX, title: "The Rockstar Trap", desc: "Your entire revenue relies on one 'rockstar' treatment coordinator. If they quit or get sick, your business stops dead." },
  { icon: HeartOff, title: "Surgical Exhaustion", desc: "You are physically exhausted from carrying the entire revenue load. You feel like a slave to the surgical chair." },
  { icon: BarChart3, title: "40% No-Show Rate", desc: "You pack your calendar with consults, but nearly half never show up, wasting your most valuable surgical prep time." },
  { icon: TrendingDown, title: "The ' salesman' Feeling", desc: "You spent 10 years in clinical training, but now you feel like a used car salesman trying to 'sell' surgery to patients." },
  { icon: Database, title: "Case Start Decay", desc: "New patient numbers look 'good' on paper, but your actual case starts remain low and your profit margins are shrinking." },
  { icon: MessageSquareOff, title: "The 5-Minute Failure", desc: "Leads from ads aren't called back within 5 minutes. Every minute past that, the chance of booking drops by 400%." },
  { icon: Landmark, title: "The Legacy Bleed", desc: "Without a system, you don't have a business—you have a high-paying job. You can't sell a practice that relies solely on you." }
];

export const ProblemStack = () => {
  return (
    <section className="py-24 bg-deep-space relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-danger/20 to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-danger/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 rounded-lg bg-danger/10 border border-danger/20 text-danger text-xs font-bold tracking-[0.2em] uppercase mb-4"
          >
            Clinical Revenue Assessment
          </motion.div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            The 15 Invisible <span className="text-gradient-danger italic">Leak Points</span> <br />
            Deep-Seated In Your Surgical Practice
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Most surgeons have been lied to by agencies. You don't need more traffic—you need to plug the holes in the bucket you're already filling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {/* Vertical Grid Lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
          
          {problems.map((problem, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -5, backgroundColor: 'rgba(255, 59, 48, 0.03)', borderColor: 'rgba(255, 59, 48, 0.15)' }}
              className="relative p-8 rounded-2xl glass-panel border border-white/[0.05] transition-all duration-300 group"
            >
              <div className="flex items-start gap-4">
                 <div className="w-12 h-12 rounded-xl bg-white/[0.03] flex items-center justify-center shrink-0 group-hover:bg-danger/10 transition-colors">
                    <problem.icon className="w-6 h-6 text-gray-400 group-hover:text-danger transition-colors" />
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-danger tracking-tight transition-colors">
                       {idx + 1}. {problem.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-400 transition-colors">
                       {problem.desc}
                    </p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          className="mt-16 p-1 bg-gradient-to-r from-transparent via-danger/20 to-transparent text-center"
        >
           <p className="text-sm font-mono text-danger/80 tracking-widest uppercase py-4">
              [SYSTEM ERROR]: UNADDRESSED LEAKS DETECTED. ESTIMATED ANNUAL REVENUE BLEED: $420,000+
           </p>
        </motion.div>
      </div>
    </section>
  );
};
