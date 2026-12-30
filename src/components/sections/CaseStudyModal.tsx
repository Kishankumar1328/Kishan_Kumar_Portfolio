
'use client';

import { useEffect } from 'react';
import type { RefObject } from 'react';
import Image from 'next/image';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  returnFocusRef?: RefObject<HTMLElement | null>;
}

const GLASS_CARD_CLASS =
  'rounded-[24px] bg-white/60 backdrop-blur-[16px] [-webkit-backdrop-filter:blur(16px)] border border-white/85 px-6 py-5 shadow-[0_8px_24px_-16px_rgba(16,28,42,0.08)] flex flex-col gap-3';

export function CaseStudyModal({
  project,
  onClose,
  returnFocusRef,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    document.documentElement.classList.add('no-scroll');
    document.body.classList.add('no-scroll');
    return () => {
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    };
  }, [project]);

  const isRepo =
    Boolean(project?.link.includes('github.com/')) ||
    Boolean(project?.link.includes('gitlab.com/'));

  const subtitleLabel = project
    ? project.eyebrow.trim().toLowerCase() ===
      project.category.trim().toLowerCase()
      ? project.eyebrow
      : `${project.eyebrow} · ${project.category}`
    : '';

  const hasSeparateDemo = Boolean(
    project?.demo && project.demo !== project.link
  );
  const isAnviYarns = project?.id === 'anvi-yarns';
  const isNeoAssets = project?.id === 'neoassets-horizon';

  return (
    <DialogPrimitive.Root
      open={Boolean(project)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="case-study-overlay fixed inset-0 z-50 bg-[#101C2A]/35 backdrop-blur-md" />

        <DialogPrimitive.Content
          data-lenis-prevent=""
          onCloseAutoFocus={(e) => {
            if (returnFocusRef?.current) {
              e.preventDefault();
              returnFocusRef.current.focus();
            }
          }}
          className="case-study-dialog fixed left-1/2 top-1/2 z-50 w-[min(95vw,1600px)] max-h-[94dvh] -translate-x-1/2 -translate-y-1/2 overflow-y-auto overflow-x-hidden rounded-[24px] md:rounded-[32px] border border-white/85 p-5 sm:p-6 lg:p-7 text-[var(--text-primary)] shadow-[0_24px_64px_-20px_rgba(16,28,42,0.22)] focus:outline-none backdrop-blur-xl"
          style={{
            background:
              'radial-gradient(circle at 12% 10%, rgba(209, 227, 245, 0.88) 0%, transparent 45%), radial-gradient(circle at 88% 12%, rgba(245, 228, 207, 0.74) 0%, transparent 44%), radial-gradient(circle at 84% 88%, rgba(217, 203, 232, 0.68) 0%, transparent 46%), rgba(245, 242, 237, 0.94)',
          }}
        >
          {project && (
            <div className="relative flex flex-col gap-4 lg:gap-5">
              {/* Pinned Top-Right Rounded Close Button */}
              <div className="sticky top-0 z-30 flex justify-end -mb-10 pointer-events-none">
                <DialogPrimitive.Close
                  aria-label="Close case study modal"
                  className="pointer-events-auto size-10 rounded-[12px] bg-white/80 backdrop-blur-md border border-white/95 flex items-center justify-center text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:bg-white transition-colors shadow-xs cursor-pointer"
                >
                  <X className="size-5" aria-hidden="true" />
                </DialogPrimitive.Close>
              </div>

              {/* Centered Header */}
              <header className="text-center max-w-[840px] mx-auto px-12 flex flex-col gap-2">
                <span className="font-sans text-[12px] sm:text-[13px] font-medium tracking-[0.12em] uppercase text-[var(--accent-primary)]">
                  {subtitleLabel}
                </span>

                <DialogPrimitive.Title className="font-sans font-bold tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] text-[clamp(1.8rem,3.6vw,3.15rem)]">
                  {project.title}
                </DialogPrimitive.Title>

                <DialogPrimitive.Description className="font-sans text-[clamp(0.94rem,1.12vw,1.06rem)] leading-[1.55] text-[var(--text-secondary)] max-w-[740px] mx-auto">
                  {project.summary}
                </DialogPrimitive.Description>
              </header>

              {/* Full-Width Seamless Feathered Artwork Banner */}
              <div className="relative w-full h-[210px] sm:h-[255px] lg:h-[295px] rounded-[24px] border border-white/85 bg-white/45 overflow-hidden flex items-center justify-center shadow-[0_8px_28px_-16px_rgba(16,28,42,0.10)]">
                {/* Soft atmospheric blurred artwork echo so all ratios blend naturally */}
                <Image
                  src={project.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  priority
                  sizes="320px"
                  className="object-cover object-center blur-2xl opacity-25 scale-110 pointer-events-none select-none"
                  style={{
                    maskImage:
                      'radial-gradient(ellipse at center, #000 32%, transparent 88%)',
                    WebkitMaskImage:
                      'radial-gradient(ellipse at center, #000 32%, transparent 88%)',
                  }}
                />

                {/* Sharp Uncropped Artwork with Feathered Edges Melting into Banner */}
                <div className="relative z-10 h-full w-full flex items-center justify-center px-2 py-1 sm:py-1.5">
                  <div
                    className={`relative h-full max-w-full ${
                      isAnviYarns
                        ? 'aspect-[1400/711]'
                        : isNeoAssets
                          ? 'aspect-video'
                          : 'aspect-square'
                    }`}
                    style={{
                      maskImage: isAnviYarns
                        ? 'linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 95%, transparent 100%)'
                        : 'linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 8%, #000 92%, transparent 100%)',
                      WebkitMaskImage: isAnviYarns
                        ? 'linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 5%, #000 95%, transparent 100%)'
                        : 'linear-gradient(to right, transparent 0%, #000 18%, #000 82%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 8%, #000 92%, transparent 100%)',
                      maskComposite: 'intersect',
                      WebkitMaskComposite: 'source-in',
                    }}
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} application preview`}
                      fill
                      priority
                      sizes="(max-width: 768px) 92vw, 960px"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
              </div>

              {/* Main 12-Column Dashboard Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch">
                {/* Row 1: Problem Statement (4 cols) */}
                <section
                  aria-labelledby="modal-problem-heading"
                  className={`${GLASS_CARD_CLASS} md:col-span-1 lg:col-span-4`}
                >
                  <h3
                    id="modal-problem-heading"
                    className="font-sans text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#101C2A]"
                  >
                    Problem Statement
                  </h3>
                  <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.6] text-[#536476]">
                    {project.problem}
                  </p>
                </section>

                {/* Row 1: Solution & Implementation (4 cols) */}
                <section
                  aria-labelledby="modal-solution-heading"
                  className={`${GLASS_CARD_CLASS} md:col-span-1 lg:col-span-4`}
                >
                  <h3
                    id="modal-solution-heading"
                    className="font-sans text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#101C2A]"
                  >
                    Solution &amp; Implementation
                  </h3>
                  <p className="font-sans text-[15px] sm:text-[15.5px] leading-[1.6] text-[#536476]">
                    {project.solution}
                  </p>
                </section>

                {/* Row 1: Key Features (4 cols) */}
                <section
                  aria-labelledby="modal-features-heading"
                  className={`${GLASS_CARD_CLASS} md:col-span-2 lg:col-span-4`}
                >
                  <h3
                    id="modal-features-heading"
                    className="font-sans text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#101C2A]"
                  >
                    Key Features
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 font-sans text-[15px] sm:text-[15.5px] leading-[1.55] text-[#536476]"
                      >
                        <span
                          className="size-1.5 rounded-full bg-[var(--accent-secondary)] mt-[9px] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Row 2: Verified Outcomes (5 cols) */}
                <section
                  aria-labelledby="modal-outcomes-heading"
                  className={`${GLASS_CARD_CLASS} md:col-span-2 lg:col-span-5`}
                >
                  <h3
                    id="modal-outcomes-heading"
                    className="font-sans text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#101C2A]"
                  >
                    Verified Outcomes
                  </h3>
                  <ul className="flex flex-col gap-2.5">
                    {project.results.map((res) => (
                      <li
                        key={res}
                        className="flex items-start gap-2.5 font-sans text-[15px] sm:text-[15.5px] leading-[1.55] text-[#101C2A] font-medium"
                      >
                        <CheckCircle2
                          className="size-[18px] text-[var(--accent-secondary)] mt-[3px] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Row 2: Technology Stack & Project Actions (7 cols) */}
                <section
                  aria-labelledby="modal-tech-heading"
                  className="md:col-span-2 lg:col-span-7 rounded-[24px] bg-white/60 backdrop-blur-[16px] [-webkit-backdrop-filter:blur(16px)] border border-white/85 px-6 py-5 shadow-[0_8px_24px_-16px_rgba(16,28,42,0.08)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5"
                >
                  <div className="flex flex-col gap-3 min-w-0">
                    <h3
                      id="modal-tech-heading"
                      className="font-sans text-[20px] sm:text-[22px] font-bold tracking-[-0.02em] text-[#101C2A]"
                    >
                      Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-[10px] bg-[var(--palette-powder-blue)]/55 border border-[var(--palette-steel-blue)]/18 font-sans text-[13px] text-[var(--text-primary)] font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="hidden sm:block w-px self-stretch bg-[rgba(16,28,42,0.09)] shrink-0"
                  />

                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-2.5 shrink-0">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[12px] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--text-on-accent)] text-[14px] sm:text-[14.5px] font-semibold whitespace-nowrap transition-colors shadow-xs w-full sm:w-auto"
                    >
                      <span>{isRepo ? 'Open Repository' : 'Visit Website'}</span>
                      <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                    </a>

                    {hasSeparateDemo && project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[12px] bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--text-on-accent)] text-[14px] sm:text-[14.5px] font-semibold whitespace-nowrap transition-colors shadow-xs w-full sm:w-auto"
                      >
                        <span>View Live Demo</span>
                        <ArrowUpRight
                          className="size-4 shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                  </div>
                </section>
              </div>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
