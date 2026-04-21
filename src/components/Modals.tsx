import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, CheckCircle2, Cpu, Lock, AlertOctagon } from 'lucide-react';
import { Button } from './ui/Button';

export const ConversionModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  const loadingTexts = [
    "Analyzing practice infrastructure...",
    "Allocating AI intake agents...",
    "Securing secondary phone lines...",
    "Mapping revenue leak points..."
  ];

  const handleSubmitStep1 = () => setStep(2);

  const handleSubmitStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
  };

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              window.location.href = "https://calendly.com/";
            }, 500);
            return 100;
          }
          return prev + 1;
        });
      }, 40);
      return () => clearInterval(interval);
    }
  }, [loading]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-3xl" 
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-xl glass border-white/10 rounded-[2.5rem] p-10 md:p-12 shadow-2xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
              <motion.div className="h-full bg-electric" initial={{ width: 0 }} animate={{ width: `${(step / 2) * 100}%` }} />
            </div>

            <button onClick={onClose} className="absolute top-8 right-8 text-gray-500 hover:text-white">
              <X className="w-6 h-6" />
            </button>

            {!loading ? (
              <div className="relative z-10">
                {step === 1 ? (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
                    <div>
                      <h3 className="text-3xl font-extrabold mb-4">Practice Profiling</h3>
                      <p className="text-gray-400">Select your current full-arch surgical volume to calibrate the diagnostic MRI:</p>
                    </div>
                    <div className="space-y-4">
                      {['0–5 cases / month', '5–10 cases / month', '10+ cases / month (Scaling)'].map((opt) => (
                        <button 
                          key={opt}
                          onClick={handleSubmitStep1}
                          className="w-full p-6 bg-white/5 border border-white/10 rounded-2xl text-left hover:bg-white/10 hover:border-electric transition-all group flex items-center justify-between"
                        >
                          <span className="font-semibold text-gray-300 group-hover:text-white">{opt}</span>
                          <ChevronRight className="w-5 h-5 text-gray-600 group-hover:text-electric" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                     <div>
                       <div className="flex items-center gap-2 text-electric mb-4">
                          <CheckCircle2 className="w-5 h-5" />
                          <span className="text-xs font-bold uppercase tracking-widest">Diagnostic profile matched</span>
                       </div>
                       <h3 className="text-3xl font-extrabold mb-4">Initialize Audit</h3>
                       <p className="text-gray-400 text-sm">Where should we send the 7-day clinical integration details?</p>
                     </div>
                     <form onSubmit={handleSubmitStep2} className="space-y-4">
                        <input required type="text" placeholder="Dr. Full Name" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:border-electric outline-none" />
                        <input required type="text" placeholder="Practice Name" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:border-electric outline-none" />
                        <input required type="tel" placeholder="Direct Mobile (We text your integration key)" className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-gray-600 focus:border-electric outline-none" />
                        <Button variant="primary" size="lg" className="w-full mt-4" glow>Deploy AI Specialist</Button>
                        <div className="flex items-center justify-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest">
                           <Lock className="w-3 h-3" /> Secure HIPAA compliant data channel
                        </div>
                     </form>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="py-20 text-center space-y-10">
                <div className="relative inline-flex mb-8">
                  <div className="absolute inset-0 bg-electric blur-2xl opacity-20 animate-pulse" />
                  <div className="w-24 h-24 rounded-full border-2 border-white/10 border-t-electric animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Cpu className="w-10 h-10 text-electric" />
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-xl font-bold tracking-tight text-white h-8 overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.span 
                        key={loadingTexts[Math.floor((progress / 100) * (loadingTexts.length - 1))]}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        className="block"
                      >
                        {loadingTexts[Math.floor((progress / 100) * (loadingTexts.length - 1))]}
                      </motion.span>
                    </AnimatePresence>
                  </p>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div className="h-full bg-electric" initial={{ width: 0 }} animate={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const ExitIntentModal = ({ isOpen, onClose, onAudit }: { isOpen: boolean; onClose: () => void; onAudit: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center px-6">
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-danger/20 backdrop-blur-3xl" 
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="relative w-full max-w-2xl glass border-danger/30 rounded-[3rem] p-12 text-center overflow-hidden"
          >
             <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-danger blur-[80px] opacity-20" />
             <div className="relative z-10 flex flex-col items-center">
                <AlertOctagon className="w-20 h-20 text-danger mb-8 animate-float" strokeWidth={1} />
                <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tighter">Your Phone Lines<br />Are Leaking.</h2>
                <p className="text-xl text-gray-400 mb-10 max-w-md mx-auto">
                   Every missed inquiry is $30,000 lost to your competitor. Do not let another surgical case go to voicemail.
                </p>
                <div className="flex flex-col w-full gap-4">
                   <button 
                     onClick={() => { onClose(); onAudit(); }}
                     className="w-full py-5 bg-white text-danger font-extrabold text-xl rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all"
                   >
                     Deploy Emergency Audit
                   </button>
                   <button onClick={onClose} className="text-xs text-gray-600 uppercase font-bold tracking-widest hover:text-white transition-colors">
                      No thanks, I'll keep losing cases to missed calls.
                   </button>
                </div>
             </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
