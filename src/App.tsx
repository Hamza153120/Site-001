import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Menu, X, ArrowRight, Zap, Play, CheckCircle2, AlertTriangle, Phone, Calendar, Mail, Lock, UserCheck, MessageSquare } from 'lucide-react';

// Specialized Sections
import { HeroSection } from './components/HeroSection';
import { ProblemStack } from './components/ProblemStack';
import { PricingTiers } from './components/PricingTiers';
import { FAQSection } from './components/FAQSection';
import { ROICalculator } from './components/ROICalculator';
import { TransformationSection } from './components/TransformationSection';
import { FounderLetter } from './components/FounderLetter';
import { MechanismSection } from './components/MechanismSection';

// --- Shared UI Components ---

const Navbar = ({ onCta }: { onCta: () => void }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Pain Points", href: "#problems" },
    { name: "The Mechanism", href: "#mechanism" },
    { name: "ROI Mapping", href: "#roi-calculator" },
    { name: "Success Tiers", href: "#pricing" },
    { name: "Protocol Intel", href: "#faq" }
  ];

  return (
    <nav className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${scrolled ? 'bg-midnight/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-electric rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,122,255,0.3)]">
              <ShieldCheck className="text-white w-6 h-6" />
           </div>
           <span className="text-xl font-display font-bold tracking-tighter">
             FlowState<span className="font-light text-gray-500"> Practice</span>
           </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
           <div className="flex items-center gap-6 px-6 py-2 rounded-full border border-white/5 bg-white/[0.02]">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-electric transition-colors">
                   {link.name}
                </a>
              ))}
           </div>
           <button 
             onClick={onCta}
             className="px-6 py-3 bg-white text-midnight font-black rounded-xl text-sm hover:scale-105 active:scale-95 transition-all shadow-[0_10px_20px_rgba(255,255,255,0.1)]"
           >
              Deploy Audit
           </button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
           {mobileMenuOpen ? <X /> : <Menu /> }
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full inset-x-0 bg-midnight/95 backdrop-blur-2xl border-b border-white/5 p-6 lg:hidden flex flex-col gap-6"
          >
             {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-xl font-bold text-gray-400 hover:text-white inline-block">
                   {link.name}
                </a>
             ))}
             <button onClick={() => { onCta(); setMobileMenuOpen(false); }} className="w-full py-4 bg-electric text-white font-bold rounded-2xl">
                Schedule Selection Call
             </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const TrustBar = () => (
  <div className="py-12 border-y border-white/5 relative overflow-hidden bg-white/[0.01]">
    <div className="max-w-7xl mx-auto px-6">
       <div className="flex flex-col md:flex-row items-center gap-8 md:gap-20 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-500 mb-4 md:mb-0 shrink-0">Protocol Standards</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 items-center">
             <span className="text-xl md:text-2xl font-serif font-bold tracking-tighter">Clinical Surgical Journal</span>
             <span className="text-xl md:text-2xl font-serif font-bold italic">RECONSTRUCTIVE DIGEST</span>
             <span className="text-xl md:text-2xl font-serif font-bold">ALL-ON-X INDEX</span>
             <span className="text-xl md:text-2xl font-serif font-bold tracking-widest uppercase">IMPLANT AUTHORITY</span>
          </div>
       </div>
    </div>
  </div>
);

