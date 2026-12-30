'use client';

import { useRef, useState } from 'react';
import { PROJECT_FILTERS, PROJECTS } from '@/data/projects';
import type { ProjectFilterCategory, ProjectItem } from '@/types/portfolio';
import { ProjectCard } from './ProjectCard';
import { CaseStudyModal } from './CaseStudyModal';

function getProjectById(id: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.id === id);
}

export function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const triggerRef = useRef<HTMLElement | null>(null);

  const handleSelectProject = (project: ProjectItem) => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelectedProject(project);
  };

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  const neoAssets = getProjectById('neoassets-horizon');
  const apexSkill = getProjectById('apex-skill');
  const neoHireX = getProjectById('neohirex');
  const createX = getProjectById('createx');
  const synthesis = getProjectById('synthesis');
  const finSentinel = getProjectById('finsentinel');
  const medBot = getProjectById('medbot');
  const smartRetail = getProjectById('smart-retail');
  const cropFertilizer = getProjectById('crop-fertilizer');
  const anviYarns = getProjectById('anvi-yarns');
  const neoIntelli = getProjectById('neointelli');

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-spacing scroll-mt-[60px] md:scroll-mt-[72px] border-b border-[var(--border-color)]"
      style={{
        background:
          'radial-gradient(circle at 88% 12%, rgba(209,227,245,0.42) 0%, transparent 38%), linear-gradient(180deg, var(--bg-primary) 0%, rgba(217,203,232,0.18) 52%, var(--bg-primary) 100%)',
      }}
    >
      <div className="container-shell flex flex-col gap-6">
        {/* Section Heading: Barlow Condensed 800, 44–62px */}
        <div>
          <h2
            id="projects-heading"
            className="font-[family-name:var(--font-barlow)] font-extrabold text-[44px] sm:text-[54px] lg:text-[62px] leading-none tracking-[-0.01em] uppercase text-[var(--text-primary)]"
          >
            FEATURED PROJECTS
          </h2>
        </div>

        {/* Category Filter Pill Tabs + Count */}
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
                  className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)] border-[var(--accent-primary)] font-semibold shadow-xs'
                      : 'bg-white/95 text-[var(--text-primary)] border-[rgba(16,28,42,0.12)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[12px] tracking-[0.08em] uppercase text-[var(--text-primary)]/75 font-medium">
            {filteredProjects.length} PROJECTS
          </span>
        </div>

        {/* Editorial Bento Showcase */}
        {activeFilter === 'All' ? (
          <div id="featured-project-grid" className="flex flex-col gap-4">
            {/* Row 1: NeoAssets Horizon (8 cols) + Apex Skill (4 cols) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
              {neoAssets && (
                <ProjectCard
                  project={neoAssets}
                  onSelect={handleSelectProject}
                  variant="hero-split"
                  className="md:col-span-2 lg:col-span-8"
                />
              )}
              {apexSkill && (
                <ProjectCard
                  project={apexSkill}
                  onSelect={handleSelectProject}
                  variant="staggered"
                  className="md:col-span-2 lg:col-span-4"
                />
              )}
            </div>

            {/* Rows 2–3: Balanced 3-col Desktop / 2-col Tablet Grid (Zero overlap/clipping) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
              {neoHireX && (
                <ProjectCard
                  project={neoHireX}
                  onSelect={handleSelectProject}
                  variant="vertical"
                  className="lg:col-span-4"
                />
              )}
              {synthesis && (
                <ProjectCard
                  project={synthesis}
                  onSelect={handleSelectProject}
                  variant="vertical"
                  className="lg:col-span-4"
                />
              )}
              {medBot && (
                <ProjectCard
                  project={medBot}
                  onSelect={handleSelectProject}
                  variant="vertical"
                  className="lg:col-span-4"
                />
              )}
              {createX && (
                <ProjectCard
                  project={createX}
                  onSelect={handleSelectProject}
                  variant="staggered"
                  className="lg:col-span-4"
                />
              )}
              {finSentinel && (
                <ProjectCard
                  project={finSentinel}
                  onSelect={handleSelectProject}
                  variant="staggered"
                  className="lg:col-span-4"
                />
              )}
              {smartRetail && (
                <ProjectCard
                  project={smartRetail}
                  onSelect={handleSelectProject}
                  variant="staggered"
                  className="lg:col-span-4"
                />
              )}
            </div>

            {/* Row 4: Crop & Fertilizer (5 cols) + Anvi Yarns (7 cols) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch">
              {cropFertilizer && (
                <ProjectCard
                  project={cropFertilizer}
                  onSelect={handleSelectProject}
                  variant="compact-split"
                  className="lg:col-span-5"
                />
              )}
              {anviYarns && (
                <ProjectCard
                  project={anviYarns}
                  onSelect={handleSelectProject}
                  variant="wide-split"
                  className="lg:col-span-7"
                />
              )}
            </div>

            {/* Row 5: NeoIntelli Full-Width Banner (12 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {neoIntelli && (
                <ProjectCard
                  project={neoIntelli}
                  onSelect={handleSelectProject}
                  variant="full-banner"
                  className="lg:col-span-12"
                />
              )}
            </div>
          </div>
        ) : (
          <div
            id="featured-project-grid"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-stretch"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={handleSelectProject}
                variant={project.bentoSpan >= 8 ? 'wide-split' : 'compact-split'}
                className="md:col-span-1 lg:col-span-6"
              />
            ))}
          </div>
        )}
      </div>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        returnFocusRef={triggerRef}
      />
    </section>
  );
}
