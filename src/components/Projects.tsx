import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import {
  PRACTICE_REPOS,
  PROJECT_CATEGORIES,
  PROJECTS,
  PROJECTS_EMPTY_STATE,
  PROJECTS_HEADING,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects';
import { PERSONAL } from '../data/personal';
import { EDITORIAL_EASE, Reveal, SectionHeader } from './Reveal';
import { Tilt3D } from './Tilt3D';

interface ProjectCardProps {
  project: ProjectItem;
  featured?: boolean;
}

/**
 * Reusable 3D Project Card supporting image, title, description, technologies, GitHub URL & live preview URL.
 */
export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <Tilt3D maxTilt={6} glare glowBorder className="h-full">
      <article className="group flex flex-col h-full bg-[#FFE2E2]/45 border border-[#FFC7C7] transition-colors duration-500 hover:border-[#AAAAAA]">
        {/* Visual Frame */}
        <div
          className={`relative overflow-hidden bg-[#FFE2E2] border-b border-[#FFC7C7] ${
            featured ? 'aspect-[16/10]' : 'aspect-[16/10]'
          }`}
        >
          {project.image ? (
            <>
              <img
                src={project.image}
                alt={project.imageAlt ?? `${project.title} preview`}
                className="w-full h-full object-cover portrait-editorial group-hover:scale-[1.04]"
                loading="lazy"
                decoding="async"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1120]/25 via-transparent to-transparent"
              />
            </>
          ) : (
            /* Blush-Alabaster Typographic Plate for repositories without uploaded screenshots yet */
            <div className="relative w-full h-full flex flex-col justify-end p-7 md:p-9 pt-20 bg-[radial-gradient(ellipse_at_top_right,#FFC7C7_0%,#FFE2E2_48%,#F6F6F6_100%)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.28]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(170,170,170,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(170,170,170,0.45) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />
              <div className="relative">
                <p className="font-editorial text-[clamp(3.2rem,5.5vw,5rem)] font-bold leading-none tracking-[-0.03em] gradient-text-cool opacity-80 transition-all duration-500 group-hover:opacity-100 select-none">
                  {project.monogram}
                </p>
                <p className="mt-2 font-editorial italic text-xl md:text-2xl text-[#142038] group-hover:text-[#0A1120] transition-colors">
                  {project.subtitle}
                </p>
                <div className="mt-4 pt-3 border-t border-[#AAAAAA]/65 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#182640]">
                  <span className="font-mono font-medium text-[#0A1120]">{project.repoName}</span>
                  <span>GitHub Repository</span>
                </div>
              </div>
            </div>
          )}

          {/* Top-left Index & Category Tag */}
          <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] bg-[#F6F6F6]/92 backdrop-blur-md text-[#0A1120] border border-[#AAAAAA]/55 px-2.5 py-1">
              {project.index} · {project.year}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] bg-[#FFE2E2]/92 backdrop-blur-md text-[#0A1120] border border-[#FFC7C7] px-2.5 py-1">
              {project.category}
            </span>
          </div>
        </div>

        {/* Editorial Content */}
        <div className="flex-1 flex flex-col justify-between p-6 md:p-8 lg:p-9 bg-[#F6F6F6]">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-editorial text-[clamp(1.85rem,2.6vw,2.5rem)] font-semibold leading-[1.08] text-[#0A1120]">
                  {project.title}
                </h3>
                <p className="mt-1 text-[12px] uppercase tracking-[0.18em] text-[#24344D]">
                  {project.subtitle}
                </p>
              </div>
              <a
                href={project.liveUrl ?? project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} ${project.liveUrl ? 'live site' : 'source repository'} (opens in a new tab)`}
                className="shrink-0 w-10 h-10 inline-flex items-center justify-center border border-[#AAAAAA] bg-[#FFE2E2] text-[#0A1120] transition-all duration-300 group-hover:bg-[#FFC7C7] group-hover:border-[#0A1120]"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <p className="mt-5 text-[14.5px] md:text-[15px] font-medium leading-[1.7] text-[#142038]">
              {project.description}
            </p>

            <ul className="mt-5 space-y-1.5 border-l-2 border-[#FFC7C7] pl-4">
              {project.highlights.map((item) => (
                <li key={item} className="text-[13px] text-[#182640] leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Footer: Stack & Links */}
          <div className="mt-8 pt-6 border-t border-[#AAAAAA]/40 space-y-5">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] uppercase tracking-[0.16em] text-[#0A1120] border border-[#FFC7C7] px-2.5 py-1 bg-[#FFE2E2]/70"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
                className="editorial-link text-[11px] font-medium uppercase tracking-[0.2em] text-[#0A1120]"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live preview of ${project.title} (opens in a new tab)`}
                  className="editorial-link text-[11px] font-medium uppercase tracking-[0.2em] text-[#1E293B] hover:text-[#0A1120]"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Preview</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </article>
    </Tilt3D>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const githubSocial = PERSONAL.socials.find((s) => s.id === 'github');

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative bg-[#CFDAEB] border-t border-[#6B7B94]/40 py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div
          id="work-heading"
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 md:mb-16"
        >
          <SectionHeader
            index="05"
            eyebrow="Selected Work"
            heading={PROJECTS_HEADING}
            subtitle="Real repositories pulled directly from my GitHub profile — built while exploring frontend engineering, cloud backends, and creative software ideas."
            className="!mb-0"
          />

          {githubSocial ? (
            <Reveal delay={0.14}>
              <a
                href={githubSocial.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={githubSocial.ariaLabel}
                className="editorial-link text-[11px] font-medium uppercase tracking-[0.22em] text-[#0A1120] shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>github.com/{githubSocial.handle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Reveal>
          ) : null}
        </div>

        {/* Category Filter Tabs */}
        <Reveal delay={0.1} className="mb-12 border-b border-[#AAAAAA]/45 overflow-x-auto">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex items-center gap-7 min-w-max pb-4"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count =
                category === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-4 -mb-4 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#0A1120] focus-visible:outline-offset-4 ${
                    isSelected
                      ? 'text-[#0A1120] font-semibold'
                      : 'text-[#1E293B] hover:text-[#0A1120]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="ml-2 font-mono text-[10px] text-[#1E293B]">
                    {String(count).padStart(2, '0')}
                  </span>
                  {isSelected ? (
                    <motion.span
                      layoutId="project-tab-indicator"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#FFC7C7] border-b border-[#AAAAAA]/50"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetrical Editorial Gallery OR Authentic Empty State */}
        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <motion.div
              key={activeCategory}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-8"
            >
              {filteredProjects.map((project, idx) => {
                const colSpan =
                  activeCategory === 'All'
                    ? idx === 0
                      ? 'lg:col-span-7'
                      : idx === 1
                        ? 'lg:col-span-5'
                        : 'lg:col-span-6'
                    : 'lg:col-span-6';

                return (
                  <div key={project.id} className={colSpan}>
                    <ProjectCard project={project} featured={idx === 0} />
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${activeCategory}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              className="border border-dashed border-[#AAAAAA] bg-[#FFE2E2]/55 px-8 py-20 md:py-28 text-center"
            >
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#1E293B] mb-5">
                {activeCategory} · In Exploration
              </p>
              <h3 className="font-editorial text-[clamp(2rem,4vw,3.4rem)] font-bold tracking-[-0.015em] text-[#0A1120] max-w-2xl mx-auto leading-[1.08]">
                {PROJECTS_EMPTY_STATE.headline}
              </h3>
              <p className="mt-5 text-[15px] md:text-[16px] leading-relaxed text-[#1E293B] max-w-lg mx-auto">
                {PROJECTS_EMPTY_STATE.description}
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="mt-8 btn-gradient-cool inline-flex items-center gap-2 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] cursor-pointer"
              >
                View All Repositories
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Curiosity Callout */}
        <Reveal delay={0.1} className="mt-16 border-t border-b border-[#AAAAAA]/45 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#24344D]">
                Currently Building
              </p>
              <p className="mt-3 font-editorial text-2xl md:text-3xl font-semibold text-[#0A1120] leading-[1.15]">
                {PROJECTS_EMPTY_STATE.headline}
              </p>
            </div>
            <div className="lg:col-span-6">
              <p className="text-[15px] leading-relaxed text-[#1E293B] max-w-[58ch]">
                {PROJECTS_EMPTY_STATE.description} Future Artificial Intelligence and Data Science
                experiments will be added directly through{' '}
                <code className="font-mono text-[12px] text-[#0A1120] bg-[#FFE2E2] px-1.5 py-0.5">
                  src/data/projects.ts
                </code>
                .
              </p>
            </div>
            <div className="lg:col-span-2 lg:text-right">
              <span className="inline-block font-mono text-[10px] uppercase tracking-[0.22em] text-[#0A1120] bg-[#FFE2E2] border border-[#FFC7C7] px-3 py-1.5">
                Next Up · AI / DS
              </span>
            </div>
          </div>
        </Reveal>

        {/* Smaller Practice & Learning Repositories */}
        <Reveal delay={0.15} className="mt-12">
          <p className="text-[10px] uppercase tracking-[0.26em] text-[#24344D] mb-5">
            GitHub Archive · Learning &amp; Practice
          </p>
          <div className="divide-y divide-[#AAAAAA]/40 border-y border-[#AAAAAA]/40">
            {PRACTICE_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors hover:bg-[#FFE2E2]/55 px-3 -mx-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                  <span className="font-mono text-[13px] font-medium text-[#0A1120] group-hover:underline underline-offset-4">
                    {repo.name}
                  </span>
                  <span className="text-[13.5px] text-[#1E293B]">{repo.description}</span>
                </div>
                <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-[#24344D] shrink-0">
                  <span>{repo.focus}</span>
                  <span className="font-mono">{repo.year}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0A1120] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