const ComparisonSection = () => {
  const points = [
    { label: "Phone Line Response", us: "Instant AI Bridge", them: "Voicemail / Busy Signal" },
    { label: "Patient Qualification", us: "Direct Credit Check (Soft Pull)", them: "Front Desk 'Chasing' Low-Credit Leads" },
    { label: "Lead Response Time", us: "< 60 Seconds (Always)", them: "2-4 Hours (Average Office)" },
    { label: "Revenue Feedback Loop", us: "Weekly Revenue Loss Report", them: "Vague Analytics & 'Clicks'" },
    { label: "Staff Energy", us: "Optimized for Ready-to-Buy Cases", them: "Burnout from Manual Follow-up" },
    { label: "Operating Hours", us: "24/7/365 Autonomous Intake", them: "9-5 (Minus Lunch Breaks)" }
  ];

  return (
    <section className="py-32 bg-deep-space overflow-hidden">
       <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
             <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Us vs. The <span className="text-gradient-danger italic">Agencies</span></h2>
             <p className="text-gray-500 mt-4 text-lg">Stop paying for 'leads' and start investing in your clinical infrastructure.</p>
          </div>

          <div className="overflow-x-auto">
             <div className="min-w-[800px] border border-white/5 rounded-[2.5rem] glass-panel overflow-hidden">
                <div className="grid grid-cols-3 bg-white/[0.03] p-8 border-b border-white/5">
                   <div className="text-xs font-black uppercase tracking-widest text-gray-600">Metric</div>
                   <div className="text-xs font-black uppercase tracking-widest text-electric">FlowState Protocol</div>
                   <div className="text-xs font-black uppercase tracking-widest text-gray-600">Standard Marketing Agency</div>
                </div>
                {points.map((p, i) => (
                  <div key={i} className="grid grid-cols-3 p-10 border-b border-white/[0.02] hover:bg-white/[0.01] transition-colors group">
                     <div className="text-gray-400 font-bold tracking-tight">{p.label}</div>
                     <div className="text-white font-black flex items-center gap-3">
                        <CheckCircle2 className="text-electric w-5 h-5 shrink-0" />
                        {p.us}
                     </div>
                     <div className="text-gray-600 flex items-center gap-3 italic">
                        <X className="text-danger w-5 h-5 shrink-0 opacity-40" />
                        {p.them}
                     </div>
                  </div>
                ))}
             </div>
          </div>
       </div>
    </section>
  );
};

