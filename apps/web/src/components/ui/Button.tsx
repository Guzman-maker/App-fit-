import React from 'react';
import { motion } from 'framer-motion';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' };

export const Button: React.FC<ButtonProps> = ({ className = '', variant = 'primary', children, ...rest }) => {
  const base = 'btn inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary-400';
  const styles = variant === 'primary' ? 'btn-primary hover:brightness-110' : 'bg-transparent hover:bg-white/10';
  return (
    <motion.button whileTap={{ scale: 0.98 }} className={`${base} ${styles} ${className}`} {...rest}>
      {children}
    </motion.button>
  );
};
