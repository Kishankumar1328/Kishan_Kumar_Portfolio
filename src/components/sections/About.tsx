'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'motion/react';
import { Download } from 'lucide-react';
import { PERSON } from '@/data/social-links';

interface NotchedCardItem {
  id: string;
  title: string;
  isCounter?: boolean;
  subtitle: string;
  description: string;
  pastelOrb: string;
}

const ABOUT_CARDS: NotchedCardItem[] = [
  {
    id: 'freelancing',
    title: 'FREELANCING',
    subtitle: 'AI & web development',
    description: 'Custom solutions for business needs.',
    pastelOrb: 'bg-[var(--palette-powder-blue)]/75',
  },
  {
    id: 'custom-skills',
    title: 'CUSTOM SKILLS',
    subtitle: 'AI agent development',
    description: 'Develop customized skills for AI workflows.',
    pastelOrb: 'bg-[var(--palette-soft-lavender)]/75',
  },
  {
    id: 'full-stack-ai',
    title: 'FULL-STACK AI',
    subtitle: 'End-to-end development',
    description: 'Integrate models, APIs and user interfaces.',
    pastelOrb: 'bg-[var(--palette-pastel-mint)]/80',
  },
  {
    id: 'projects-count',
    title: '10',
    isCounter: true,
    subtitle: 'Production & AI projects',
    description: 'AI agents, RAG, vision and IoT.',
    pastelOrb: 'bg-[var(--palette-warm-cream)]/85',
  },
];

const CURRENT_FOCUS_ITEMS = [
  'Agentic AI & MCP',
  'Generative AI & RAG',
  'Computer Vision',
  'Full-Stack AI Apps',
  'Web Development',
];

function AnimatedCounter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let frame = 0;
    const duration = 650;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.max(1, Math.round(eased * target)));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return <span ref={ref}>{count}</span>;
}

function NotchedFeatureCard({
  card,
  index,
}: {
  card: NotchedCardItem;
  index: number;
}) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
      className="group relative min-h-[176px] p-[1px] transition-transform duration-300 drop-shadow-[0_10px_22px_rgba(66,75,132,0.08)]"
      style={{
        clipPath:
          'polygon(0 12px, 12px 0, 56% 0, 63% 14px, calc(100% - 12px) 14px, 100% 26px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 14px 100%, 0 calc(100% - 14px))',
        background:
          'linear-gradient(135deg, rgba(66,75,132,0.34) 0%, rgba(112,168,171,0.42) 48%, rgba(69,114,149,0.5) 100%)',
      }}
    >
      {/* Inner Frosted Pastel Surface */}
      <div
        className="relative h-full w-full px-6 pb-6 pt-7 flex flex-col justify-between gap-2 overflow-hidden"
        style={{
          clipPath:
            'polygon(0 12px, 12px 0, 56% 0, 63% 14px, calc(100% - 12px) 14px, 100% 26px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 14px 100%, 0 calc(100% - 14px))',
          background:
            'linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(245,242,237,0.92) 60%, rgba(209,227,245,0.42) 100%)',
        }}
      >
        {/* Bottom-left soft pastel wash */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-10 -left-10 size-36 rounded-full ${card.pastelOrb} blur-2xl transition-transform duration-300 group-hover:scale-110`}
        />

        {/* Cursor-following delicate indigo highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${spotlight.x}% ${spotlight.y}%, rgba(66, 75, 132, 0.08), transparent 70%)`,
          }}
        />

        <div className="relative z-10 flex flex-col gap-1.5">
          <h3 className="font-[family-name:var(--font-condensed)] text-[2rem] sm:text-[2.25rem] leading-none tracking-[0.02em] text-[var(--accent-primary)] uppercase">
            {card.isCounter ? <AnimatedCounter target={10} /> : card.title}
          </h3>
          <p className="text-[16px] sm:text-[17px] font-bold text-[var(--text-primary)] leading-snug">
            {card.subtitle}
          </p>
        </div>

        <p className="relative z-10 text-sm text-[var(--text-secondary)] leading-relaxed">
          {card.description}
        </p>
      </div>
    </motion.article>
  );
}

