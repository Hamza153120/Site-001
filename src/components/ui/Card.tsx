import React from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
  border?: 'default' | 'danger' | 'electric';
}

export const Card = ({ children, className = '', delay = 0, hover = true, border = 'default' }: CardProps) => {
  const borderStyles = {
    default: "border-white/10",
    danger: "border-t-2 border-t-danger border-white/10",
    electric: "border-t-2 border-t-electric border-white/10"
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hover ? { y: -10, scale: 1.02 } : {}}
      className={`glass-card p-8 group transition-all duration-500 ${borderStyles[border]} ${className}`}
    >
      {children}
    </motion.div>
  );
};

export const BackgroundAura = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-electric/10 blur-[120px] rounded-full animate-aurora opacity-30" />
    <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-electric/5 blur-[150px] rounded-full animate-aurora opacity-20" style={{ animationDirection: 'reverse' }} />
    <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] bg-danger/5 blur-[100px] rounded-full opacity-10 animate-pulse-glow" />
  </div>
);
