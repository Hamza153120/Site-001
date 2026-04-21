import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Rocket, Crown, ArrowRight, ShieldCheck, Cpu, LineChart, Globe, Video, UserCheck, MessageSquare, Megaphone, Search, Users, Headphones } from 'lucide-react';

const tiers = [
  {
    name: "Tier 1: Clinical Leak Foundation",
    price: "$2,500",
    value: "$10,000+",
    desc: "For the solo surgeon who needs to plug immediate revenue holes. We install the essential diagnostic tools.",
    icon: ShieldCheck,
    color: "blue",
    deliverables: [
      { t: "AI Clinical Intake Audit", d: "We monitor every inbound call for high-value keywords.", i: Search },
      { t: "Real-Time Revenue Leak Alerts", d: "Instant notifications when a $30,000 case opportunity is missed.", i: Zap },
      { t: "Weekly Financial Loss Report", d: "A report showing the exact dollar amount your practice lost.", i: LineChart }
    ],
    cta: "Plug My Leaks"
  },
  {
    name: "Tier 2: Growth Optimisation Engine",
    price: "$4,500",
    value: "$18,000+",
    desc: "For surgeons ready to scale. We combine leak detection with authority marketing and AI qualification.",
    icon: Cpu,
    color: "electric",
    featured: true,
    deliverables: [
      { t: "The AI Clinical Intake Audit", d: "Full monitoring of all inbound communication channels.", i: Search },
      { t: "Real-Time Revenue Leak Alerts", d: "Instant mobile alerts for your intake team.", i: Zap },
      { t: "Weekly Financial Loss Report", d: "Meticulous data analysis of every lost opportunity.", i: LineChart },
      { t: "Founder-Led Authority Video Suite", d: "Five scripted videos to build massive patient trust.", i: Video },
      { t: "Autonomous AI Patient Qualifier", d: "AI that checks budget and credit via SMS instantly.", i: UserCheck },
      { t: "Speed-to-Lead SMS Automation", d: "Personalised responses to every lead in under 60 seconds.", i: MessageSquare },
      { t: "Consult 'Show-Up' Nurture Seq.", d: "Automated education to drastically reduce no-show rates.", i: Users },
      { t: "Performance-Based Ad Management", d: "Expert management of high-ticket Meta & Google ads.", i: Megaphone }
    ],
    cta: "Scale My Practice"
  },
  {
    name: "Tier 3: Market Dominance Accelerator",
    price: "$7,500",
    value: "$30,000+",
    desc: "For the surgeon who wants to own their market. We build a complete acquisition fortress around your practice.",
    icon: Crown,
    color: "cyan",
    deliverables: [
      { t: "All Tier 2 Deliverables", d: "The full Engine implementation plus dominance layers.", i: Check },
      { t: "Full-Day In-Office Content Production", d: "Professional film crew for massive authority building.", i: Video },
      { t: "Omnipresent Retargeting Machine", d: "Your videos follow high-value leads everywhere online.", i: Globe },
      { t: "Competitor 'Defector' Campaigns", d: "Ads targeting patients unhappy with corporate DSOs.", i: Megaphone },
      { t: "Custom Patient Financing AI Assistant", d: "AI that handles complex financing questions on-site.", i: Cpu },
      { t: "Local SEO Supremacy Engine", d: "Optimisation to rank #1 for 'Full Arch' searches locally.", i: Search },
      { t: "Reputation Guard & Review Machine", d: "Automated system to capture 5-star Google reviews.", i: LineChart },
      { t: "24/7 AI Voice Receptionist", d: "An AI that actually books consults while you sleep.", i: Headphones },
      { t: "VIP Direct-Access Support", d: "A dedicated strategist with a direct line to you.", i: UserCheck }
    ],
    cta: "Dominate My Market"
  }
];

export const PricingTiers = () => {
  return (
    <section className="py-32 relative bg-deep-space overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-electric/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24 max-w-4xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric/10 border border-electric/20"
          >
            <Sparkles className="w-3 h-3 text-electric" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-electric">Deployment Architectures</span>
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Select Your <span className="text-gradient-blue italic">Growth Tier</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            From solo clinics to multi-location implant centres, we build the backend infrastructure required to recapture $90,000+ in lost revenue per month.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative flex flex-col p-10 rounded-[2.5rem] glass-panel border transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,122,255,0.1)] ${
                tier.featured ? 'border-electric bg-gradient-to-b from-electric/5 to-transparent lg:scale-105 z-10 shadow-2xl shadow-electric/10' : 'border-white/[0.05]'
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-electric rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(0,122,255,0.5)]">
                   Most Popular Build
                </div>
              )}

              <div className="mb-8 flex justify-between items-start">
                 <div className="space-y-1">
                    <tier.icon className={`w-8 h-8 ${tier.color === 'blue' ? 'text-blue-400' : tier.color === 'electric' ? 'text-electric' : 'text-cyan-glow'}`} strokeWidth={1.5} />
                    <h3 className="text-2xl font-bold tracking-tight">{tier.name}</h3>
                 </div>
              </div>

              <div className="mb-8 space-y-2">
                 <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold">{tier.price}</span>
                    <span className="text-gray-500 font-medium italic">/mo build fee</span>
                 </div>
                 <p className="text-xs font-mono text-electric bg-electric/10 inline-block px-2 py-1 rounded">
                    ACTUAL VALUE: {tier.value}
                 </p>
              </div>

              <p className="text-gray-400 text-sm mb-10 leading-relaxed italic">
                 "{tier.desc}"
              </p>

              <div className="space-y-6 mb-12 flex-grow">
                 <div className="text-[10px] font-black uppercase tracking-widest text-gray-500 border-b border-white/5 pb-2">
                    Included Deliverables
                 </div>
                 <div className="space-y-5">
                    {tier.deliverables.map((item, i) => (
                      <div key={i} className="flex gap-3 group/item">
                         <div className="w-5 h-5 rounded-md bg-white/[0.03] flex items-center justify-center shrink-0 border border-white/5 group-hover/item:border-electric transition-colors">
                            <item.i className="w-3 h-3 text-gray-500 group-hover/item:text-electric transition-colors" />
                         </div>
                         <div className="space-y-0.5">
                            <h4 className="text-sm font-bold text-gray-200">{item.t}</h4>
                            <p className="text-[10px] text-gray-500 leading-tight group-hover/item:text-gray-400 transition-colors">{item.d}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>

              <button className={`w-full py-5 rounded-2xl font-black tracking-tight text-lg transition-all flex items-center justify-center gap-3 active:scale-95 ${
                tier.featured 
                ? 'bg-electric text-white shadow-[0_10px_30px_rgba(0,122,255,0.3)] hover:scale-[1.02] hover:bg-electric-hover' 
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
              }`}>
                 {tier.cta}
                 <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* ROI Disclaimer */}
        <p className="text-center mt-16 text-gray-600 text-xs font-mono max-w-3xl mx-auto tracking-wide">
           [LEGAL NOTICE]: ROI stats are based on full-arch surgical case values of $30,000. Individual practice returns may vary depending on local market dominance and patient qualification efficiency.
        </p>
      </div>
    </section>
  );
};

const Sparkles = ({ className }: { className: string }) => (
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" />
   </svg>
);
