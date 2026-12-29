'use client';

import Image from 'next/image';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { FaGithub, FaGitlab } from 'react-icons/fa6';
import type { ProjectItem } from '@/types/portfolio';
import { Reveal } from '@/components/animations/Reveal';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  filteredMode: boolean;
}

const DESKTOP_SPAN_CLASSES: Record<ProjectItem['bentoSpan'], string> = {
  4: 'md:col-span-1 lg:col-span-4',
  6: 'md:col-span-1 lg:col-span-6',
  8: 'md:col-span-2 lg:col-span-8',
  12: 'md:col-span-2 lg:col-span-12',
};

const TITLE_SIZE_CLASSES: Record<ProjectItem['bentoSpan'], string> = {
  4: 'text-[26px]',
  6: 'text-[26px] lg:text-[30px]',
  8: 'text-[28px] lg:text-[32px]',
  12: 'text-[30px] lg:text-[36px]',
};

export function ProjectCard({
  project,
  onSelect,
  filteredMode,
}: ProjectCardProps) {
  const isGithub = project.link.includes('github.com/');
  const isGitlab = project.link.includes('gitlab.com/');
  const isRepo = isGithub || isGitlab;
  const websiteUrl = project.demo || (!isRepo ? project.link : undefined);
  const isCompactDesktop = !filteredMode && project.bentoSpan === 4;
  const isWideCard = !filteredMode && project.bentoSpan >= 8;
  const isFullWidth = !filteredMode && project.bentoSpan === 12;

  const spanClass = filteredMode
    ? 'md:col-span-1 lg:col-span-6'
    : DESKTOP_SPAN_CLASSES[project.bentoSpan];

  const titleSizeClass = filteredMode
    ? 'text-[26px] lg:text-[28px]'
    : TITLE_SIZE_CLASSES[project.bentoSpan];

  return (
    <Reveal className={spanClass}>
      <article
        style={{ background: project.cardBg }}
        className={`group relative h-full overflow-hidden rounded-[16px] border border-[var(--border-color)] shadow-[var(--shadow-soft)] hover:-translate-y-1 hover:border-[var(--accent-primary)] hover:shadow-[var(--shadow-card-hover)] transition-[transform,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
          isFullWidth
            ? 'min-h-[340px] lg:min-h-[380px]'
            : project.bentoSpan >= 6
              ? 'min-h-[320px] lg:min-h-[350px]'
              : 'min-h-[310px] lg:min-h-[340px]'
        }`}
      >
        {/* Subtle luminous highlight sheen across top-left corner */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-20 size-56 rounded-full bg-white/60 blur-3xl"
        />

        {/* Stacked on mobile/tablet (<1024px); 12-col split on desktop */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch h-full">
          {/* Left Column: Project Information & Bottom-Aligned Actions */}
          <div
            className={`${
              isCompactDesktop
                ? 'lg:col-span-7 p-5 lg:p-6 lg:pr-2'
                : isWideCard
                  ? 'lg:col-span-5 p-6 lg:p-8'
                  : 'lg:col-span-6 p-6 lg:p-7'
            } ${
              isFullWidth ? 'lg:p-9' : ''
            } flex flex-col justify-between gap-5`}
          >
            <div className="flex flex-col gap-2.5 min-w-0">
              <span className="font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.08em] uppercase text-[var(--palette-steel-blue)]">
                {project.eyebrow}
              </span>

              <h3
                className={`font-sans font-bold tracking-[-0.02em] leading-[1.15] text-[var(--text-primary)] ${titleSizeClass}`}
              >
                {project.title}
              </h3>

              <span
                aria-hidden="true"
                className="inline-block w-3.5 h-[2px] -rotate-45 bg-[var(--accent-secondary)] my-1 origin-left"
              />

              <p className="font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[var(--text-secondary)]">
                {project.tagline}
              </p>
            </div>

            {/* Bottom-Aligned Action Controls */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[10px] bg-[var(--accent-primary)] border border-[var(--accent-primary)] text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] hover:border-[var(--accent-primary-hover)] text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-colors shadow-xs cursor-pointer"
              >
                <span>Case Study</span>
                <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
              </button>

              {isGithub && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="size-10 rounded-[10px] bg-white/95 border border-[var(--border-color)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors shadow-xs shrink-0"
                >
                  <FaGithub className="size-4.5" aria-hidden="true" />
                </a>
              )}

              {isGitlab && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitLab repository`}
                  className="size-10 rounded-[10px] bg-white/95 border border-[var(--border-color)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors shadow-xs shrink-0"
                >
                  <FaGitlab className="size-4.5" aria-hidden="true" />
                </a>
              )}

              {websiteUrl && (
                <a
                  href={websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-[10px] bg-white/95 border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] text-xs sm:text-[13px] font-semibold whitespace-nowrap transition-colors shadow-xs"
                >
                  <span>Visit Website</span>
                  <ExternalLink
                    className="size-3.5 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Bright, Full-Color, Unclipped Project Artwork */}
          <div
            className={`${
              isCompactDesktop
                ? 'lg:col-span-5 lg:pl-2 p-4 pt-0 lg:p-4 lg:pr-5'
                : isWideCard
                  ? 'lg:col-span-7 p-4 pt-0 lg:p-5'
                  : 'lg:col-span-6 p-4 pt-0 lg:p-5'
            } flex items-center justify-center lg:justify-end overflow-hidden`}
          >
            <div
              className={`relative w-full overflow-hidden rounded-[12px] border border-white/80 shadow-[0_12px_28px_-10px_rgba(16,28,42,0.18)] ${
                project.id === 'anvi-yarns'
                  ? 'aspect-[1400/711]'
                  : isFullWidth
                    ? 'aspect-square max-w-[350px]'
                    : isCompactDesktop
                      ? 'aspect-square max-w-[260px] lg:max-w-[210px] xl:max-w-[230px]'
                      : 'aspect-square max-w-[290px]'
              }`}
            >
              <Image
                src={project.image}
                alt={`${project.title} application preview`}
                fill
                sizes={
                  isFullWidth
                    ? '(max-width: 768px) 100vw, 420px'
                    : '(max-width: 768px) 100vw, 340px'
                }
                className={`object-cover object-center transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                  project.trimWhiteBorder
                    ? 'scale-[1.04] group-hover:scale-[1.07]'
                    : 'group-hover:scale-[1.03]'
                }`}
              />
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
