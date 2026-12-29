import { PERSONAL } from '../data/personal';
import { Reveal, SectionHeader } from './Reveal';
import { Tilt3D } from './Tilt3D';

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-[#DFE7F3] border-t border-[#FFC7C7] py-24 md:py-32 lg:py-40 overflow-x-clip"
    >
      {/* Subtle Alabaster ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 w-[42vw] h-[42vw] max-w-[600px] max-h-[600px] rounded-full bg-[radial-gradient(circle,rgba(246,246,246,0.9),rgba(255,199,199,0.45)_50%,transparent_72%)] blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div id="about-heading">
          <SectionHeader
            index="02"
            eyebrow="About Me"
            heading={PERSONAL.aboutHeading}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-start">
          {/* Asymmetric Left 3D Portrait Column */}
          <Reveal className="lg:col-span-5" y={28} duration={0.85}>
            <figure className="group relative">
              <Tilt3D maxTilt={9} glare glowBorder>
                <div className="p-2 bg-[#F6F6F6] border border-[#AAAAAA]/45 shadow-[0_22px_50px_-24px_rgba(170,170,170,0.6)]">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#FFE2E2]">
                    <img
                      src={PERSONAL.images.aboutPortrait.src}
                      alt={PERSONAL.images.aboutPortrait.alt}
                      className="w-full h-full object-cover object-[center_18%] portrait-editorial group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </Tilt3D>
              <figcaption className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#1E293B]">
                <span>{PERSONAL.images.aboutPortrait.caption}</span>
                <span className="text-[#0A1120]">Tilt &amp; hover</span>
              </figcaption>
            </figure>

            {/* Quick Identity Ledger */}
            <div className="mt-10 pt-8 border-t border-[#AAAAAA]/55 grid grid-cols-2 gap-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#24344D]">Based In</p>
                <p className="mt-2 text-[14px] font-medium text-[#0A1120]">{PERSONAL.location}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#24344D]">Institution</p>
                <p className="mt-2 text-[14px] font-medium text-[#0A1120]">MLSU, Udaipur</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#24344D]">Program</p>
                <p className="mt-2 text-[14px] font-medium text-[#0A1120]">B.Tech CSE · Year II</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#24344D]">Disciplines</p>
                <p className="mt-2 text-[14px] font-medium text-[#0A1120]">Boxing · Karate · Wushu</p>
              </div>
            </div>
          </Reveal>

          {/* Right Narrative Column */}
          <div className="lg:col-span-7 lg:pl-6 xl:pl-12 flex flex-col justify-between">
            <div className="space-y-6 max-w-[60ch]">
              {PERSONAL.aboutParagraphs.map((paragraph, idx) => (
                <Reveal key={idx} delay={idx * 0.05} y={18} duration={0.7}>
                  <p
                    className={
                      idx === 0
                        ? 'font-editorial text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.35] text-[#0A1120]'
                        : 'text-[15.5px] md:text-[16.5px] font-medium leading-[1.78] text-[#142038]'
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Editorial Pull-Quote Statement */}
            <Reveal delay={0.25} y={22} className="mt-14 pt-10 border-t border-[#AAAAAA]/55">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#24344D] mb-4">
                Guiding Principle
              </p>
              <blockquote className="font-editorial italic text-[clamp(1.75rem,3.4vw,3rem)] font-semibold tracking-[0.02em] leading-[1.1] gradient-text-cool">
                “{PERSONAL.aboutMantra}”
              </blockquote>
              <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.24em] text-[#1E293B]">
                {PERSONAL.tagline}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
