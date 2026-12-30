'use client';

import Image from 'next/image';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { FaGithub, FaGitlab } from 'react-icons/fa6';
import type { ProjectItem } from '@/types/portfolio';

export type ProjectCardVariant =
  | 'hero-split'
  | 'vertical'
  | 'compact-split'
  | 'staggered'
  | 'wide-split'
  | 'full-banner';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  variant?: ProjectCardVariant;
  className?: string;
}

function ProjectMeta({
  project,
  titleSizeClass,
}: {
  project: ProjectItem;
  titleSizeClass: string;
}) {
  return (
    <div className="flex flex-col gap-2 min-w-0">
      <span className="font-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--palette-steel-blue)]">
        {project.eyebrow}
      </span>

      <h3
        className={`font-display font-bold tracking-[-0.025em] leading-[1.1] text-[var(--text-primary)] break-words ${titleSizeClass}`}
      >
        {project.title}
      </h3>

      <span
        aria-hidden="true"
        className="inline-block w-3 h-[2px] -rotate-45 bg-[var(--accent-secondary)] my-0.5 origin-left"
      />

      <p className="font-sans text-[13.5px] sm:text-[14.5px] leading-[1.52] text-[var(--text-primary)]/80">
        {project.tagline}
      </p>
    </div>
  );
}

