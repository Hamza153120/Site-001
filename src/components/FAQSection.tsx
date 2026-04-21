import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle, MessageCircle } from 'lucide-react';

const faqs = [
  {
    q: "How does this integrate with my existing front desk?",
    a: "We don't replace your staff; we augment them. Our AI Intake Agent acts as a safety net. It plugs into your existing VoIP or landline system. When a call is missed or goes to voicemail, the AI instantly engages via SMS or our automated voice relay to keep the lead 'hot' until your coordinator is free. It’s like giving your front desk a 24/7 digital assistant."
  },
  {
    q: "I already work with a marketing agency. Why do I need this?",
    a: "Most agencies focus on the 'Front End' (Lead Volume). We focus on the 'Back End' (Intake Infrastructure). If your agency is sending you 100 leads but your intake system is leaking 35% of calls due to surgery blocks, you're wasting 35% of your ad spend. We optimize your backend so every dollar you spend on marketing works 3x harder."
  },
  {
    q: "Does the AI handle clinical All-on-X questions?",
    a: "Yes. We feed your specific clinical protocols, financing options (CareCredit, Proceed Finance, etc.), and physician bio into the training module. It can answer questions about milled titanium vs. zirconia, recovery times, and dental implant longevity, ensuring the patient feels they are talking to a specialist's office—not a generic call center."
  },
  {
    q: "How long does the deployment take?",
    a: "Our diagnostic audit takes 7 days to gather baseline leak data. Full infrastructure builds (Tier 2-3) are typically complete within 14-21 days. We handle the technical heavy lifting, including phone line bridging, CRM setup, and AI training."
  },
  {
    q: "Is the system HIPAA compliant?",
    a: "Absolutely. We use enterprise-grade encryption for all patient data. Transcriptions, qualified lead data, and SMS logs are stored in secure, HIPAA-compliant environments. We prioritize patient privacy and practice security above all else."
  },
  {
    q: "What is the 'Golden Goose Paradox'?",
    a: "As an elite surgeon, you are the 'Golden Goose'—the sole generator of revenue. However, your time is most valuable when you are in surgery. Paradoxically, this is when your business is most vulnerable because you are 'offline.' Our system keeps your sales engine online while your clinical hands are occupied, solving this paradox."
  },
  {
    q: "Can we track revenue from specific ads (Meta/Google)?",
    a: "Yes. Tier 2 and 3 include dynamic call tracking and CRM pipeline mapping. You will know exactly which ad campaign generated the patient who just signed a $30,000 contract, allowing for surgical precision in your ad spend allocation."
  },
  {
    q: "What if my front desk doesn't want to use new technology?",
    a: "The system is designed to be invisible to your staff until it sends them a 'ready-to-close' lead. We automate the grunt work (qualification, credit checks, follow-ups), which actually lowers their stress. Most staff members love it because it eliminates the 'cold calling' and manual follow-up that they usually hate."
  }
];

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-32 bg-midnight relative overflow-hidden">
      {/* Decorative aura */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-electric/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 space-y-4">
           <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-lg">
              <HelpCircle className="w-4 h-4 text-gray-400" />
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Surgical Infrastructure Q&A</span>
           </div>
           <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
             Protocol <span className="text-gradient-blue italic">Intel</span>
           </h2>
           <p className="text-gray-500 text-lg">
             Everything you need to know about optimizing your intake for high-ticket reconstructive surgery.
           </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              className={`rounded-2xl border transition-all duration-300 ${
                openIndex === idx ? 'glass-panel border-electric/30' : 'bg-white/[0.02] border-white/5 hover:border-white/10'
              }`}
            >
              <button
                onClick={() => setOpenIndex(idx === openIndex ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between gap-4"
              >
                 <span className={`text-lg font-bold tracking-tight transition-colors ${openIndex === idx ? 'text-white' : 'text-gray-400'}`}>
                    {faq.q}
                 </span>
                 <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${openIndex === idx ? 'bg-electric text-white' : 'bg-white/5 text-gray-600'}`}>
                    {openIndex === idx ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                 </div>
              </button>
              
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-400 leading-relaxed text-base">
                       {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-16 p-8 rounded-3xl bg-gradient-to-br from-electric/5 to-transparent border border-electric/10 text-center"
        >
           <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-electric/10 rounded-2xl flex items-center justify-center">
                 <MessageCircle className="text-electric w-6 h-6" />
              </div>
           </div>
           <h3 className="text-xl font-bold mb-2">Still have operation-specific questions?</h3>
           <p className="text-gray-500 mb-6 text-sm">Schedule a technical audit call and we'll map your specific practice infrastructure.</p>
           <button className="px-6 py-3 bg-electric rounded-xl font-bold text-sm hover:bg-electric-hover transition-colors shadow-[0_10px_20px_rgba(0,122,255,0.2)]">
              Contact Strategy Support
           </button>
        </motion.div>
      </div>
    </section>
  );
};
