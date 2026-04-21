import React from 'react';
import { motion } from 'motion/react';
import { Search, ShieldAlert, FileSearch, LineChart, Milestone, Repeat } from 'lucide-react';

const mechanismSteps = [
  {
    title: "Layer 1: The Phone Line Bridge",
    desc: "We install a low-latency AI relay over your existing 10DLC practice lines. Unlike simple track-and-report systems, this bridge allows for real-time interception of missed surgical inquiries.",
    icon: Search
  },
  {
    title: "Layer 2: Lexical Analysis & Tagging",
    desc: "Our AI 'Clinical Specialist' listens to every call, instantly transcribing and scanning for high-value keywords like 'All-on-X,' 'Full Arch,' 'Dental Implants,' or 'Financing.'",
    icon: FileSearch
  },
  {
    title: "Layer 3: Emergency SMS Interception",
    desc: "If a high-value call is dropped during a surgical block, the system triggers a 'Safety Net' SMS. This human-like interaction keeps the patient from calling the next list on Google.",
    icon: ShieldAlert
  },
  {
    title: "Layer 4: Credit & Budget Pre-Qual",
    desc: "Patients are guided through an automated qualification portal. We check their credit (soft pull) and budget feasibility before they ever touch your coordinator's calendar.",
    icon: Repeat
  },
  {
    title: "Layer 5: Weekly Financial Audit",
    desc: "Every Friday, you receive a 'Revenue Bleed Report.' It lists exactly which patients were lost and the precise dollar amount left on the table during that week's surgery schedule.",
    icon: LineChart
  },
  {
    title: "Layer 6: The Exit Strategy Manual",
    desc: "We document every single process. This transforms your practice from a job into an asset, increasing your multiple when you eventually decide to exit to a DSO.",
    icon: Milestone
  }
];

export const MechanismSection = () => {
  return (
    <section className="py-32 bg-midnight relative" id="mechanism">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
           <div className="lg:w-1/2 space-y-8">
              <span className="text-electric font-black uppercase tracking-[0.3em] text-xs">Proprietary Technology</span>
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                The Clinical Leak <br /> <span className="text-gradient-blue italic">Discovery Protocol™</span>
              </h2>
              <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                 <p>
                    Traditional marketing agencies are stuck in 2015. They think 'more leads' is the answer to everything. We understand that a high-ticket reconstructive practice is a complex surgical organism.
                 </p>
                 <p>
                    The Protocol acts as a <span className="text-white font-bold">Digital MRI</span> for your patient acquisition. It doesn't just look at the surface-level metrics; it penetrates the deep operational layers of your intake to find EXACTLY where the fracture is occurring.
                 </p>
                 <div className="p-8 bg-electric/5 border border-electric/10 rounded-[2rem] relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-electric/5 via-transparent to-transparent group-hover:opacity-100 opacity-60 transition-opacity" />
                    <p className="text-white font-semibold italic text-sm relative z-10 leading-relaxed">
                       "Most surgeons lose 35-42% of their total potential revenue in the first 60 seconds of a missed call. We solve this by keeping your practice infrastructure reactive even while you are scrubbed in."
                    </p>
                 </div>
              </div>
           </div>

           <div className="lg:w-1/2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
                 {/* Decorative line */}
                 <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,122,255,0.05)_0,transparent_70%)] pointer-events-none" />
                 
                 {mechanismSteps.map((step, idx) => (
                   <motion.div
                     key={idx}
                     initial={{ opacity: 0, x: 20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     viewport={{ once: true }}
                     transition={{ delay: idx * 0.1 }}
                     className="p-6 rounded-2xl glass-panel border-white/5 hover:border-electric/30 transition-all duration-500 hover:translate-y-[-5px]"
                   >
                      <div className="w-10 h-10 rounded-lg bg-electric/10 flex items-center justify-center mb-4 border border-electric/20">
                         <step.icon className="w-5 h-5 text-electric" />
                      </div>
                      <h4 className="text-white font-bold mb-2 tracking-tight">{step.title}</h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed capitalize">
                         {step.desc}
                      </p>
                   </motion.div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};