function ProjectActions({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}) {
  const isGithub = project.link.includes('github.com/');
  const isGitlab = project.link.includes('gitlab.com/');
  const isRepo = isGithub || isGitlab;
  const websiteUrl = project.demo || (!isRepo ? project.link : undefined);

  return (
    <div className="flex flex-wrap items-center gap-2 pt-1">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="group/btn inline-flex items-center gap-2.5 h-9 pl-4 pr-1.5 rounded-full bg-[var(--accent-primary)] text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] text-[12.5px] font-semibold whitespace-nowrap transition-colors shadow-xs cursor-pointer"
      >
        <span>Case Study</span>
        <span className="size-6 rounded-full bg-white text-[var(--accent-primary)] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5">
          <ArrowUpRight className="size-3.5 stroke-[2.5]" aria-hidden="true" />
        </span>
      </button>

      {isGithub && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} GitHub repository`}
          className="size-9 rounded-full bg-white border border-[rgba(16,28,42,0.14)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors shadow-xs shrink-0"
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
          className="size-9 rounded-full bg-white border border-[rgba(16,28,42,0.14)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors shadow-xs shrink-0"
        >
          <FaGitlab className="size-4.5" aria-hidden="true" />
        </a>
      )}

      {websiteUrl && (
        <a
          href={websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-white border border-[rgba(16,28,42,0.14)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] text-[12.5px] font-semibold whitespace-nowrap transition-colors shadow-xs"
        >
          <span>Visit Website</span>
          <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function ProjectArtwork({
  project,
  className,
  sizes,
}: {
  project: ProjectItem;
  className: string;
  sizes: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <Image
        src={project.image}
        alt={`${project.title} application preview`}
        fill
        sizes={sizes}
        className="w-full h-full object-contain object-center transform-none"
      />
    </div>
  );
}

export function ProjectCard({
  project,
  onSelect,
  variant = 'compact-split',
  className = '',
}: ProjectCardProps) {
  const cardSurface =
    'group relative h-full overflow-hidden rounded-[22px] border border-[rgba(16,28,42,0.09)] shadow-[0_10px_28px_-14px_rgba(16,28,42,0.12)] hover:-translate-y-1 hover:border-[var(--accent-primary)]/45 hover:shadow-[var(--shadow-card-hover)] transition-[transform,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none motion-reduce:hover:translate-y-0';

  if (variant === 'hero-split') {
    return (
      <article
        style={{ background: project.cardBg }}
        className={`${cardSurface} p-5 sm:p-6 lg:p-7 ${className}`}
      >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 h-full">
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 h-full py-1">
            <ProjectMeta
              project={project}
              titleSizeClass="text-[28px] sm:text-[32px] lg:text-[34px]"
            />
            <ProjectActions project={project} onSelect={onSelect} />
          </div>

          <div className="lg:col-span-8 flex items-center justify-center lg:justify-end">
            <ProjectArtwork
              project={project}
              className="aspect-video rounded-[16px] border border-white/80 shadow-[0_14px_32px_-12px_rgba(16,28,42,0.18)]"
              sizes="(max-width: 1024px) 100vw, 600px"
            />
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'vertical') {
    return (
      <article
        style={{ background: project.cardBg }}
        className={`${cardSurface} flex flex-col justify-between p-4 sm:p-5 gap-4 ${className}`}
      >
        <ProjectArtwork
          project={project}
          className="w-full aspect-square rounded-[14px] border border-white/75 shadow-xs shrink-0"
          sizes="(max-width: 768px) 100vw, 400px"
        />

        <div className="flex-1 flex flex-col justify-between gap-4 px-1 pb-1">
          <ProjectMeta
            project={project}
            titleSizeClass="text-[23px] sm:text-[26px]"
          />
          <ProjectActions project={project} onSelect={onSelect} />
        </div>
      </article>
    );
  }

  if (variant === 'staggered') {
    return (
      <article
        style={{ background: project.cardBg }}
        className={`${cardSurface} p-5 flex flex-col justify-between gap-4 ${className}`}
      >
        <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3.5">
          <div className="sm:col-span-6 min-w-0">
            <ProjectMeta
              project={project}
              titleSizeClass="text-[20px] sm:text-[22px]"
            />
          </div>
          <div className="sm:col-span-6 flex justify-end">
            <ProjectArtwork
              project={project}
              className="w-full aspect-square rounded-[13px] border border-white/75 shadow-xs"
              sizes="(max-width: 768px) 100vw, 220px"
            />
          </div>
        </div>

        <ProjectActions project={project} onSelect={onSelect} />
      </article>
    );
  }

  if (variant === 'wide-split') {
    const isAnvi = project.id === 'anvi-yarns';
    return (
      <article
        style={{ background: project.cardBg }}
        className={`${cardSurface} p-5 sm:p-6 lg:p-7 ${className}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-5 h-full">
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 h-full min-w-0">
            <ProjectMeta
              project={project}
              titleSizeClass="text-[23px] sm:text-[26px]"
            />
            <ProjectActions project={project} onSelect={onSelect} />
          </div>
          <div className="lg:col-span-7 flex justify-end">
            <ProjectArtwork
              project={project}
              className={`w-full rounded-[14px] border border-white/80 shadow-sm ${
                isAnvi ? 'aspect-[1400/711]' : 'aspect-square max-w-[290px]'
              }`}
              sizes="(max-width: 1024px) 100vw, 460px"
            />
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'full-banner') {
    return (
      <article
        style={{ background: project.cardBg }}
        className={`${cardSurface} p-5 sm:p-6 lg:p-8 ${className}`}
      >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 h-full">
          <div className="lg:col-span-7 flex flex-col justify-between gap-5 h-full py-1">
            <ProjectMeta
              project={project}
              titleSizeClass="text-[28px] sm:text-[32px] lg:text-[36px]"
            />
            <ProjectActions project={project} onSelect={onSelect} />
          </div>

          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end">
            <ProjectArtwork
              project={project}
              className="w-full max-w-[330px] aspect-square rounded-[16px] border border-white/80 shadow-[0_14px_32px_-12px_rgba(16,28,42,0.18)]"
              sizes="(max-width: 1024px) 100vw, 350px"
            />
          </div>
        </div>
      </article>
    );
  }

  /* Default: 'compact-split' */
  const isLandscape = project.id === 'neoassets-horizon';
  return (
    <article
      style={{ background: project.cardBg }}
      className={`${cardSurface} p-5 flex flex-col justify-between gap-4 ${className}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-3.5 h-full">
        <div className="sm:col-span-7 flex flex-col justify-between gap-4 h-full min-w-0">
          <ProjectMeta
            project={project}
            titleSizeClass="text-[20px] xl:text-[22px]"
          />
          <ProjectActions project={project} onSelect={onSelect} />
        </div>
        <div className="sm:col-span-5 flex justify-end">
          <ProjectArtwork
            project={project}
            className={`w-full rounded-[13px] border border-white/75 shadow-xs ${
              isLandscape ? 'aspect-video' : 'aspect-square'
            }`}
            sizes="(max-width: 768px) 100vw, 240px"
          />
        </div>
      </div>
    </article>
  );
}
