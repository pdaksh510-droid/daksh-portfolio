import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PERSONAL } from '../data/personal';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#C3D0E5] border-t border-[#6B7B94]/50 pt-20 pb-12">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#AAAAAA]/45 items-end">
          <div className="lg:col-span-7">
            <a
              href="#home"
              className="font-editorial text-[clamp(2.8rem,6.8vw,6.2rem)] font-bold uppercase leading-[1.12] pb-[0.16em] tracking-[-0.03em] gradient-text-cool inline-block hover:opacity-85 transition-opacity"
            >
              {PERSONAL.brandWordmark}
            </a>
            <p className="mt-6 text-[11px] font-medium tracking-[0.28em] uppercase text-[#182640]">
              {PERSONAL.footerStatement}
            </p>
            <p className="mt-2 font-editorial italic text-lg text-[#24344D]">
              Less noise. More identity. More substance.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#0A1120] mb-4">
                Navigate
              </h3>
              <ul className="space-y-2.5 text-xs tracking-[0.16em] uppercase text-[#1E293B]">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="hover:text-[#0A1120] transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#0A1120] mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5 text-xs tracking-[0.16em] uppercase text-[#1E293B]">
                {PERSONAL.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={social.ariaLabel}
                      className="hover:text-[#0A1120] transition-colors"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] tracking-[0.22em] uppercase text-[#24344D]">
          <p>
            &copy; {year} {PERSONAL.fullName}. All rights reserved.
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-[#0A1120] bg-[#FFE2E2] border border-[#FFC7C7] px-3.5 py-2 hover:bg-[#FFC7C7] transition-colors"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
