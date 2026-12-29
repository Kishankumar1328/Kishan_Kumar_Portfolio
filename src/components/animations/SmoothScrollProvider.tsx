'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollToHref: (href: string, immediate?: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToHref: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  const scrollToHref = useCallback((href: string, immediate = false) => {
    const id = href.replace(/^#/, '');
    if (!id) return;

    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, '', `#${id}`);
    }

    const navHeight = window.innerWidth >= 768 ? 72 : 60;

    if (id === 'hero') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, {
          immediate,
          duration: immediate ? 0 : 0.7,
        });
      } else {
        window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
      }
      return;
    }

    const target = document.getElementById(id);
    if (!target) return;

    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - navHeight
    );

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetTop, {
        immediate,
        duration: immediate ? 0 : 0.75,
      });
    } else {
      window.scrollTo({
        top: targetTop,
        behavior: immediate ? 'auto' : 'smooth',
      });
    }
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let tick: ((time: number) => void) | null = null;
    let lenis: Lenis | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 0.9,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(500, 33);
    }

    if (window.location.hash) {
      const initialHash = window.location.hash;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          scrollToHref(initialHash, true);
        });
      });
    }

    const onHashChange = () => {
      if (window.location.hash) {
        scrollToHref(window.location.hash, false);
      }
    };
    window.addEventListener('hashchange', onHashChange);

    return () => {
      window.removeEventListener('hashchange', onHashChange);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, [scrollToHref]);

  return (
    <SmoothScrollContext.Provider value={{ scrollToHref }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SmoothScrollContext.Provider>
  );
}
