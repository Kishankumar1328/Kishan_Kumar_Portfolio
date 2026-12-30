'use client';

import { ArrowUp, Mail, Phone } from 'lucide-react';
import { FaGithub, FaGitlab, FaLinkedinIn } from 'react-icons/fa6';
import { PERSON } from '@/data/social-links';
import { useSmoothScroll } from '@/components/animations/SmoothScrollProvider';

const FOOTER_ICON_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Kishankumar1328',
    icon: FaGithub,
    external: true,
  },
  {
    id: 'gitlab',
    label: 'GitLab',
    href: 'https://gitlab.com/krss132005',
    icon: FaGitlab,
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kishankumar1328/',
    icon: FaLinkedinIn,
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:krss132005@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    id: 'phone',
    label: 'Phone',
    href: 'tel:+916380383183',
    icon: Phone,
    external: false,
  },
] as const;

const WAVE_RIBBON_PATHS = Array.from({ length: 14 }, (_, i) => {
  const yStart = 210 + i * 8;
  const c1y = 145 + i * 5;
  const c2y = 240 - i * 4;
  const yEnd = 78 + i * 11;
  return `M -40 ${yStart} C 360 ${c1y}, 860 ${c2y}, 1480 ${yEnd}`;
});

const WAVE_MESH_PATHS = Array.from({ length: 12 }, (_, i) => {
  const xShift = i * 45;
  return `M ${860 + xShift} 260 Q ${1040 + xShift * 0.7} ${120 - i * 4}, ${1460} ${65 + i * 13}`;
});

export function Footer() {
  const { scrollToHref } = useSmoothScroll();

  return (
    <footer
      className="relative overflow-hidden border-t border-[var(--border-color)]"
      style={{
        background:
          'linear-gradient(180deg, #F6F5F2 0%, #EFF4FA 54%, #E6EFF8 100%)',
      }}
    >
      {/* Top Headline + Monochrome Social Row */}
      <div className="container-shell pt-14 sm:pt-16 lg:pt-20 pb-8 sm:pb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <h2 className="font-display font-bold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] tracking-[-0.03em] text-[#131B38]">
            <span className="block">Let&apos;s Build</span>
            <span className="block">
              Something{' '}
              <span className="bg-gradient-to-r from-[#424B84] to-[#5662A8] bg-clip-text text-transparent">
                Intelligent.
              </span>
            </span>
          </h2>

          <nav
            aria-label="Footer Social and Contact Links"
            className="flex items-center gap-6 sm:gap-7"
          >
            {FOOTER_ICON_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="text-[#131B38] hover:text-[var(--accent-primary)] transition-colors duration-200 p-1"
                >
                  <Icon className="size-[22px] sm:size-6" aria-hidden="true" />
                </a>
              );
            })}
          </nav>
        </div>

        {/* Hairline Divider & Utility Metadata Row */}
        <div className="mt-10 sm:mt-12 pt-4 border-t border-[rgba(69,114,149,0.34)] flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] sm:text-[14px] text-[var(--text-secondary)]">
          <p>
            © 2026 {PERSON.firstName} {PERSON.lastName}
          </p>

          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToHref('#hero');
            }}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]/85 hover:text-[var(--accent-primary)] transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Bottom Atmospheric Wireframe Wave Showcase & Monumental Wordmark */}
      <div
        className="relative w-full min-h-[155px] sm:min-h-[225px] lg:min-h-[300px] pt-14 sm:pt-20 lg:pt-24 pb-6 sm:pb-9 lg:pb-12 overflow-hidden flex items-end justify-center"
        style={{
          background:
            'radial-gradient(ellipse 68% 90% at 50% 85%, rgba(255, 255, 255, 0.72) 0%, transparent 65%), radial-gradient(circle at 15% 45%, rgba(209, 227, 245, 0.85) 0%, transparent 55%), radial-gradient(circle at 86% 42%, rgba(217, 203, 232, 0.72) 0%, transparent 52%), linear-gradient(135deg, #DDEAF8 0%, #EAF0F9 48%, #DEEEF0 100%)',
        }}
      >
        {/* Parametric Wireframe Wave & HUD Crosshair Layer */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 285"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="footer-wave-glow" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.65" />
              <stop offset="70%" stopColor="#D9CBE8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Top-left subtle dot grid */}
          {Array.from({ length: 4 }, (_, r) =>
            Array.from({ length: 9 }, (_, c) => (
              <circle
                key={`${r}-${c}`}
                cx={44 + c * 14}
                cy={26 + r * 14}
                r="1.35"
                fill="#457295"
                fillOpacity="0.28"
              />
            ))
          )}

          {/* Subtle glowing sweeping ribbon */}
          <path
            d="M -20 225 C 340 165, 760 225, 1460 75 L 1460 175 C 940 275, 420 205, -20 265 Z"
            fill="url(#footer-wave-glow)"
          />

          {/* Flowing wireframe mesh curves */}
          {WAVE_RIBBON_PATHS.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity={0.22 + (i % 3) * 0.12}
              strokeWidth="0.9"
            />
          ))}
          {WAVE_MESH_PATHS.map((d, i) => (
            <path
              key={`m-${i}`}
              d={d}
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.24"
              strokeWidth="0.8"
            />
          ))}

          {/* Concentric dashed + solid orbital rings */}
          <circle
            cx="770"
            cy="155"
            r="142"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.48"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle
            cx="770"
            cy="155"
            r="120"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.72"
            strokeWidth="1.15"
          />

          {/* Subtle UI crosshairs & corner brackets */}
          <path
            d="M 110 105 H 165 V 150 M 1365 130 H 1404 V 155 M 652 38 H 696 M 652 38 V 68"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.58"
            strokeWidth="1"
          />
          {[
            [620, 42],
            [1250, 96],
          ].map(([cx, cy], idx) => (
            <g key={idx} stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.3">
              <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} />
              <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} />
            </g>
          ))}
        </svg>

        {/* Full-Width Architectural Wordmark */}
        <p
          aria-hidden="true"
          className="relative z-10 w-full text-center font-display font-bold uppercase select-none whitespace-nowrap text-[#131B38] leading-[0.86] tracking-[-0.045em] text-[clamp(2.55rem,11.65vw,13.25rem)] px-2"
        >
          KISHAN KUMAR
        </p>
      </div>
    </footer>
  );
}
