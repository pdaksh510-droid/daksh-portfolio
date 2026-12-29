import {
  BEYOND_CODE_DESCRIPTION,
  BEYOND_CODE_HEADING,
  DISCIPLINES,
} from '../data/achievements';
import { Reveal, SectionHeader } from './Reveal';
import { Tilt3D } from './Tilt3D';

export function BeyondCode() {
  return (
    <section
      id="beyond-code"
      aria-labelledby="beyond-code-heading"
      className="relative bg-[#CFDAEB] border-t border-[#6B7B94]/40 py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div id="beyond-code-heading">
          <SectionHeader
            index="07"
            eyebrow="Beyond The Screen"
            heading={BEYOND_CODE_HEADING}
            subtitle={BEYOND_CODE_DESCRIPTION}
          />
        </div>

        {/* Soft Blush Editorial 3D Discipline Triptych */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {DISCIPLINES.map((discipline, idx) => (
            <Reveal
              key={discipline.id}
              delay={idx * 0.08}
              y={26}
              className={idx === 1 ? 'md:mt-12' : ''}
            >
              <Tilt3D maxTilt={9} glare glowBorder>
                <article className="group relative border border-[#FFC7C7] bg-[#F6F6F6] overflow-hidden flex flex-col justify-between transition-colors duration-500 hover:border-[#AAAAAA]">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[radial-gradient(circle_at_50%_38%,#FFC7C7_0%,#FFE2E2_42%,#F6F6F6_84%)]">
                    {discipline.image ? (
                      <>
                        <img
                          src={discipline.image}
                          alt={discipline.imageAlt ?? `${discipline.name} photograph`}
                          className="w-full h-full object-cover portrait-editorial group-hover:scale-[1.04]"
                          loading="lazy"
                          decoding="async"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#F6F6F6]/70 via-transparent to-transparent"
                        />
                      </>
                    ) : (
                      <>
                        <div
                          aria-hidden="true"
                          className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-[#AAAAAA]/50 transition-transform duration-700 group-hover:scale-110"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-[#F6F6F6] transition-transform duration-700 group-hover:scale-95"
                        />

                        <div className="absolute inset-0 p-7 flex flex-col justify-between">
                          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#1E293B]">
                            <span className="font-mono text-[#0A1120] bg-[#F6F6F6]/90 px-2 py-0.5 border border-[#FFC7C7] font-semibold">
                              {discipline.number}
                            </span>
                            <span>Discipline</span>
                          </div>

                          <div className="text-center">
                            <p className="font-editorial text-[clamp(3.2rem,5vw,4.5rem)] font-bold leading-none tracking-[-0.02em] text-[#0A1120] transition-transform duration-500 group-hover:-translate-y-1">
                              {discipline.name}
                            </p>
                            <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#1E293B]">
                              {discipline.focus}
                            </p>
                          </div>

                          <div className="pt-4 border-t border-[#AAAAAA]/45 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] text-[#1E293B]">
                            <span>Personal Photo Reserved</span>
                            <span className="font-mono text-[#0A1120]">{discipline.number} / 03</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Editorial Reflection */}
                  <div className="p-7 border-t border-[#FFC7C7] bg-[#F6F6F6]">
                    {discipline.image ? (
                      <div className="mb-3 flex items-baseline justify-between gap-4">
                        <h3 className="font-editorial text-3xl font-semibold text-[#0A1120]">
                          {discipline.name}
                        </h3>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#1E293B]">
                          {discipline.focus}
                        </span>
                      </div>
                    ) : null}
                    <p className="text-[14px] font-medium leading-[1.7] text-[#142038]">
                      {discipline.reflection}
                    </p>
                  </div>
                </article>
              </Tilt3D>
            </Reveal>
          ))}
        </div>

        {/* Minimal Editorial Footnote */}
        <Reveal delay={0.2} className="mt-12 text-[12px] text-[#1E293B] flex flex-wrap items-center justify-between gap-4">
          <p>
            No fabricated imagery — these frames are ready for authentic training photos whenever
            added to{' '}
            <code className="font-mono text-[11px] text-[#0A1120] bg-[#FFE2E2] px-1.5 py-0.5">
              src/data/achievements.ts
            </code>
            .
          </p>
          <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#0A1120]">
            Focus · Patience · Consistency
          </span>
        </Reveal>
      </div>
    </section>
  );
}
