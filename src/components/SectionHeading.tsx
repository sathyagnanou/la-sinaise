import { motion } from 'motion/react';
import type { ReactNode } from 'react';

type Props = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
};

export function SectionHeading({ eyebrow, title, children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-12 sm:mb-16"
    >
      <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-[#69B53F] mb-4">{eyebrow}</p>
      <h2 className="text-3xl sm:text-5xl text-[#1F3A1F] mb-6 max-w-4xl mx-auto">{title}</h2>
      <div className="w-24 h-1 bg-gradient-to-r from-[#69B53F] to-[#8FAE7B] mx-auto"></div>
      {children && (
        <div className="mt-8 space-y-4 text-base sm:text-lg text-[#1F3A1F]/70 max-w-3xl mx-auto leading-relaxed">
          {children}
        </div>
      )}
    </motion.div>
  );
}
