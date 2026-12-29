import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  duration = 0.75,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-64px' }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  index: string;
  heading: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  index,
  heading,
  subtitle,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`mb-14 md:mb-20 ${className}`}>
      <Reveal y={14} duration={0.6}>
        <div className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#1E293B] mb-6">
          <span className="font-mono text-[#0A1120] font-bold bg-[#F6F6F6] px-2.5 py-0.5 border border-[#6B7B94]/50">
            {index}
          </span>
          <span className="h-[1.5px] w-10 bg-[#334155]/60" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      </Reveal>
      <Reveal y={22} delay={0.06} duration={0.8}>
        <h2 className="font-editorial text-[clamp(2.5rem,6vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.02em] text-[#0A1120] max-w-4xl">
          {heading}
        </h2>
      </Reveal>
      {subtitle ? (
        <Reveal y={18} delay={0.14} duration={0.7}>
          <p className="mt-6 max-w-xl text-[15px] md:text-[16px] font-medium leading-relaxed text-[#1E293B]">
            {subtitle}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
