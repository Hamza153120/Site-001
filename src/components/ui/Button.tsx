import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'glass';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  glow?: boolean;
  children?: React.ReactNode;
  className?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  glow = false,
  className = '', 
  ...props 
}: ButtonProps) => {
  const variants = {
    primary: "bg-electric text-white shadow-[0_0_20px_rgba(0,122,255,0.3)] hover:bg-electric-hover",
    secondary: "bg-white/10 text-white border border-white/20 hover:bg-white/20",
    danger: "bg-danger text-white shadow-[0_0_20px_rgba(255,59,48,0.3)] hover:opacity-90",
    glass: "glass-card text-white hover:bg-white/10"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm rounded-lg",
    md: "px-6 py-3 text-base rounded-xl",
    lg: "px-8 py-4 text-lg rounded-2xl",
    xl: "px-10 py-5 text-xl rounded-[2rem] font-bold"
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`relative inline-flex items-center justify-center transition-all duration-300 font-semibold overflow-hidden group ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {glow && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      )}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};
