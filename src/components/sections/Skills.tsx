'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Database } from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/skills';
import type { SkillCategory } from '@/types/portfolio';
import { KkLogo } from '@/components/layout/KkLogo';
import { Reveal } from '@/components/animations/Reveal';
import { SkillIllustration } from './SkillIllustrations';

const WHITE_SVG_ICONS = new Set([
  'mcp.svg',
  'ollama.svg',
  'vercel.svg',
  'nextjs.svg',
  'express.svg',
]);

const PASTEL_WASHES = [
  'bg-[var(--palette-powder-blue)]/45',
  'bg-[var(--palette-soft-lavender)]/45',
  'bg-[var(--palette-pastel-mint)]/50',
  'bg-[var(--palette-warm-cream)]/55',
];

function SkillCard({
  category,
  featured = false,
  washIndex = 0,
}: {
  category: SkillCategory;
  featured?: boolean;
  washIndex?: number;
}) {
  const washClass = PASTEL_WASHES[washIndex % PASTEL_WASHES.length];

  return (
    <article className="group relative h-full rounded-[16px] border border-[var(--border-color)] bg-gradient-to-br from-white/95 via-white/90 to-[var(--bg-muted)]/75 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden shadow-[var(--shadow-soft)] hover:border-[var(--accent-primary)]/60 hover:shadow-[var(--shadow-card-hover)] transition-[border-color,box-shadow] duration-300">
      {/* Subtle bottom-right pastel tint */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-16 -right-12 size-44 rounded-full ${washClass} blur-3xl transition-transform duration-300 group-hover:scale-110`}
      />

      {/* Category Title with Vertical Deep Indigo Bar */}
      <div className="relative z-10 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="w-[3px] h-5 rounded-full bg-[var(--accent-primary)] shrink-0"
        />
        <h3 className="font-display text-lg sm:text-[21px] font-bold tracking-tight text-[var(--text-primary)]">
          {category.title}
        </h3>
      </div>

      {/* Skills + 3D Illustration Split */}
      <div
        className={`relative z-10 flex items-end justify-between gap-4 ${
          featured ? 'flex-col sm:flex-row sm:items-center my-auto' : 'flex-row'
        }`}
      >
        <ul
          className={`flex flex-wrap gap-x-5 gap-y-3.5 ${
            featured ? 'max-w-[400px]' : 'flex-1 min-w-0'
          }`}
        >
          {category.skills.map((skill) => {
            const filename =
              typeof skill.iconSrc === 'string'
                ? skill.iconSrc.split('/').pop() ?? ''
                : '';
            const needsInvert = WHITE_SVG_ICONS.has(filename);

            return (
              <li
                key={`${category.id}-${skill.name}`}
                className="inline-flex items-center gap-2 text-sm sm:text-[15px] font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                {Array.isArray(skill.iconSrc) ? (
                  <span className="inline-flex items-center gap-1 shrink-0">
                    {skill.iconSrc.map((src) => (
                      <Image
                        key={src}
                        src={src}
                        alt=""
                        width={18}
                        height={18}
                        className="size-[18px] object-contain"
                      />
                    ))}
                  </span>
                ) : skill.iconSrc ? (
                  <Image
                    src={skill.iconSrc}
                    alt=""
                    width={20}
                    height={20}
                    className={`size-5 object-contain shrink-0 ${
                      needsInvert ? 'invert' : ''
                    }`}
                  />
                ) : (
                  <Database
                    className="size-4.5 text-[var(--accent-primary)] shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span className="leading-snug">{skill.name}</span>
              </li>
            );
          })}
        </ul>

        <div className="hidden sm:flex items-center justify-end shrink-0">
          <SkillIllustration categoryId={category.id} />
        </div>
      </div>
    </article>
  );
}

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const languages = SKILL_CATEGORIES.find((c) => c.id === 'languages');
  const genAi = SKILL_CATEGORIES.find((c) => c.id === 'genai-agentic');
  const rest = SKILL_CATEGORIES.filter(
    (c) => c.id !== 'languages' && c.id !== 'genai-agentic'
  );
  const filtered =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="section-spacing scroll-mt-[60px] md:scroll-mt-[72px] border-b border-[var(--border-color)]"
      style={{
        background:
          'linear-gradient(180deg, var(--bg-primary) 0%, rgba(209,227,245,0.22) 52%, var(--bg-primary) 100%)',
      }}
    >
      <div className="container-shell flex flex-col gap-6">
        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center justify-between gap-4 pb-2"
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                activeCategory === 'all'
                  ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)] border-[var(--accent-primary)] font-semibold shadow-xs'
                  : 'bg-[var(--bg-glass-strong)] text-[var(--text-secondary)] border-[var(--border-color)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)]/50'
              }`}
            >
              All ({SKILL_CATEGORIES.length})
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const selected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-1.5 rounded-[8px] text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[var(--accent-primary)] text-[var(--text-on-accent)] border-[var(--accent-primary)] font-semibold shadow-xs'
                      : 'bg-[var(--bg-glass-strong)] text-[var(--text-secondary)] border-[var(--border-color)] hover:text-[var(--text-primary)] hover:border-[var(--accent-primary)]/50'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>

        {activeCategory === 'all' ? (
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="flex flex-col items-start gap-3 pt-1">
                  <div className="flex items-center gap-3">
                    <KkLogo className="w-7 h-auto text-[var(--accent-primary)]" />
                    <span className="h-4 w-px bg-[var(--border-strong)]" aria-hidden="true" />
                    <span className="type-tech-label text-[12px] text-[var(--text-secondary)]">
                      KISHAN KUMAR
                    </span>
                  </div>

                  <h2
                    id="skills-heading"
                    className="font-display text-[2.6rem] sm:text-[3.25rem] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[var(--text-primary)]"
                  >
                    <span className="block">TECHNICAL</span>
                    <span className="block text-[var(--accent-primary)]">SKILLS</span>
                  </h2>

                  <span
                    className="h-1 w-10 rounded-full bg-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                </div>

                {languages && (
                  <Reveal>
                    <SkillCard category={languages} washIndex={0} />
                  </Reveal>
                )}
              </div>

              {genAi && (
                <Reveal className="lg:col-span-7" delay={0.05}>
                  <SkillCard category={genAi} featured washIndex={1} />
                </Reveal>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {rest.map((category, idx) => {
                const isLastOdd = rest.length % 2 === 1 && idx === rest.length - 1;
                return (
                  <Reveal
                    key={category.id}
                    delay={0.03 * idx}
                    className={isLastOdd ? 'lg:col-span-2' : undefined}
                  >
                    <SkillCard
                      category={category}
                      washIndex={idx + 2}
                    />
                  </Reveal>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <h2
              id="skills-heading"
              className="type-section-heading text-[var(--text-primary)]"
            >
              Technical <span className="text-[var(--accent-primary)]">Skills</span>
            </h2>
            <div className="grid grid-cols-1 gap-5">
              {filtered.map((category, idx) => (
                <SkillCard key={category.id} category={category} featured washIndex={idx} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
