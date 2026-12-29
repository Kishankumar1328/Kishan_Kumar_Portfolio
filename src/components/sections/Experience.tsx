'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Briefcase, GraduationCap, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { TIMELINE_ENTRIES } from '@/data/experience';
import type { TimelineEntry } from '@/types/portfolio';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface MilestoneAnchor {
  step: string;
  x: number;
  y: number;
  side: 'left' | 'right';
}

const MILESTONE_ANCHORS: MilestoneAnchor[] = [
  { step: '01', x: 576, y: 806, side: 'right' },
  { step: '02', x: 326, y: 682, side: 'left' },
  { step: '03', x: 604, y: 534, side: 'right' },
  { step: '04', x: 386, y: 396, side: 'left' },
  { step: '05', x: 556, y: 248, side: 'right' },
];

const WAYPOINTS: ReadonlyArray<readonly [number, number]> = [
  [605, 902],
  [576, 806],
  [380, 760],
  [326, 682],
  [520, 608],
  [604, 534],
  [448, 468],
  [386, 396],
  [525, 316],
  [556, 248],
  [476, 170],
  [500, 104],
];

function catmullRomPoint(
  p0: readonly [number, number],
  p1: readonly [number, number],
  p2: readonly [number, number],
  p3: readonly [number, number],
  t: number
): [number, number] {
  const t2 = t * t;
  const t3 = t2 * t;
  const x =
    0.5 *
    (2 * p1[0] +
      (-p0[0] + p2[0]) * t +
      (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
      (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
  const y =
    0.5 *
    (2 * p1[1] +
      (-p0[1] + p2[1]) * t +
      (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
      (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
  return [x, y];
}

function buildMountainPaths(points: ReadonlyArray<readonly [number, number]>) {
  const samples: Array<[number, number]> = [];
  const segments = points.length - 1;
  const stepsPerSegment = 14;

  for (let i = 0; i < segments; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(segments, i + 2)];
    for (let s = 0; s < stepsPerSegment; s++) {
      samples.push(catmullRomPoint(p0, p1, p2, p3, s / stepsPerSegment));
    }
  }
  samples.push([points[segments][0], points[segments][1]]);

  const leftEdge: Array<[number, number]> = [];
  const rightEdge: Array<[number, number]> = [];
  const total = samples.length - 1;

  for (let i = 0; i <= total; i++) {
    const prev = samples[Math.max(0, i - 1)];
    const next = samples[Math.min(total, i + 1)];
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const t = i / total;
    const halfWidth = 1.5 + 56 * Math.pow(1 - t, 1.55);
    leftEdge.push([samples[i][0] + nx * halfWidth, samples[i][1] + ny * halfWidth]);
    rightEdge.push([samples[i][0] - nx * halfWidth, samples[i][1] - ny * halfWidth]);
  }

  const fmt = (pt: [number, number]) => `${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`;
  const ribbonD = [
    `M ${fmt(leftEdge[0])}`,
    ...leftEdge.slice(1).map((pt) => `L ${fmt(pt)}`),
    ...[...rightEdge].reverse().map((pt) => `L ${fmt(pt)}`),
    'Z',
  ].join(' ');

  const centerD = [`M ${fmt(samples[0])}`, ...samples.slice(1).map((pt) => `L ${fmt(pt)}`)].join(' ');
  return { ribbonD, centerD };
}

const MOUNTAIN_PATHS = buildMountainPaths(WAYPOINTS);

const ORDERED_ASCENDING: Array<{ entry: TimelineEntry; anchor: MilestoneAnchor }> = MILESTONE_ANCHORS.map(
  (anchor) => {
    const entry = TIMELINE_ENTRIES.find((item) => item.step === anchor.step)!;
    return { entry, anchor };
  }
);

const ORDERED_MOBILE = [...ORDERED_ASCENDING].reverse();

const LIST_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const NODE_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

export function Experience() {
  const [selectedEntry, setSelectedEntry] = useState<TimelineEntry | null>(null);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-hidden py-24 md:py-28 scroll-mt-[60px] md:scroll-mt-[72px] border-b border-[var(--border-color)]"
      style={{
        background:
          'linear-gradient(180deg, var(--bg-primary) 0%, #EAF1F8 36%, var(--palette-powder-blue) 70%, var(--bg-primary) 100%)',
      }}
    >
      <span id="education" className="sr-only" aria-hidden="true" />

      {/* Subtle pastel horizon aurora accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-[14%] w-[440px] h-[280px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(217,203,232,0.85) 0%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 right-[12%] w-[420px] h-[260px] rounded-full blur-3xl opacity-65"
        style={{
          background:
            'radial-gradient(circle, rgba(245,228,207,0.9) 0%, transparent 74%)',
        }}
      />

      <div className="container-shell relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-4">
          <h2
            id="experience-heading"
            className="font-display text-[36px] sm:text-[46px] md:text-[56px] font-bold leading-[1.1] tracking-[-0.04em] text-[var(--text-primary)]"
          >
            Education &amp; <span className="text-[var(--accent-primary)]">Experience</span>
          </h2>
          <p className="mt-3 text-[15px] md:text-[16px] text-[var(--text-secondary)]">
            Academic foundations and applied AI engineering milestones — select any stop to inspect full details.
          </p>
        </div>

        {/* Desktop & Tablet Pastel Horizon Mountain Journey */}
        <div className="hidden md:block relative w-full max-w-[980px] aspect-[10/9] mx-auto select-none">
          <svg
            viewBox="0 0 1000 900"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              {/* Soft distant lavender-blue ridge */}
              <linearGradient id="mountain-back-grad" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#D9CBE8" stopOpacity="0.85" />
                <stop offset="65%" stopColor="#D1E3F5" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F5F2ED" stopOpacity="0" />
              </linearGradient>

              {/* Main layered pastel mountain gradient */}
              <linearGradient id="mountain-body-grad" x1="25%" y1="8%" x2="75%" y2="96%">
                <stop offset="0%" stopColor="#E6F0FA" />
                <stop offset="28%" stopColor="#CDE9E3" />
                <stop offset="62%" stopColor="#B8D8E3" />
                <stop offset="100%" stopColor="#F5F2ED" />
              </linearGradient>

              {/* Warm cream & powder blue zenith halo */}
              <radialGradient id="summit-halo-grad" cx="50%" cy="12%" r="42%">
                <stop offset="0%" stopColor="#F5E4CF" stopOpacity="0.95" />
                <stop offset="38%" stopColor="#D9CBE8" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#F5F2ED" stopOpacity="0" />
              </radialGradient>

              {/* Winding S-curve trail in pastel cream -> sea teal -> deep indigo */}
              <linearGradient id="mountain-path-grad" x1="50%" y1="100%" x2="50%" y2="8%">
                <stop offset="0%" stopColor="#CDE9E3" stopOpacity="0.2" />
                <stop offset="22%" stopColor="#70A8AB" stopOpacity="0.72" />
                <stop offset="65%" stopColor="#457295" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#424B84" stopOpacity="0.96" />
              </linearGradient>

              <linearGradient id="mask-v-fade" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="76%" stopColor="white" stopOpacity="1" />
                <stop offset="97%" stopColor="white" stopOpacity="0" />
              </linearGradient>

              <linearGradient id="mask-h-fade" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="white" stopOpacity="0" />
                <stop offset="12%" stopColor="white" stopOpacity="1" />
                <stop offset="88%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>

              <mask id="mountain-soft-mask">
                <rect x="0" y="0" width="1000" height="900" fill="url(#mask-v-fade)" />
                <rect x="0" y="0" width="1000" height="900" fill="url(#mask-h-fade)" style={{ mixBlendMode: 'multiply' }} />
              </mask>

              <filter id="path-soft-shadow" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="summit-orb-glow" x="-120%" y="-120%" width="340%" height="340%">
                <feGaussianBlur stdDeviation="10" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ambient glow behind peak */}
            <circle cx="500" cy="112" r="280" fill="url(#summit-halo-grad)" />

            {/* Seamless Alpha-Masked Pastel Mountain & Path */}
            <g mask="url(#mountain-soft-mask)">
              {/* Soft distant left & right pastel peaks */}
              <path
                d="M 0 900 L 0 590 C 90 500, 175 410, 240 370 C 310 420, 390 480, 480 540 L 480 900 Z"
                fill="url(#mountain-back-grad)"
              />
              <path
                d="M 1000 900 L 1000 620 C 910 530, 815 440, 745 395 C 675 445, 595 505, 515 560 L 515 900 Z"
                fill="url(#mountain-back-grad)"
              />

              {/* Primary smooth mountain silhouette */}
              <path
                d="M 0 900 L 0 740 C 100 600, 225 385, 290 295 C 345 230, 445 112, 500 104 C 555 112, 655 245, 725 340 C 825 475, 920 605, 1000 710 L 1000 900 Z"
                fill="url(#mountain-body-grad)"
              />

              {/* Gentle sunlit cream sheen on left ridge */}
              <path
                d="M 290 295 C 345 230, 445 112, 500 104 C 460 180, 405 265, 360 350 C 310 445, 220 575, 110 720 L 0 740 C 100 600, 225 385, 290 295 Z"
                fill="#FFFFFF"
                fillOpacity="0.38"
              />

              {/* Tapered S-curve horizon path */}
              <motion.path
                d={MOUNTAIN_PATHS.ribbonD}
                fill="url(#mountain-path-grad)"
                filter="url(#path-soft-shadow)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />

              {/* Animated drawing spine along path center */}
              <motion.path
                d={MOUNTAIN_PATHS.centerD}
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.6"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </g>

            {/* Summit beacon & rays */}
            <g transform="translate(500, 96)">
              <motion.circle
                cx="0"
                cy="0"
                r="28"
                fill="#F5E4CF"
                fillOpacity="0.85"
                animate={{ scale: [1, 1.18, 1], opacity: [0.55, 0.85, 0.55] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
              <circle cx="0" cy="0" r="14" fill="#FFFFFF" filter="url(#summit-orb-glow)" />
              <circle cx="0" cy="0" r="10.5" fill="#424B84" />
              <circle cx="0" cy="0" r="5" fill="#FFFFFF" />
              <g stroke="#424B84" strokeWidth="2.2" strokeLinecap="round" opacity="0.8">
                <line x1="0" y1="-24" x2="0" y2="-33" />
                <line x1="-15" y1="-20" x2="-21" y2="-28" />
                <line x1="15" y1="-20" x2="21" y2="-28" />
                <line x1="-26" y1="-10" x2="-34" y2="-15" />
                <line x1="26" y1="-10" x2="34" y2="-15" />
              </g>
            </g>
          </svg>

          {/* Five interactive chronological milestones positioned at curve outer apexes */}
          <motion.ol
            variants={LIST_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            className="relative w-full h-full list-none m-0 p-0"
          >
            {ORDERED_ASCENDING.map(({ entry, anchor }) => {
              const isEducation = entry.kind === 'Education';
              const Icon = isEducation ? GraduationCap : Briefcase;
              const xPct = (anchor.x / 1000) * 100;
              const yPct = (anchor.y / 900) * 100;
              const isLeft = anchor.side === 'left';

              return (
                <motion.li
                  key={entry.step}
                  variants={NODE_VARIANTS}
                  style={{ left: `${xPct}%`, top: `${yPct}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedEntry(entry)}
                    aria-label={`Inspect ${entry.roleOrDegree} at ${entry.organization} (${entry.duration})`}
                    className="group relative flex items-center justify-center focus-visible:outline-none cursor-pointer"
                  >
                    {/* Circular Icon Node */}
                    <span
                      className={`relative z-10 w-11 h-11 lg:w-12 lg:h-12 rounded-full flex items-center justify-center transition-all duration-300 border-2 ${
                        entry.isCurrent
                          ? 'bg-[var(--bg-secondary)] text-[var(--accent-primary)] border-[var(--accent-primary)] shadow-[0_8px_24px_rgba(66,75,132,0.28)]'
                          : 'bg-[var(--bg-secondary)] text-[var(--accent-primary)] border-[var(--palette-steel-blue)]/65 shadow-[0_6px_20px_rgba(69,114,149,0.22)]'
                      } group-hover:bg-[var(--accent-primary)] group-hover:text-white group-hover:border-white group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-[var(--accent-primary)] group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[var(--bg-primary)]`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>

                    {/* Frosted Milestone Label beside outer curve apex */}
                    <span
                      className={`absolute top-1/2 -translate-y-1/2 w-[195px] lg:w-[262px] xl:w-[295px] rounded-[12px] bg-[var(--bg-glass-strong)]/90 backdrop-blur-md border border-[var(--border-color)] px-3.5 py-2.5 shadow-[var(--shadow-soft)] group-hover:border-[var(--accent-primary)]/60 transition-colors ${
                        isLeft
                          ? 'right-[calc(100%+22px)] text-right'
                          : 'left-[calc(100%+22px)] text-left'
                      }`}
                    >
                      <span className="block font-display text-[15px] lg:text-[18px] font-bold leading-[1.2] text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {entry.roleOrDegree}
                      </span>
                      <span className="block mt-1 text-[12.5px] lg:text-[13.5px] font-semibold text-[var(--palette-steel-blue)] leading-snug">
                        {entry.organization}
                      </span>
                      <span className="block mt-0.5 font-mono text-[11px] lg:text-[11.5px] tracking-[0.04em] text-[var(--text-secondary)]">
                        {entry.duration}
                      </span>
                      <span className="block mt-1 text-[12px] leading-snug text-[var(--text-secondary)] line-clamp-2">
                        {entry.summary ?? entry.responsibilities[0]}
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </motion.ol>
        </div>

        {/* Mobile Ascending Path Layout (< 768px) */}
        <div className="md:hidden relative max-w-md mx-auto">
          <div className="flex flex-col items-center mb-6" aria-hidden="true">
            <svg viewBox="0 0 180 64" className="w-40 h-14 overflow-visible">
              <defs>
                <radialGradient id="mobile-summit-glow" cx="50%" cy="65%" r="55%">
                  <stop offset="0%" stopColor="#F5E4CF" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#F5F2ED" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="90" cy="40" r="40" fill="url(#mobile-summit-glow)" />
              <path d="M 10 64 Q 90 12 170 64 Z" fill="#CDE9E3" />
              <circle cx="90" cy="36" r="8" fill="#424B84" />
              <circle cx="90" cy="36" r="3.5" fill="#FFFFFF" />
              <g stroke="#424B84" strokeWidth="1.8" strokeLinecap="round" opacity="0.85">
                <line x1="90" y1="22" x2="90" y2="15" />
                <line x1="78" y1="25" x2="73" y2="19" />
                <line x1="102" y1="25" x2="107" y2="19" />
              </g>
            </svg>
            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-primary)] font-semibold">
              Summit · Current Role
            </span>
          </div>

          <ol className="relative pl-12 flex flex-col gap-5 before:content-[''] before:absolute before:left-[19px] before:top-4 before:bottom-4 before:w-[3px] before:rounded-full before:bg-gradient-to-b before:from-[var(--accent-primary)] before:via-[var(--accent-secondary)] before:to-[var(--palette-pastel-mint)]">
            {ORDERED_MOBILE.map(({ entry }) => {
              const Icon = entry.kind === 'Education' ? GraduationCap : Briefcase;
              return (
                <li key={entry.step} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-12 top-3 w-10 h-10 rounded-full bg-[var(--bg-secondary)] text-[var(--accent-primary)] border-2 border-[var(--accent-primary)]/70 shadow-sm flex items-center justify-center"
                  >
                    <Icon className="w-4 h-4" />
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedEntry(entry)}
                    className="w-full text-left rounded-[16px] border border-[var(--border-color)] bg-[var(--bg-glass-strong)] backdrop-blur-md hover:border-[var(--accent-primary)] p-4 shadow-[var(--shadow-soft)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-primary)] font-semibold">
                          {entry.kind} · {entry.duration}
                        </span>
                        <h3 className="font-display text-[18px] font-bold text-[var(--text-primary)] mt-0.5 leading-snug">
                          {entry.roleOrDegree}
                        </h3>
                        <p className="text-[13px] font-semibold text-[var(--palette-steel-blue)]">
                          {entry.organization}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] shrink-0 mt-1" aria-hidden="true" />
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      {entry.summary ?? entry.responsibilities[0]}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Milestone Details Dialog */}
      <Dialog open={selectedEntry !== null} onOpenChange={(open) => !open && setSelectedEntry(null)}>
        <DialogContent className="max-w-xl">
          {selectedEntry && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3.5 mb-2">
                  <div className="relative w-11 h-11 rounded-[10px] overflow-hidden bg-[var(--bg-muted)] border border-[var(--border-color)] shrink-0">
                    <Image
                      src={selectedEntry.logo}
                      alt={selectedEntry.organization}
                      fill
                      sizes="44px"
                      className="object-contain p-1.5"
                    />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-primary)] font-semibold">
                      {selectedEntry.kind} · {selectedEntry.duration}
                    </span>
                    <DialogTitle className="font-display text-[22px] font-bold text-[var(--text-primary)] leading-tight">
                      {selectedEntry.roleOrDegree}
                    </DialogTitle>
                    <DialogDescription className="text-[14px] font-semibold text-[var(--palette-steel-blue)]">
                      {selectedEntry.organization}
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>

              <div className="mt-2 flex flex-col gap-5">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-primary)] font-semibold mb-2">
                    Overview &amp; Responsibilities
                  </h4>
                  <ul className="space-y-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)] list-disc pl-5">
                    {selectedEntry.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent-primary)] font-semibold mb-2">
                    Key Contributions
                  </h4>
                  <ul className="space-y-2 text-[14px] leading-relaxed text-[var(--text-primary)]">
                    {selectedEntry.contributions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-secondary)] mb-2">
                    Focus &amp; Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedEntry.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-[8px] bg-[var(--palette-powder-blue)]/45 border border-[var(--border-color)] font-mono text-[12px] text-[var(--text-primary)] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
