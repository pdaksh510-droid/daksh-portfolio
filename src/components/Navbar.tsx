import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL } from '../data/personal';
import { EDITORIAL_EASE } from './Reveal';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#CFDAEB]/90 backdrop-blur-xl border-b border-[#6B7B94]/45 py-3.5 shadow-[0_10px_30px_-20px_rgba(80,70,70,0.4)]'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-14 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            aria-label={`${PERSONAL.fullName} — Back to top`}
            className="font-editorial text-[19px] sm:text-[22px] xl:text-[25px] font-semibold tracking-[0.06em] uppercase text-[#0A1120] leading-[1.2] pb-[0.08em] whitespace-nowrap hover:opacity-75 transition-opacity focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#0A1120] focus-visible:outline-offset-4"
          >
            {PERSONAL.brandWordmark}
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative text-[10.5px] uppercase tracking-[0.18em] whitespace-nowrap transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#0A1120] focus-visible:outline-offset-4 ${
                    isActive
                      ? 'text-[#0A1120] font-semibold'
                      : 'text-[#1E293B] hover:text-[#0A1120]'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-dot"
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="absolute left-0 right-0 -bottom-2 h-[2px] bg-[#FFC7C7] border-b border-[#AAAAAA]/40"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="hidden sm:inline-flex lg:hidden items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#0A1120] bg-[#FFE2E2] border border-[#FFC7C7] px-4 py-2 hover:bg-[#FFC7C7] transition-colors"
            >
              Connect
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#AAAAAA] bg-[#FFE2E2] text-[#0A1120] hover:bg-[#FFC7C7] transition-colors focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#0A1120]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Blush Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 bg-[#CFDAEB] flex flex-col justify-between px-6 pt-28 pb-10 lg:hidden overflow-y-auto"
          >
            <nav
              aria-label="Mobile Primary"
              className="flex flex-col divide-y divide-[#AAAAAA]/40 border-y border-[#AAAAAA]/40"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.45, ease: EDITORIAL_EASE }}
                    className={`py-4 flex items-baseline justify-between group ${
                      isActive ? 'text-[#0A1120] bg-[#FFE2E2]/70 px-3 -mx-3' : 'text-[#1E293B] hover:text-[#0A1120]'
                    }`}
                  >
                    <span className="font-editorial text-3xl font-bold tracking-[-0.01em]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#2B3C57]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="pt-8 flex flex-col gap-3">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#1E293B]">
                {PERSONAL.location} · B.Tech CSE
              </p>
              <div className="flex flex-wrap gap-5">
                {PERSONAL.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.external ? '_blank' : undefined}
                    rel={social.external ? 'noopener noreferrer' : undefined}
                    aria-label={social.ariaLabel}
                    className="text-[12px] uppercase tracking-[0.2em] text-[#0A1120] editorial-link"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
