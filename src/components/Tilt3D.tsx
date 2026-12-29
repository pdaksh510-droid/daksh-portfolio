import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt angle in degrees */
  maxTilt?: number;
  /** Show interactive soft-blush specular glare following the cursor */
  glare?: boolean;
  /** Show subtle shadow elevation on hover */
  glowBorder?: boolean;
}

/**
 * GPU-accelerated interactive 3D perspective card with spring physics and specular glare.
 * Tuned for the #F6F6F6 / #FFE2E2 / #FFC7C7 / #AAAAAA palette.
 */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 9,
  glare = true,
  glowBorder = false,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBackground = useMotionTemplate`radial-gradient(400px circle at ${glareX} ${glareY}, rgba(255, 255, 255, 0.48), rgba(255, 226, 226, 0.25) 38%, transparent 72%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    if (!prefersReducedMotion) setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: '1200px' }} className={`relative ${className}`}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative w-full h-full will-change-transform ${
          glowBorder ? 'gradient-border-hover' : ''
        }`}
      >
        {children}

        {glare ? (
          <motion.div
            aria-hidden="true"
            style={{
              background: glareBackground,
              opacity: hovered ? 1 : 0,
            }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          />
        ) : null}
      </motion.div>
    </div>
  );
}

/**
 * Pure CSS 3D orbiting blush & grey rings floating behind the hero portrait.
 */
export function Orbit3D({ className = '' }: { className?: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ perspective: '1000px' }}
    >
      <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
        {/* Ring 1 — Petal Pink #FFC7C7 */}
        <div
          className={`absolute inset-0 rounded-full border-2 border-[#FFC7C7]/85 shadow-[0_0_32px_rgba(255,199,199,0.5)] ${
            prefersReducedMotion ? '' : 'orbit-ring-1'
          }`}
        >
          <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#FFC7C7] border border-[#AAAAAA]/60 shadow-[0_0_16px_rgba(255,199,199,0.95)]" />
        </div>

        {/* Ring 2 — Neutral Grey #AAAAAA */}
        <div
          className={`absolute inset-6 rounded-full border border-[#AAAAAA]/75 shadow-[0_0_24px_rgba(170,170,170,0.28)] ${
            prefersReducedMotion ? '' : 'orbit-ring-2'
          }`}
        >
          <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#AAAAAA] shadow-[0_0_12px_rgba(170,170,170,0.75)]" />
        </div>

        {/* Ring 3 — Blush #FFE2E2 */}
        <div
          className={`absolute inset-12 rounded-full border-2 border-[#FFE2E2] shadow-[0_0_28px_rgba(255,226,226,0.75)] ${
            prefersReducedMotion ? '' : 'orbit-ring-3'
          }`}
        >
          <span className="absolute -bottom-1.5 left-1/3 w-3 h-3 rounded-full bg-[#FFE2E2] border border-[#FFC7C7] shadow-[0_0_12px_rgba(255,199,199,0.8)]" />
        </div>

        {/* Core soft blush bloom */}
        <div className="absolute inset-16 rounded-full bg-[radial-gradient(circle,rgba(255,199,199,0.45),rgba(255,226,226,0.35)_45%,transparent_72%)] blur-2xl" />
      </div>
    </div>
  );
}
