
'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { FaGithub, FaLinkedinIn, FaGitlab } from 'react-icons/fa6';
import { HERO_SOCIAL_LINKS, PERSON } from '@/data/social-links';
import { useSmoothScroll } from '@/components/animations/SmoothScrollProvider';

const SOCIAL_ICON_MAP = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  gitlab: FaGitlab,
} as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollToHref } = useSmoothScroll();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = el.querySelectorAll('.hero-reveal');
    gsap.fromTo(
      items,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      }
    );
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero"
      className="scroll-mt-[60px] md:scroll-mt-[72px] relative min-h-[580px] lg:h-[calc(100svh-72px)] lg:min-h-[620px] lg:max-h-[960px] flex flex-col justify-between overflow-hidden"
      style={{
        background:
          'linear-gradient(165deg, var(--palette-powder-blue) 0%, #DFE9F4 28%, var(--palette-soft-lavender) 54%, var(--palette-warm-cream) 78%, var(--bg-primary) 100%)',
      }}
    >
      {/* Subtle Pastel Horizon Atmosphere Washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-3xl opacity-75"
        style={{
          background:
            'radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(209,227,245,0.45) 45%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[8%] w-[420px] h-[320px] rounded-full blur-3xl opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(205,233,227,0.75) 0%, rgba(112,168,171,0.18) 55%, transparent 78%)',
        }}
      />

      {/* Artwork Stage: Giant PORTFOLIO Behind Pastel-Lit Portrait */}
      <div className="relative w-full pt-8 sm:pt-10 lg:pt-6 flex-1 min-h-[380px] flex items-end justify-center pointer-events-none select-none overflow-hidden">
        {/* Oversized PORTFOLIO Background Typography — all 9 letters clearly visible */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[14%] sm:top-[12%] lg:top-[12%] flex justify-center z-0 px-4"
        >
          <span
            className="font-[family-name:var(--font-condensed)] text-[clamp(4.2rem,15.5vw,15.5rem)] leading-[0.88] tracking-[0.06em] sm:tracking-[0.08em] uppercase text-center whitespace-nowrap bg-clip-text text-transparent origin-top scale-y-[1.28]"
            style={{
              backgroundImage:
                'linear-gradient(180deg, #424B84 0%, #457295 58%, rgba(112, 168, 171, 0.72) 86%, rgba(112, 168, 171, 0.14) 100%)',
            }}
          >
            PORTFOLIO
          </span>
        </div>

        {/* Soft Powder Blue Halo Behind Portrait */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] sm:w-[440px] lg:w-[540px] h-[300px] sm:h-[420px] rounded-full blur-3xl opacity-85 z-[5]"
          style={{
            background:
              'radial-gradient(circle, rgba(209,227,245,0.95) 0%, rgba(217,203,232,0.55) 48%, transparent 74%)',
          }}
        />

        {/* Uncropped Portrait Cutout with Pastel Blue Rim Lighting */}
        <div className="relative z-10 h-[340px] sm:h-[430px] lg:h-[90%] w-full flex items-end justify-center">
          <Image
            src="/images/hero-portrait-clean.png"
            alt="Kishan Kumar Suresh Kumar — AI Engineer portfolio visual"
            width={1360}
            height={1157}
            priority
            sizes="(max-width: 768px) 82vw, 520px"
            className="h-full max-h-full w-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(16,28,42,0.16)] [mask-image:linear-gradient(to_top,transparent_0%,black_22%,black_100%)]"
          />
        </div>
      </div>

      {/* Controls & Bottom Row */}
      <div className="relative z-20 w-full lg:absolute lg:inset-x-0 lg:bottom-0 pb-6 lg:pb-8 pt-4 lg:pt-0">
        <div className="container-shell flex flex-col items-center gap-5">
          <div className="hero-reveal flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollToHref('#projects');
              }}
              className="type-btn inline-flex items-center justify-center h-[46px] md:h-[48px] px-6 rounded-[8px] bg-[var(--accent-primary)] text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] font-semibold transition-colors duration-200 whitespace-nowrap shadow-[var(--shadow-soft)]"
            >
              Explore Projects
            </a>

            <a
              href={PERSON.resumeUrl}
              download
              className="type-btn inline-flex items-center justify-center h-[46px] md:h-[48px] px-6 rounded-[8px] bg-[var(--bg-glass-strong)] backdrop-blur-md border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] font-semibold transition-colors duration-200 whitespace-nowrap shadow-[var(--shadow-soft)]"
            >
              Download Resume
            </a>
          </div>

          <div className="hero-reveal w-full grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
            <div className="text-center md:text-left">
              <h1 className="font-sans text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                {PERSON.firstName} {PERSON.lastName}
              </h1>
            </div>

            <div className="flex items-center justify-center gap-3">
              {HERO_SOCIAL_LINKS.map((item) => {
                const Icon = SOCIAL_ICON_MAP[item.id];
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="size-9 sm:size-10 rounded-full bg-[var(--bg-secondary)]/95 border border-[var(--border-color)] text-[var(--text-primary)] flex items-center justify-center shadow-sm hover:bg-[var(--accent-primary)] hover:text-[var(--text-on-accent)] hover:border-[var(--accent-primary)] hover:scale-105 transition-all duration-200"
                  >
                    <Icon className="size-4.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <div className="text-center md:text-right">
              <p className="font-sans text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                {PERSON.title}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
