'use client';

import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: readonly string[]): string {
  const fallbackId = sectionIds[0] ?? '';
  const [activeId, setActiveId] = useState<string>(fallbackId);

  useEffect(() => {
    if (sectionIds.length === 0) return;

    let frame = 0;

    const computeActive = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const navHeight = window.innerWidth >= 768 ? 72 : 60;

      if (scrollY < 80 && sectionIds.includes('hero')) {
        setActiveId('hero');
        return;
      }

      const nearBottom =
        scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? fallbackId);
        return;
      }

      // Use deterministic reading line instead of intersectionRatio so tall sections (e.g. #projects) never lose to shorter neighbors
      const readingLine = scrollY + navHeight + 140;
      let current = fallbackId;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= readingLine) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const scheduleCompute = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener('scroll', scheduleCompute, { passive: true });
    window.addEventListener('resize', scheduleCompute, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleCompute);
      window.removeEventListener('resize', scheduleCompute);
    };
  }, [sectionIds, fallbackId]);

  return activeId;
}
