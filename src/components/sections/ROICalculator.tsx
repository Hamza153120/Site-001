import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

export const ROICalculator = () => {
  const [caseValue, setCaseValue] = useState(30000);
  const [missedCalls, setMissedCalls] = useState(3);
  const [conversion, setConversion] = useState(20);
  const [annualLoss, setAnnualLoss] = useState(0);

  useEffect(() => {
    const loss = missedCalls * 52 * (conversion / 100) * caseValue;
    setAnnualLoss(loss);
  }, [caseValue, missedCalls, conversion]);

  return (
    <section id="roi" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-gray-900/50 to-deep-space/50 border border-white/10 rounded-[3rem] p-8 md:p-20 overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-electric to-transparent" />
          
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div>
                <h2 className="text-4xl md:text-6xl font-extrabold mb-6">The Real Cost<br />Of Being "Busy."</h2>
                <p className="text-gray-400 text-xl">Adjust the parameters to map the annual bleed happening in your practice right now.</p>
              </div>

              <div className="space-y-10">
                <InputGroup label="Average Case Value" value={caseValue} min={15000} max={60000} step={5000} prefix="$" onChange={setCaseValue} />
                <InputGroup label="Missed High-Ticket Calls / Week" value={missedCalls} min={1} max={20} suffix=" Calls" onChange={setMissedCalls} />
                <InputGroup label="Consult Conversion Rate" value={conversion} min={5} max={50} suffix="%" onChange={setConversion} />
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-danger/10 blur-[100px] rounded-full pointer-events-none animate-pulse-glow" />
              <div className="relative glass-card p-12 rounded-[2.5rem] border-white/10 text-center">
                <span className="text-sm font-bold tracking-widest uppercase text-danger mb-6 block">Documented Annual Bleed</span>
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={annualLoss}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-5xl md:text-8xl font-display font-extrabold text-white mb-8 tracking-tighter"
                  >
                    ${annualLoss.toLocaleString()}
                  </motion.div>
                </AnimatePresence>
                <p className="text-gray-400 mb-10 text-lg leading-relaxed">
                  This revenue is currently being gift-wrapped for your competitors. Our Protocol captures it while you're in surgery.
                </p>
                <Button size="xl" className="w-full" glow>Deploy AI Capture Layer</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const InputGroup = ({ label, value, min, max, step = 1, prefix = '', suffix = '', onChange }: any) => (
  <div className="space-y-6">
    <div className="flex justify-between items-end">
      <label className="text-sm font-bold tracking-widest uppercase text-gray-500">{label}</label>
      <span className="text-2xl font-display font-bold text-electric">{prefix}{value.toLocaleString()}{suffix}</span>
    </div>
    <div className="relative h-2 group">
      <div className="absolute inset-0 bg-white/5 rounded-full" />
      <motion.div 
        className="absolute inset-y-0 left-0 bg-electric rounded-full"
        initial={{ width: '0%' }}
        animate={{ width: `${((value - min) / (max - min)) * 100}%` }}
      />
      <input 
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute inset-0 w-full opacity-0 cursor-pointer"
      />
      <div 
        className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white border-4 border-electric rounded-full shadow-lg pointer-events-none transition-transform group-hover:scale-125"
        style={{ left: `calc(${((value - min) / (max - min)) * 100}% - 12px)` }}
      />
    </div>
  </div>
);