export function About() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx, y: ny });
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-[60px] md:scroll-mt-[72px] border-t border-b border-[var(--border-color)] overflow-hidden py-16 lg:py-24"
      style={{
        background:
          'radial-gradient(circle at 18% 22%, rgba(209,227,245,0.45) 0%, transparent 45%), radial-gradient(circle at 84% 18%, rgba(217,203,232,0.4) 0%, transparent 42%), var(--bg-primary)',
      }}
    >
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setParallax({ x: 0, y: 0 })}
        className="container-shell relative flex flex-col"
      >
        {/* Upper Stage: Giant ABOUT ME + Layered Portrait + Left/Right Editorial Info */}
        <div className="relative min-h-[540px] lg:min-h-[600px] grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-6">
          {/* Background Giant ABOUT ME Typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none lg:absolute lg:inset-x-0 lg:top-0 flex justify-center overflow-hidden z-0 transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${(parallax.x * -16).toFixed(1)}px, ${(
                parallax.y * -10
              ).toFixed(1)}px, 0)`,
            }}
          >
            <span
              className="font-[family-name:var(--font-condensed)] text-[clamp(3.8rem,9.8vw,8.5rem)] leading-[0.86] tracking-[0.02em] uppercase text-center whitespace-nowrap bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, #424B84 0%, #457295 45%, rgba(112, 168, 171, 0.36) 84%, rgba(245, 242, 237, 0) 100%)',
              }}
            >
              ABOUT ME
            </span>
          </div>

          {/* Left Column: Intro */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 lg:col-span-4 flex flex-col items-start gap-2.5 lg:pb-10 order-2 lg:order-1"
          >
            <span className="font-[family-name:var(--font-script)] text-3xl sm:text-4xl text-[var(--accent-primary)] leading-none">
              Hello, I&apos;m
            </span>

            <h2
              id="about-heading"
              className="font-[family-name:var(--font-condensed)] text-[clamp(2.4rem,4.3vw,3.8rem)] leading-[0.94] tracking-[0.01em] uppercase text-[var(--text-primary)]"
            >
              <span className="block">{PERSON.firstName}</span>
              <span className="block">{PERSON.lastName}</span>
            </h2>

            <p className="font-display text-sm sm:text-base font-bold tracking-[0.22em] uppercase text-[var(--palette-steel-blue)] pt-0.5">
              AI / ML ENGINEER
            </p>

            <p className="type-body text-[var(--text-secondary)] max-w-sm pt-1.5">
              I engineer reliable AI systems using agentic workflows, RAG and
              computer vision to solve real-world problems.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[8px] bg-[var(--bg-glass-strong)] backdrop-blur-sm border border-[var(--border-color)] font-mono text-[11px] font-medium tracking-[0.04em] uppercase text-[var(--text-primary)] whitespace-nowrap shadow-xs">
                <span
                  className="size-2 rounded-full bg-[var(--accent-secondary)] animate-pulse shrink-0"
                  aria-hidden="true"
                />
                {PERSON.availability}
              </span>

              <a
                href={PERSON.resumeUrl}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[var(--bg-glass-strong)] border border-[var(--border-color)] font-mono text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--text-on-accent)] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap shadow-xs"
              >
                <Download className="size-3.5" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </div>
          </motion.div>

          {/* Center Column: Layered Cutout Portrait + Powder Blue / Lavender Aura */}
          <div className="relative z-10 lg:col-span-4 flex justify-center items-end order-1 lg:order-2">
            <motion.div
              aria-hidden="true"
              animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.65, 0.9, 0.65] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute bottom-6 size-[300px] sm:size-[390px] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(209, 227, 245, 0.92) 0%, rgba(217, 203, 232, 0.45) 52%, transparent 76%)',
              }}
            />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[290px] sm:w-[360px] lg:w-[445px] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${(parallax.x * 14).toFixed(1)}px, ${(
                  parallax.y * 8
                ).toFixed(1)}px, 0)`,
              }}
            >
              <Image
                src="/images/about-portrait-pastel.png"
                alt={`Portrait of ${PERSON.canonicalName}`}
                width={540}
                height={660}
                sizes="(max-width: 768px) 320px, 410px"
                className="relative z-10 w-full h-auto object-contain drop-shadow-[0_16px_32px_rgba(16,28,42,0.18)]"
              />
              {/* Bottom blend at waistline into divider */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 z-20"
                style={{
                  background:
                    'linear-gradient(to top, var(--bg-primary) 0%, transparent 100%)',
                }}
              />
            </motion.div>
          </div>

          {/* Right Column: Education, Internships, Current Focus */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 lg:col-span-4 flex flex-col gap-5 lg:pb-12 lg:pl-8 order-3"
          >
            <div>
              <h3 className="font-[family-name:var(--font-condensed)] text-2xl sm:text-[1.7rem] tracking-[0.02em] text-[var(--accent-primary)]">
                Education
              </h3>
              <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] mt-1">
                B.Tech in AI &amp; Data Science
              </p>
              <p className="text-sm text-[var(--text-secondary)]">2022–2026</p>
            </div>

            <div className="h-px w-full bg-[var(--border-strong)]" aria-hidden="true" />

            <div>
              <h3 className="font-[family-name:var(--font-condensed)] text-2xl sm:text-[1.7rem] tracking-[0.02em] text-[var(--accent-primary)]">
                Internships
              </h3>
              <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] mt-1">
                Neointelli Technologies
              </p>
              <p className="text-sm sm:text-base font-medium text-[var(--text-secondary)]">
                Edunet Foundation
              </p>
            </div>

            <div className="h-px w-full bg-[var(--border-strong)]" aria-hidden="true" />

            <div>
              <h3 className="font-[family-name:var(--font-condensed)] text-2xl sm:text-[1.7rem] tracking-[0.02em] text-[var(--accent-primary)]">
                Current focus
              </h3>
              <ul className="mt-1.5 flex flex-col gap-1">
                {CURRENT_FOCUS_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="group flex items-center gap-2 text-sm sm:text-base text-[var(--text-primary)] transition-transform duration-200 hover:translate-x-1"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[var(--accent-secondary)] text-xs leading-none"
                    >
                      ▸
                    </span>
                    <span className="group-hover:text-[var(--accent-primary)] transition-colors">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Full-width Animated Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-full origin-left bg-gradient-to-r from-[var(--palette-powder-blue)] via-[var(--accent-primary)]/45 to-[var(--palette-pastel-mint)]"
          aria-hidden="true"
        />

        {/* Bottom 4 Notched Services / Capability Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-8">
          {ABOUT_CARDS.map((card, idx) => (
            <NotchedFeatureCard key={card.id} card={card} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
