import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero = ({ onAudit }: { onAudit: () => void }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden px-6">
      <motion.div style={{ y: y1, opacity }} className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8"
        >
          <ShieldCheck className="w-4 h-4 text-electric" />
          <span className="text-xs font-bold tracking-widest uppercase text-electric">FOR FULL-ARCH SURGEONS ONLY</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-8xl font-display font-extrabold text-center leading-[1] mb-8 tracking-tighter"
        >
          Stop <span className="text-danger italic text-glow-red">Bleeding</span> $30k Cases<br />
          To Your Front Desk.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-2xl text-gray-400 text-center max-w-3xl mb-12 leading-relaxed"
        >
          You are the sole revenue generator. When you're in surgery, your business is offline. 
          We install a high-precision AI Intake Layer that catches every high-ticket patient you're currently losing.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col md:flex-row gap-6 mb-20"
        >
          <Button variant="primary" size="xl" glow onClick={onAudit}>
            Run Free 7-Day Audit
          </Button>
          <Button variant="secondary" size="xl">
            See ROI Mapping
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden glass border-white/20 group perspective-1000"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-electric/10 to-transparent pointer-events-none group-hover:opacity-100 transition-opacity" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              className="w-24 h-24 rounded-full bg-electric/20 backdrop-blur-xl border border-electric/30 flex items-center justify-center cursor-pointer relative"
            >
              <div className="absolute inset-0 bg-electric blur-2xl opacity-40 group-hover:opacity-70 transition-opacity" />
              <Play className="w-10 h-10 fill-white text-white relative z-10 ml-1" />
            </motion.div>
          </div>
          <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between opacity-50">
             <div className="flex gap-2">
                <div className="w-2 h-2 rounded-full bg-electric animate-pulse" />
                <span className="text-[10px] font-mono tracking-widest uppercase">Protocol MRI Initialized</span>
             </div>
             <span className="text-[10px] font-mono">04:12 / 12:00</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};
