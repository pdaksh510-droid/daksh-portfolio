import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SKILL_CATEGORIES, SKILLS_HEADING, type SkillStage } from '../data/skills';
import { EDITORIAL_EASE, Reveal, SectionHeader } from './Reveal';

const STAGE_STYLES: Record<SkillStage, string> = {
  'Hands-on': 'text-[#0A1120] border-[#8A8A8A] bg-[#FFC7C7]/85',
  Learning: 'text-[#0A1120] border-[#AAAAAA] bg-[#F6F6F6]',
  'Core Trait': 'text-[#0F1B33] border-[#AAAAAA] bg-[#F6F6F6]/65',
};

export function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative bg-[#DFE7F3] border-t border-[#FFC7C7] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div
          id="expertise-heading"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 md:mb-20"
        >
          <SectionHeader
            index="04"
            eyebrow="Skills & Expertise"
            heading={SKILLS_HEADING}
            subtitle="An honest snapshot of what I practice today, what I am actively learning, and the mindset I bring to every team."
            className="!mb-0"
          />

          <Reveal delay={0.18} className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.2em]">
            {(['Hands-on', 'Learning', 'Core Trait'] as SkillStage[]).map((stage) => (
              <span key={stage} className={`px-3 py-1.5 border ${STAGE_STYLES[stage]}`}>
                {stage}
              </span>
            ))}
          </Reveal>
        </div>

        {/* Interactive Editorial Ledger */}
        <div className="border-t border-[#AAAAAA]/55 divide-y divide-[#AAAAAA]/45">
          {SKILL_CATEGORIES.map((category, idx) => {
            const isDimmed = hoveredCategory !== null && hoveredCategory !== category.id;

            return (
              <Reveal key={category.id} delay={idx * 0.05} y={18}>
                <motion.div
                  onMouseEnter={() => setHoveredCategory(category.id)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  animate={prefersReducedMotion ? undefined : { opacity: isDimmed ? 0.52 : 1 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="group py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start transition-colors"
                >
                  {/* Number + Category Title */}
                  <div className="lg:col-span-5 flex items-baseline gap-6 md:gap-8">
                    <span className="font-mono text-[12px] tracking-[0.2em] text-[#0A1120] bg-[#F6F6F6] border border-[#FFC7C7] px-2 py-0.5 font-semibold shrink-0">
                      {category.number}
                    </span>
                    <div>
                      <h3 className="font-editorial text-[clamp(1.9rem,3.2vw,2.85rem)] font-bold leading-[1.05] text-[#0A1120] transition-transform duration-500 ease-out group-hover:translate-x-1.5">
                        {category.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#1E293B] max-w-sm">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Skill List (no fake percentages) */}
                  <div className="lg:col-span-7">
                    <ul className="flex flex-wrap gap-3">
                      {category.items.map((skill) => (
                        <li
                          key={skill.name}
                          className="group/item inline-flex items-center gap-3 border border-[#AAAAAA]/50 bg-[#F6F6F6] px-4 py-2.5 transition-all duration-300 hover:border-[#0A1120] hover:bg-[#FFC7C7]/45 hover:-translate-y-0.5 hover:shadow-[0_10px_22px_-12px_rgba(170,170,170,0.65)]"
                        >
                          <span className="text-[13.5px] md:text-[14px] font-medium text-[#0A1120]">
                            {skill.name}
                          </span>
                          <span
                            className={`text-[9px] uppercase tracking-[0.18em] px-1.5 py-0.5 border ${STAGE_STYLES[skill.stage]}`}
                          >
                            {skill.stage}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
