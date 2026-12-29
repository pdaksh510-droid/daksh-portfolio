import { PERSONAL } from '../data/personal';
import { Reveal, SectionHeader } from './Reveal';
import { Tilt3D } from './Tilt3D';

export function Education() {
  const { education } = PERSONAL;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative bg-[#CFDAEB] border-t border-[#6B7B94]/40 py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div id="education-heading">
          <SectionHeader
            index="03"
            eyebrow="Education & Academic Journey"
            heading={education.heading}
            subtitle="Building a rigorous Computer Science foundation while actively exploring Artificial Intelligence, Data Science, and practical software creation."
          />
        </div>

        {/* Academic Timeline Entry */}
        <Reveal className="border-t border-b border-[#AAAAAA]/50 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-baseline">
            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] gradient-text-aurora font-semibold">
                Current Status
              </p>
              <p className="mt-2 font-editorial text-2xl md:text-3xl font-semibold text-[#0A1120]">
                {education.currentYear}
              </p>
            </div>

            <div className="lg:col-span-6">
              <h3 className="font-editorial text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.1] text-[#0A1120]">
                {education.university}
              </h3>
              <p className="mt-3 text-[15px] md:text-[16px] text-[#1E293B]">
                {education.degree} — {education.branch}
              </p>
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <span className="inline-block text-[11px] uppercase tracking-[0.22em] text-[#0A1120] border border-[#FFC7C7] bg-[#FFE2E2] px-4 py-2 font-medium">
                Undergraduate
              </span>
            </div>
          </div>
        </Reveal>

        {/* Giant Editorial 3D Academic Metric Plates */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.metrics.map((metric, idx) => (
            <Reveal key={metric.id} delay={idx * 0.08} y={24}>
              <Tilt3D maxTilt={7} glare glowBorder className="h-full">
                <div className="h-full border border-[#FFC7C7] bg-[linear-gradient(155deg,#FFE2E2_0%,#F6F6F6_100%)] p-8 md:p-10 flex flex-col justify-between transition-colors hover:border-[#AAAAAA]">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#1E293B] mb-8">
                    <span>{metric.label}</span>
                    <span className="font-mono text-[#0A1120]">0{idx + 1}</span>
                  </div>

                  <p className="font-editorial text-[clamp(3.8rem,6.6vw,5.8rem)] font-bold leading-none tracking-[-0.03em] gradient-text-cool tabular-nums">
                    {metric.value}
                  </p>

                  <div className="mt-8 pt-5 border-t border-[#AAAAAA]/45 flex items-center justify-between gap-4">
                    <p className="text-[13px] font-medium text-[#0A1120]">{metric.detail}</p>
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#1E293B]">
                      {metric.note}
                    </span>
                  </div>
                </div>
              </Tilt3D>
            </Reveal>
          ))}
        </div>

        {/* Authenticity Note */}
        <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[12px] text-[#1E293B]">
          <p>
            Academic record kept strictly accurate and editable via{' '}
            <code className="font-mono text-[11px] text-[#0A1120] bg-[#FFE2E2] px-1.5 py-0.5">
              src/data/personal.ts
            </code>
            .
          </p>
          <p className="uppercase tracking-[0.2em] text-[10px]">
            Verified Academic Figures Only
          </p>
        </Reveal>
      </div>
    </section>
  );
}
