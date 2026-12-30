'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Code2,
  Folder,
  Home,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useSmoothScroll } from '@/components/animations/SmoothScrollProvider';
import { KkLogo } from './KkLogo';

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', href: '#hero', icon: Home },
  { id: 'about', label: 'About', href: '#about', icon: User },
  { id: 'skills', label: 'Skills', href: '#skills', icon: Code2 },
  { id: 'projects', label: 'Projects', href: '#projects', icon: Folder },
  { id: 'experience', label: 'Experience', href: '#experience', icon: Briefcase },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Mail },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clickedId, setClickedId] = useState<string | null>(null);
  const lockTimerRef = useRef<number | null>(null);
  const activeId = useActiveSection(SECTION_IDS);
  const currentActive = clickedId ?? (activeId || 'hero');
  const { scrollToHref } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const clearClickLock = () => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
      setClickedId(null);
    };

    window.addEventListener('wheel', clearClickLock, { passive: true });
    window.addEventListener('touchmove', clearClickLock, { passive: true });
    return () => {
      window.removeEventListener('wheel', clearClickLock);
      window.removeEventListener('touchmove', clearClickLock);
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.documentElement.classList.add('no-scroll');
      document.body.classList.add('no-scroll');
    } else {
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    }
    return () => {
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id?: string
  ) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      setMobileOpen(false);

      if (id) {
        setClickedId(id);
        if (lockTimerRef.current !== null) {
          window.clearTimeout(lockTimerRef.current);
        }
        lockTimerRef.current = window.setTimeout(() => {
          setClickedId(null);
          lockTimerRef.current = null;
        }, 850);
      }

      scrollToHref(href);
    } else {
      setMobileOpen(false);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full h-[60px] md:h-[72px] transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300 ${
          scrolled
            ? 'bg-[var(--bg-glass-strong)] backdrop-blur-xl border-b border-[var(--border-color)] shadow-[var(--shadow-soft)]'
            : 'bg-[var(--palette-powder-blue)]/55 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="container-shell h-full flex items-center justify-between gap-4">
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero', 'hero')}
            className="inline-flex items-center text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors duration-200 py-1 shrink-0"
            aria-label="Kishan Kumar Home"
          >
            <KkLogo className="w-9 md:w-12 h-auto" />
          </a>

          {/* Morphing Pastel Pill Navigation (Desktop & Tablet) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1.5 rounded-full bg-white/88 backdrop-blur-xl border border-[var(--palette-powder-blue)]/90 p-1.5 shadow-[0_8px_24px_-10px_rgba(66,75,132,0.16)]"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = currentActive === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href, item.id)}
                  aria-label={item.label}
                  aria-current={isActive ? 'location' : undefined}
                  title={item.label}
                  className={`inline-flex items-center justify-center rounded-full h-10 transition-all duration-300 ease-out border ${
                    isActive
                      ? 'px-4 gap-2 bg-[#DCEBFB] border-[#BDD8F4] text-[var(--accent-primary)] font-semibold shadow-2xs'
                      : 'w-10 px-0 bg-white border-[var(--palette-powder-blue)]/75 text-[var(--text-primary)] hover:border-[var(--accent-primary)]/45 hover:text-[var(--accent-primary)] hover:bg-[#F3F8FD]'
                  }`}
                >
                  <Icon className="size-[18px] shrink-0 stroke-[1.9]" aria-hidden="true" />
                  {isActive && (
                    <span className="text-[14px] leading-none whitespace-nowrap">
                      {item.label}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
              className="type-btn inline-flex items-center justify-center h-10 px-5 rounded-[8px] bg-[var(--accent-primary)] text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] font-semibold transition-colors duration-200 shadow-sm whitespace-nowrap"
            >
              Get In Touch
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="md:hidden inline-flex items-center justify-center size-10 rounded-[8px] bg-[var(--bg-glass-strong)] border border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        className={`fixed inset-0 z-40 md:hidden bg-[var(--bg-primary)]/95 backdrop-blur-xl transition-all duration-300 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="container-shell pt-24 pb-10 h-full flex flex-col justify-between">
          <nav aria-label="Mobile Links" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = currentActive === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href, item.id)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-[14px] border transition-colors ${
                    isActive
                      ? 'bg-[#DCEBFB] border-[#BDD8F4] text-[var(--accent-primary)]'
                      : 'bg-[var(--bg-secondary)] border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]/60'
                  }`}
                >
                  <span className="inline-flex items-center gap-3 font-display text-xl font-semibold">
                    <Icon className="size-5 stroke-[1.9]" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    0{idx + 1}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-[var(--border-color)]">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact', 'contact')}
              className="type-btn w-full inline-flex items-center justify-center h-12 px-5 rounded-[8px] bg-[var(--accent-primary)] text-[var(--text-on-accent)] hover:bg-[var(--accent-primary-hover)] font-semibold transition-colors shadow-sm"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