const SuccessPantry = () => (
    <section className="py-32 bg-midnight">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
                <div className="space-y-8">
                    <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                        Maximum Operational <span className="text-gradient-blue italic">Silence</span>
                    </h2>
                    <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
                        <p>
                            The biggest cost in a surgical practice isn't ad spend—it's noise. The noise of unqualified leads, the noise of unanswered phones, and the noise of a front desk constantly fighting administrative fires while you're trying to perform reconstructive miracles.
                        </p>
                        <p>
                            Our Profitability Infrastructure Build was designed to deliver absolute silence. When you know that every high-ticket inquiry is being captured, qualified, and nurtured by an autonomous intelligence, the stress disappears.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "No more wondering if the $5k you spent on FB leads was a waste.",
                                "No more anxiety about your primary coordinator quitting.",
                                "No more feeling like you're losing patients to corporate DSOs.",
                                "Just surgical focus and predictable revenue growth."
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-4">
                                    <div className="mt-1 w-5 h-5 rounded-full bg-electric/20 flex items-center justify-center shrink-0">
                                        <div className="w-2 h-2 rounded-full bg-electric" />
                                    </div>
                                    <span className="text-gray-300 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="relative group">
                    <div className="absolute inset-0 bg-electric/10 blur-[100px] rounded-full group-hover:bg-electric/20 transition-all duration-700" />
                    <div className="relative glass-panel p-2 rounded-[3.5rem] border-white/5">
                        <div className="bg-black rounded-[3rem] p-12 md:p-20 overflow-hidden relative border border-white/5">
                            <div className="absolute inset-0 bg-mesh opacity-20" />
                            <div className="relative z-10 flex flex-col items-center text-center space-y-8">
                                <div className="w-20 h-20 rounded-2xl bg-electric/10 border border-electric/20 flex items-center justify-center">
                                    <UserCheck className="text-electric w-10 h-10" strokeWidth={1} />
                                </div>
                                <h3 className="text-3xl font-extrabold tracking-tight">The 11,000% ROI Equation</h3>
                                <p className="text-gray-400 text-base leading-relaxed">
                                    A single All-on-X case is worth $30,000. Most practices miss two of these calls per month. That is $60,000 in lost revenue. Your investment in Tier 1 is just $2,500. 
                                </p>
                                <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 w-full">
                                    <div className="text-xs font-mono uppercase tracking-[0.3em] text-gray-500 mb-2">Net Monthly Profit Lift</div>
                                    <div className="text-5xl font-black text-white">$27,500 <span className="text-sm font-light text-gray-600 block mt-2">PER_RECAPTURED_CASE</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Footer = () => (
    <footer className="py-24 bg-deep-space border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-12 mb-20">
                <div className="md:col-span-2 space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-electric rounded-lg flex items-center justify-center">
                            <ShieldCheck className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-display font-bold tracking-tighter">
                            FlowState<span className="font-light text-gray-500"> Practice</span>
                        </span>
                    </div>
                    <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
                        We build high-performance patient acquisition and intake infrastructure for high-ticket reconstructive dental practices. Stop losing $30,000 cases during surgery blocks. 
                    </p>
                </div>
                <div className="space-y-6">
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest">Protocol Layers</h4>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li><a href="#" className="hover:text-electric transition-colors">Intake Audit</a></li>
                        <li><a href="#" className="hover:text-electric transition-colors">Speed-to-Lead SMS</a></li>
                        <li><a href="#" className="hover:text-electric transition-colors">Digital MRI Analysis</a></li>
                        <li><a href="#" className="hover:text-electric transition-colors">Financing Qualification</a></li>
                    </ul>
                </div>
                <div className="space-y-6">
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest">Contact Strategist</h4>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li className="flex items-center gap-3 truncate"><Mail className="w-4 h-4 text-electric" /> security@flowstate.practice</li>
                        <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-electric" /> (888) SURGICAL-INTAKE</li>
                        <li className="pt-4 font-mono text-[10px] text-gray-700 uppercase tracking-widest">STRICTLY FOR HIGH-VOLUME CENTERS</li>
                    </ul>
                </div>
            </div>
            <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <p className="text-gray-700 text-[10px] font-bold uppercase tracking-widest">© 2026 FlowState Practice Architecture. All rights reserved.</p>
                <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-gray-700">
                    <a href="#" className="hover:text-gray-400">Privacy Protocol</a>
                    <a href="#" className="hover:text-gray-400">Terms of Deployment</a>
                </div>
            </div>
        </div>
    </footer>
);

// --- Main App ---

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  const toggleModal = () => setModalOpen(!modalOpen);

  return (
    <div className="relative min-h-screen font-sans selection:bg-electric selection:text-white">
      {/* Background Layer */}
      <div className="fixed inset-0 z-[-1] bg-midnight overflow-hidden pointer-events-none">
        <div className="absolute top-0 inset-x-0 h-screen bg-mesh opacity-30" />
      </div>

      <Navbar onCta={toggleModal} />

      <main>
        {/* Section 1 */}
        <div id="home">
            <HeroSection onCta={toggleModal} />
        </div>

        {/* Section 2 */}
        <TrustBar />

        {/* Section 3 */}
        <div id="problems">
            <ProblemStack />
        </div>

        {/* Section 4 */}
        <FounderLetter />

        {/* Section 5 */}
        <section className="py-24 bg-deep-space relative">
             <div className="max-w-7xl mx-auto px-6 text-center space-y-8">
                 <div className="w-px h-24 bg-gradient-to-b from-transparent via-electric to-transparent mx-auto" />
                 <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight max-w-4xl mx-auto">
                    Traditional marketing agencies pour water into a <span className="text-gradient-danger">bucket full of holes.</span> We plug the holes first.
                 </h2>
                 <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                    Sending more leads to a broken intake system only causes more stress and lowers your conversion efficiency. You need infrastructure, not just traffic.
                 </p>
                 <div className="pt-10 flex justify-center items-center gap-12 grayscale opacity-40">
                    <div className="space-y-2">
                        <div className="text-3xl font-black text-white">42%</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest">Avg Phone Lead Loss</div>
                    </div>
                    <div className="w-px h-12 bg-white/10" />
                    <div className="space-y-2">
                        <div className="text-3xl font-black text-white">14:1</div>
                        <div className="text-[10px] font-bold uppercase tracking-widest">Untapped ROI Potential</div>
                    </div>
                 </div>
             </div>
        </section>

        {/* Section 6 */}
        <MechanismSection />

        {/* Section 7 */}
        <ROICalculator />

        {/* Section 8 */}
        <TransformationSection />

        {/* Section 9 */}
        <ComparisonSection />

        {/* Section 10 */}
        <div id="pricing">
            <PricingTiers />
        </div>

        {/* Section 11 */}
        <SuccessPantry />

        {/* Section 12 */}
        <FAQSection id="faq" />

        {/* Section 13 */}
        <section className="py-40 bg-midnight relative overflow-hidden">
             <div className="absolute inset-0 bg-mesh opacity-20" />
             <div className="max-w-5xl mx-auto px-6 relative z-10 text-center space-y-12">
                 <h2 className="text-5xl md:text-8xl font-black tracking-tighter loading-tight">
                    Recover The Fortune <br /> <span className="text-gradient-blue underline underline-offset-[12px] decoration-electric/30">Hidden In Your Lines.</span>
                 </h2>
                 <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    Zero upfront risk. We run a 7-day technical audit to identify exactly where your practice is bleeding $30,000 cases. 
                 </p>
                 <div className="flex flex-col items-center gap-8">
                     <button 
                        onClick={toggleModal}
                        className="group relative px-12 py-8 bg-white text-midnight rounded-3xl text-2xl font-black tracking-tight hover:scale-[1.02] active:scale-95 transition-all shadow-[0_50px_100px_rgba(255,255,255,0.1)] flex items-center gap-4"
                     >
                        Claim My Technical Audit
                        <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                     </button>
                     <div className="flex items-center gap-12 text-gray-500 font-bold uppercase tracking-[0.4em] text-[10px]">
                        <span>[NO_RETAINERS]</span>
                        <span>[NO_CANCELLATION_FEES]</span>
                        <span>[100%_SURGICAL_FOCUS]</span>
                     </div>
                 </div>
             </div>
        </section>
      </main>

      <Footer />

      {/* --- Modals --- */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
               initial={{ opacity: 0 }} 
               animate={{ opacity: 1 }} 
               exit={{ opacity: 0 }} 
               onClick={toggleModal}
               className="absolute inset-0 bg-midnight/90 backdrop-blur-2xl" 
            />
            <motion.div
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative w-full max-w-xl glass-panel p-10 md:p-12 rounded-[2.5rem] border-white/5 space-y-8"
            >
               <button onClick={toggleModal} className="absolute top-6 right-6 text-gray-500 hover:text-white">
                  <X />
               </button>

               <div className="space-y-2">
                  <div className="text-electric font-black uppercase tracking-[0.2em] text-[10px]">Step 01 / Diagnostic Interface</div>
                  <h3 className="text-3xl font-extrabold tracking-tight">Technical Audit Request</h3>
                  <p className="text-gray-500 text-sm">Initializing communication link for high-volume surgical analysis.</p>
               </div>

               <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-1.5">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-2">Surgeon Name</label>
                     <input type="text" placeholder="Dr. Sarah Johnson, DMD" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 focus:border-electric transition-colors outline-none" />
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-2">Surgical Facility</label>
                     <input type="text" placeholder="Center for Dental Implants" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 focus:border-electric transition-colors outline-none" />
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[10px] font-black uppercase tracking-widest text-gray-600 ml-2">Practice Email</label>
                     <input type="email" placeholder="sarah@implants.com" className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 focus:border-electric transition-colors outline-none" />
                  </div>
                  <button className="w-full py-5 bg-electric text-white font-black rounded-2xl text-lg shadow-[0_15px_30px_rgba(0,122,255,0.3)] hover:scale-[1.02] active:scale-95 transition-all mt-4">
                     Run Infrastructure Scan
                  </button>
                  <p className="text-[10px] text-center text-gray-600 flex items-center justify-center gap-2 uppercase tracking-widest">
                     <Lock className="w-3 h-3" /> Secure HIPAA Encryption Enabled
                  </p>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Call Bar (Mobile Only) */}
      <div className="fixed bottom-6 right-6 z-[90] lg:hidden">
         <button onClick={toggleModal} className="w-16 h-16 bg-electric rounded-full flex items-center justify-center shadow-[0_15px_30px_rgba(0,122,255,0.4)] animate-bounce">
            <Zap className="text-white fill-white" />
         </button>
      </div>

    </div>
  );
}
