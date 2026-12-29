import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Award, Download, ExternalLink, FileText, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  ACHIEVEMENTS_HEADING,
  CERTIFICATES,
  type AchievementPhoto,
  type CertificateItem,
} from '../data/achievements';
import { EDITORIAL_EASE, Reveal, SectionHeader } from './Reveal';
import { Tilt3D } from './Tilt3D';

export function Achievements() {
  const [selectedPhoto, setSelectedPhoto] = useState<AchievementPhoto | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedPhoto && !selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
        setSelectedCert(null);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedPhoto, selectedCert]);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative bg-[#DFE7F3] border-t border-[#FFC7C7] py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div id="achievements-heading">
          <SectionHeader
            index="06"
            eyebrow="Achievements, Events & Certificates"
            heading={ACHIEVEMENTS_HEADING}
            subtitle="Hackathons, developer community gatherings, and verified training certificates that mark steady progress."
          />
        </div>

        {/* Editorial Achievement Timeline */}
        <div className="border-t border-[#AAAAAA]/55 divide-y divide-[#AAAAAA]/45">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} y={24} className="py-12 md:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Left Index & Status Badge */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.22em] text-[#1E293B]">
                    <span className="font-mono text-[#0A1120] bg-[#F6F6F6] border border-[#FFC7C7] px-2 py-0.5 font-semibold">
                      {item.index}
                    </span>
                    <span className="h-px w-6 bg-[#AAAAAA]" aria-hidden="true" />
                    <span>{item.category}</span>
                  </div>

                  <h3 className="font-editorial text-[clamp(2rem,3.3vw,3rem)] font-semibold leading-[1.05] text-[#0A1120]">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] border px-3.5 py-1.5 border-[#AAAAAA] text-[#0A1120] bg-[#F6F6F6]">
                      <Award className="w-3.5 h-3.5" />
                      {item.status}
                    </span>
                    {item.dateLabel ? (
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1E293B]">
                        {item.dateLabel}
                      </span>
                    ) : null}
                  </div>

                  <p className="text-[13px] font-medium text-[#182640] pt-1">{item.organization}</p>
                </div>

                {/* Right Description & Authentic Event Photographs */}
                <div className="lg:col-span-8">
                  <p className="text-[15.5px] font-medium leading-[1.75] text-[#142038] max-w-[62ch]">
                    {item.description}
                  </p>

                  {item.photos.length > 0 ? (
                    <div
                      className={`mt-8 grid gap-4 md:gap-5 ${
                        item.photos.length === 2
                          ? 'grid-cols-1 sm:grid-cols-2'
                          : 'grid-cols-1 sm:grid-cols-3'
                      }`}
                    >
                      {item.photos.map((photo) => (
                        <figure key={photo.src} className="group">
                          <Tilt3D maxTilt={7} glare>
                            <button
                              type="button"
                              onClick={() => setSelectedPhoto(photo)}
                              aria-label={`Inspect photograph: ${photo.alt}`}
                              className="block w-full aspect-[3/4] overflow-hidden bg-[#F6F6F6] p-1.5 border border-[#FFC7C7] cursor-zoom-in focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#0A1120] focus-visible:outline-offset-2"
                            >
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-full object-cover object-top portrait-editorial group-hover:scale-[1.04]"
                                loading="lazy"
                                decoding="async"
                              />
                            </button>
                          </Tilt3D>
                          <figcaption className="mt-2.5 text-[10px] uppercase tracking-[0.18em] text-[#1E293B]">
                            {photo.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Verified Completion Certificates */}
        <Reveal delay={0.1} className="mt-20 pt-14 border-t border-[#AAAAAA]/55">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#1E293B] mb-3">
                Verified Training Records
              </p>
              <h3 className="font-editorial text-[clamp(1.85rem,3vw,2.75rem)] font-bold text-[#0A1120] leading-none">
                Completion Certificates.
              </h3>
            </div>
            <p className="text-[12px] text-[#1E293B]">
              Click any certificate to inspect the original PDF document.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {CERTIFICATES.map((cert) => (
              <Tilt3D key={cert.id} maxTilt={7} glare glowBorder className="h-full">
                <div className="group h-full border border-[#FFC7C7] bg-[#F6F6F6] p-7 md:p-9 flex flex-col justify-between gap-8 transition-colors duration-300 hover:border-[#0A1120]">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.22em] text-[#1E293B]">
                      <span className="inline-flex items-center gap-2 text-[#0A1120] font-medium">
                        <FileText className="w-3.5 h-3.5" />
                        {cert.issuer}
                      </span>
                      <span className="font-mono">{cert.completedDate}</span>
                    </div>

                    <h4 className="mt-6 font-editorial text-[clamp(1.65rem,2.4vw,2.2rem)] font-semibold leading-[1.15] text-[#0A1120]">
                      {cert.title}
                    </h4>
                    <p className="mt-3 text-[13.5px] text-[#1E293B]">
                      Awarded to <span className="text-[#0A1120] font-medium">{cert.awardedTo}</span>
                    </p>
                    <p className="mt-1 text-[12px] text-[#1E293B]">{cert.signatory}</p>
                  </div>

                  <div className="pt-5 border-t border-[#AAAAAA]/40 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="editorial-link text-[11px] font-medium uppercase tracking-[0.2em] text-[#0A1120] cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Preview Certificate</span>
                    </button>
                    <a
                      href={cert.pdfUrl}
                      download
                      className="editorial-link text-[11px] font-medium uppercase tracking-[0.2em] text-[#142038] hover:text-[#0A1120]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </Tilt3D>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.alt}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-[#0A1120]/80 backdrop-blur-md flex items-center justify-center p-4 md:p-10"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close photograph viewer"
              className="absolute top-6 right-6 w-11 h-11 inline-flex items-center justify-center border border-[#FFC7C7] bg-[#F6F6F6] text-[#0A1120] hover:bg-[#FFC7C7] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <motion.figure
              initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl max-h-[88vh] flex flex-col items-center"
            >
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                className="max-h-[78vh] w-auto object-contain border-4 border-[#FFE2E2]"
              />
              <figcaption className="mt-4 text-[11px] uppercase tracking-[0.22em] text-[#F6F6F6] text-center">
                {selectedPhoto.caption}
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* PDF Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} PDF preview`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-[#0A1120]/80 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.97, opacity: 0 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#F6F6F6] border border-[#FFC7C7] flex flex-col h-[84vh]"
            >
              <div className="px-6 py-4 border-b border-[#AAAAAA]/45 bg-[#FFE2E2] flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#1E293B]">
                    {selectedCert.issuer} · {selectedCert.completedDate}
                  </p>
                  <h4 className="font-editorial text-2xl font-semibold text-[#0A1120]">
                    {selectedCert.title}
                  </h4>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-2 border border-[#AAAAAA] bg-[#F6F6F6] px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] text-[#0A1120] hover:bg-[#FFC7C7] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate viewer"
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#AAAAAA] bg-[#F6F6F6] text-[#0A1120] hover:bg-[#FFC7C7] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="relative flex-1 bg-[#F6F6F6] overflow-hidden">
                <object
                  data={selectedCert.pdfUrl}
                  type="application/pdf"
                  aria-label={selectedCert.title}
                  className="w-full h-full"
                >
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-[#F6F6F6]">
                    <FileText className="w-10 h-10 text-[#AAAAAA] mb-5" />
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#1E293B]">
                      {selectedCert.issuer}
                    </p>
                    <h5 className="mt-3 font-editorial text-3xl md:text-4xl font-bold text-[#0A1120]">
                      {selectedCert.title}
                    </h5>
                    <p className="mt-3 text-sm text-[#182640]">
                      Awarded to {selectedCert.awardedTo} · Completed {selectedCert.completedDate}
                    </p>
                    <p className="mt-1 text-xs text-[#24344D]">{selectedCert.signatory}</p>
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                      <a
                        href={selectedCert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gradient-cool inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] font-semibold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Open Original PDF
                      </a>
                      <a
                        href={selectedCert.pdfUrl}
                        download
                        className="inline-flex items-center gap-2 border border-[#AAAAAA] text-[#0A1120] bg-[#F6F6F6] px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] hover:bg-[#FFE2E2] transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download PDF
                      </a>
                    </div>
                  </div>
                </object>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
