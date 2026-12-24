import React from 'react';
import { motion } from 'framer-motion';

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Calm, GPU-composited fade-up entrance for below-the-fold sections and cards.
 * Uses a low viewport threshold (`0.08`) and `once: true` so tall mobile sections
 * never remain invisible. Automatically instant under `prefers-reduced-motion`.
 */
export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 18,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{
      duration: 0.65,
      delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Subtle antique-gold hairline rule with a gentle GPU-composited light shimmer.
 */
export const GoldShimmerLine: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative mx-auto h-px w-full overflow-hidden bg-[#B89658]/25 ${className}`}
    aria-hidden="true"
  >
    <div className="animate-gold-shimmer absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#DFD0B1] to-transparent" />
  </div>
);
