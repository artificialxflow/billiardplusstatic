import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
}

export const Button = ({ children, variant = 'primary', className = '', onClick, type = 'button' }: ButtonProps) => {
  const baseStyles = 'rounded-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer relative overflow-hidden group';
  
  const variants = {
    primary: 'gold-gradient text-black px-10 py-4 text-lg hover:brightness-110 shadow-xl shadow-luxury-gold/20',
    secondary: 'bg-white/5 border border-white/10 px-10 py-4 text-lg hover:bg-white/10',
    outline: 'px-5 py-2 border border-luxury-gold text-luxury-gold text-sm hover:bg-luxury-gold hover:text-black',
    ghost: 'bg-transparent text-white/50 hover:text-white hover:bg-white/5 px-4 py-2 text-sm'
  };

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};

export const SectionTitle = ({ title, subtitle, centered = true }: { title: string, subtitle?: string, centered?: boolean }) => {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <motion.span 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-luxury-gold uppercase tracking-[0.2em] text-sm font-semibold mb-2 block"
      >
        {subtitle}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-l from-white via-white to-white/50"
      >
        {title}
      </motion.h2>
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: centered ? 80 : 40 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className={`h-1 bg-luxury-gold mt-4 ${centered ? 'mx-auto' : ''}`}
      />
    </div>
  );
};
