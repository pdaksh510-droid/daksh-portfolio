import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PERSONAL } from '../data/personal';
import { EDITORIAL_EASE } from './Reveal';
import { NeuralCanvas } from './NeuralCanvas';
import { Orbit3D, Tilt3D } from './Tilt3D';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative min-h-[100svh] bg-[#CFDAEB] flex flex-col justify-between pt-28 md:pt-32 pb-10 overflow-x-clip overflow-y-clip"
    >
      {/* Vivid Atmospheric Aurora Mesh Orbs (light navy + royal sky + petal rose) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-28 -right-24 w-[62vw] max-w-[880px] h-[62vw] max-h-[880px] rounded-full bg-[radial-gradient(circle,rgba(255,154,178,0.62)_0%,rgba(107,148,224,0.5)_42%,transparent_72%)] blur-3xl ${
          prefersReducedMotion ? '' : 'aurora-orb-1'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 -left-28 w-[56vw] max-w-[760px] h-[56vw] max-h-[760px] rounded-full bg-[radial-gradient(circle,rgba(78,125,204,0.56)_0%,rgba(255,186,202,0.42)_46%,transparent_74%)] blur-3xl ${
          prefersReducedMotion ? '' : 'aurora-orb-2'
        }`}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[50vw] max-w-[680px] h-[42vw] max-h-[520px] rounded-full bg-[radial-gradient(circle,rgba(196,165,232,0.34)_0%,transparent_70%)] blur-3xl"
      />

      {/* Crisp visible architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(20,43,82,0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,43,82,0.11) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 88% 82% at 50% 45%, #000 40%, transparent 100%)',
        }}
      />

      {/* Interactive AI/Data Science Constellation Network */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <NeuralCanvas />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14 flex-1 flex flex-col justify-center">
        {/* Top Metadata Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 md:pb-10 border-b border-[#AAAAAA]/45"
        >
          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#1E293B]">
            <span className="text-[#0A1120] font-semibold bg-[#FFE2E2] px-2.5 py-1 border border-[#FFC7C7]">
              {PERSONAL.primaryIdentity}
            </span>
            <span className="text-[#AAAAAA]" aria-hidden="true">
              /
            </span>
            <span>{PERSONAL.secondaryIdentity}</span>
          </div>
          <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-[#182640]">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-[#FFC7C7] opacity-90 animate-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FFC7C7] border border-[#AAAAAA]" />
            </span>
            <span>{PERSONAL.availability}</span>
          </div>
        </motion.div>

        {/* Main Asymmetric Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 items-center pt-10 md:pt-14 pb-10">
          {/* Left Typographic Monument — Full Name without Dot */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: titleY }}
            className="lg:col-span-7 xl:col-span-7 flex flex-col"
          >
            <div className="overflow-hidden pb-6 -mb-5">
              <motion.h1
                initial={prefersReducedMotion ? false : { y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
                className="font-editorial font-bold uppercase tracking-[-0.025em] select-none"
              >
                <span className="block text-[clamp(3.6rem,9.2vw,8.4rem)] leading-[0.9] text-[#0A1120]">
                  DAKSH
                </span>
                <span className="block text-[clamp(2.9rem,7.8vw,6.9rem)] leading-[1.12] pb-[0.16em] gradient-text-cool">
                  PRAJAPATI
                </span>
              </motion.h1>
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mt-7 md:mt-9 space-y-1.5"
            >
              {PERSONAL.heroHeadlineLines.map((line, i) => (
                <p
                  key={line}
                  className={
                    i === 1
                      ? 'gradient-text-aurora italic font-editorial text-[clamp(1.5rem,3vw,2.55rem)] leading-[1.2] tracking-[0.01em]'
                      : 'font-sans text-[clamp(1.05rem,2.1vw,1.7rem)] font-bold tracking-[0.08em] uppercase leading-[1.25] text-[#0A1120]'
                  }
                >
                  {line}
                </p>
              ))}
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EDITORIAL_EASE }}
              className="mt-7 max-w-[54ch] text-[15px] md:text-[16px] font-medium leading-[1.72] text-[#142038]"
            >
              {PERSONAL.heroDescription}
            </motion.p>

            {/* Primary Blush Gradient CTA */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42, ease: EDITORIAL_EASE }}
              className="mt-10 flex flex-wrap items-center gap-6 md:gap-8"
            >
              <a
                href="#work"
                className="group btn-gradient-cool inline-flex items-center gap-3 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.2em] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#0A1120] focus-visible:outline-offset-4"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#about"
                className="editorial-link text-[12px] font-medium uppercase tracking-[0.22em] text-[#0A1120] py-2 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#0A1120] focus-visible:outline-offset-4"
              >
                About Me
                <ArrowDownRight className="w-3.5 h-3.5 text-[#8A5A5A]" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Asymmetrical 3D Interactive Portrait + Orbiting 3D Rings */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: portraitY }}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.0, delay: 0.22, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 xl:col-span-5 relative flex justify-center lg:justify-end"
          >
            {/* 3D Orbiting Blush & Grey Rings */}
            <Orbit3D className="hidden sm:block absolute -inset-10 md:-inset-14 w-[calc(100%+5rem)] max-w-[540px] aspect-square mx-auto lg:ml-auto lg:mr-0 top-1/2 -translate-y-1/2 z-0" />

            <Tilt3D maxTilt={11} glare glowBorder className="relative z-10 w-full max-w-[410px]">
              <figure className="group relative p-2 bg-[#FFE2E2] border border-[#FFC7C7] shadow-[0_24px_60px_-24px_rgba(170,170,170,0.65)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F6F6F6] border border-[#AAAAAA]/35">
                  <img
                    src={PERSONAL.images.heroPortrait.src}
                    alt={PERSONAL.images.heroPortrait.alt}
                    className="w-full h-full object-cover object-[center_18%] portrait-editorial group-hover:scale-[1.04]"
                    loading="eager"
                    decoding="async"
                  />
                  {/* Soft bottom label pill floating in 3D */}
                  <div
                    className="absolute bottom-3 inset-x-3 bg-[#F6F6F6]/92 backdrop-blur-md border border-[#FFC7C7] px-3.5 py-2 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#0A1120]"
                    style={{ transform: 'translateZ(26px)' }}
                  >
                    <span className="font-semibold">{PERSONAL.fullName}</span>
                    <span className="text-[#24344D]">{PERSONAL.images.heroPortrait.caption}</span>
                  </div>
                </div>
              </figure>
            </Tilt3D>
          </motion.div>
        </div>
      </div>

      {/* Bottom Anchor Strip */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 lg:px-14 pt-6 border-t border-[#AAAAAA]/40 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-[#1E293B]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <span>{PERSONAL.location}</span>
          <span className="hidden sm:inline text-[#FFC7C7]" aria-hidden="true">
            •
          </span>
          <span>
            {PERSONAL.education.currentYear} · {PERSONAL.education.degree}, {PERSONAL.education.branch}
          </span>
        </div>

        <a
          href="#about"
          aria-label="Scroll down to About section"
          className="inline-flex items-center gap-3 text-[#0A1120] hover:opacity-70 transition-opacity"
        >
          <span>Scroll</span>
          <span className="block w-8 h-[2px] bg-[#FFC7C7]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
