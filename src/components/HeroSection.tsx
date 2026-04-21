import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Play, ArrowRight, Zap, Sparkles } from 'lucide-react';

export const HeroSection = ({ onCta }: { onCta: () => void }) => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 px-6 overflow-hidden">
      {/* Background aurora effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] pointer-events-none z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric/20 blur-[120px] rounded-full animate-aurora overflow-hidden" />
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-cyan-glow/10 blur-[100px] rounded-full animate-pulse-glow" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel mb-8"
        >
          <div className="flex -space-x-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            ))}
          </div>
          <span className="text-[10px] md:text-xs font-bold tracking-[0.15em] uppercase text-gray-300">
             <span className="text-white">OVER 2000+</span> RECONSTRUCTIVE SYSTEMS DEPLOYED
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-8 max-w-5xl mx-auto"
        >
          We'll Optimize Your Entire <span className="text-gradient-blue italic">Backend Infrastructure</span> So You Can Boost Revenue By 30% <span className="text-white/50">Without Any New Traffic</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Completely Done-For-You AI Intake & Sales Infrastructure Build. Stop Losing $30k Cases During Surgery Blocks With Our <span className="text-white font-semibold underline decoration-electric/50">Clinical Leak Discovery Protocol™</span>.
        </motion.p>

        {/* VSL (Video Sales Letter) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden glass-panel group cursor-pointer mb-12 shadow-[0_40px_100px_rgba(0,122,255,0.15)]"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-electric/10 via-transparent to-cyan-glow/5 group-hover:opacity-100 opacity-60 transition-opacity" />
          
          <div className="aspect-video relative flex items-center justify-center overflow-hidden">
             {/* Tech Grid Overlay */}
             <div className="absolute inset-0 opacity-20 pointer-events-none" 
                  style={{ backgroundImage: 'linear-gradient(#ffffff05 1px, transparent 1px), linear-gradient(90deg, #ffffff05 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
             
             {/* Play Button */}
             <div className="relative z-10">
                <div className="absolute inset-0 bg-electric blur-2xl opacity-40 animate-pulse-glow" />
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-20 h-20 md:w-24 md:h-24 bg-white/10 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center relative z-20 group-hover:bg-electric transition-colors"
                >
                   <Play className="fill-white w-8 h-8 md:w-10 md:h-10 ml-1" />
                </motion.div>
             </div>

             {/* UI Indicators */}
             <div className="absolute top-6 right-6 flex items-center gap-2 glass-panel px-3 py-1.5 rounded-lg opacity-60">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-mono tracking-widest">LIVE_SURGICAL_PROTOCOL.EXE</span>
             </div>
             
             <div className="absolute bottom-6 left-6 text-left opacity-60 space-y-1">
                <h4 className="text-xs font-bold text-electric uppercase tracking-widest">CASE_MONITOR_v4.2</h4>
                <p className="text-[10px] font-mono">ENCRYPTING INTAKE CHANNELS...</p>
             </div>
          </div>
        </motion.div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col items-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 122, 255, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={onCta}
            className="group relative px-10 py-6 bg-gradient-to-r from-electric to-cyan-glow rounded-2xl text-xl font-extrabold tracking-tight flex items-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <span>Schedule Selection Call</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </motion.button>
          
          <p className="mt-6 text-sm text-gray-500 flex items-center gap-2">
            <Zap className="w-4 h-4 text-electric" /> 7-Day Protocol Audit Included. Zero Retainers Required.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
