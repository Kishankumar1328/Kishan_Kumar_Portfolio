'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { PROJECT_FILTERS, PROJECTS } from '@/data/projects';
import type { ProjectFilterCategory, ProjectItem } from '@/types/portfolio';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-spacing scroll-mt-[60px] md:scroll-mt-[72px] border-b border-[var(--border-color)]"
      style={{
        background:
          'linear-gradient(180deg, var(--bg-primary) 0%, rgba(217,203,232,0.22) 48%, var(--bg-primary) 100%)',
      }}
    >
      <div className="container-shell flex flex-col gap-8">
        {/* Section Heading: Barlow Condensed 800, 56–64px */}
        <div className="flex items-center gap-5">
          <h2
            id="projects-heading"
            className="font-[family-name:var(--font-barlow)] font-extrabold text-[44px] sm:text-[56px] lg:text-[64px] leading-none tracking-[-0.01em] uppercase text-[var(--text-primary)] shrink-0"
          >
            FEATURED <span className="text-[var(--accent-primary)]">PROJECTS</span>
          </h2>
          <span className="h-px flex-1 bg-[var(--border-color)]" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="hidden sm:inline-block font-mono text-lg font-bold tracking-[0.15em] text-[var(--accent-secondary)] shrink-0"
          >
            {'///'}
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-2 rounded-[10px] text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)] border-[var(--accent-primary)] font-semibold shadow-xs'
                      : 'bg-[var(--bg-glass-strong)] text-[var(--text-secondary)] border-[var(--border-color)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)]/50'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-[var(--text-secondary)]">
            {filteredProjects.length} PROJECTS
          </span>
        </div>

        {/* Responsive Editorial Bento Grid */}
        <div
          id="featured-project-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4"
        >
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
              filteredMode={activeFilter !== 'All'}
            />
          ))}
        </div>
      </div>

      {/* Case Study Detail Dialog */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent>
          {selectedProject && (
            <div className="flex flex-col gap-6">
              <DialogHeader className="pb-4 border-b border-[var(--border-color)]">
                <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-[var(--accent-primary)] font-semibold">
                  {selectedProject.eyebrow} · {selectedProject.category}
                </span>
                <DialogTitle>{selectedProject.title}</DialogTitle>
                <DialogDescription>
                  {selectedProject.summary}
                </DialogDescription>
              </DialogHeader>

              <div className="rounded-[12px] bg-[var(--bg-muted)] border border-[var(--border-color)] p-4 flex items-center justify-center">
                <Image
                  src={selectedProject.image}
                  alt={`${selectedProject.title} preview`}
                  width={560}
                  height={320}
                  className="max-h-[260px] w-auto object-contain rounded-[8px] shadow-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="surface-card-muted p-4 flex flex-col gap-2">
                  <span className="type-tech-label text-[var(--accent-primary)]">
                    PROBLEM STATEMENT
                  </span>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>
                <div className="surface-card-muted p-4 flex flex-col gap-2">
                  <span className="type-tech-label text-[var(--accent-primary)]">
                    SOLUTION &amp; IMPLEMENTATION
                  </span>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="type-tech-label text-[var(--text-primary)]">
                  KEY FEATURES
                </span>
                <ul className="flex flex-col gap-2">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <span
                        className="size-1.5 rounded-full bg-[var(--accent-secondary)] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="type-tech-label text-[var(--text-primary)]">
                  VERIFIED OUTCOMES
                </span>
                <ul className="flex flex-col gap-2">
                  {selectedProject.results.map((res) => (
                    <li
                      key={res}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)] font-medium"
                    >
                      <CheckCircle2
                        className="size-4 text-[var(--accent-secondary)] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-2.5">
                <span className="type-tech-label text-[var(--text-primary)]">
                  TECHNOLOGY STACK
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-[8px] bg-[var(--palette-powder-blue)]/45 border border-[var(--border-color)] font-mono text-xs text-[var(--text-primary)] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-color)]">
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-btn inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-[10px] bg-[var(--accent-primary)] text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] transition-colors shadow-xs"
                >
                  <span>
                    {selectedProject.link.includes('github.com/') ||
                    selectedProject.link.includes('gitlab.com/')
                      ? 'Open Repository'
                      : 'Visit Website'}
                  </span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                {selectedProject.demo &&
                  selectedProject.demo !== selectedProject.link && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-btn inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-[10px] bg-[var(--bg-muted)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
                    >
                      <span>Open Live Demo</span>
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
