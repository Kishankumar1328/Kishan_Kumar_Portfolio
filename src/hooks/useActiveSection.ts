'use client';

import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds: string[]): string {
  const fallbackId = sectionIds[0] ?? '';
  const [activeId, setActiveId] = useState<string>(fallbackId);

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 160 && sectionIds.includes('hero')) {
          setActiveId('hero');
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        } else if (window.scrollY < 220) {
          setActiveId(fallbackId);
        }
      },
      {
        rootMargin: '-22% 0px -55% 0px',
        threshold: [0.08, 0.25, 0.5],
      }
    );

    const onScrollTop = () => {
      if (window.scrollY < 140 && sectionIds.includes('hero')) {
        setActiveId('hero');
      }
    };

    elements.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', onScrollTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollTop);
    };
  }, [sectionIds, fallbackId]);

  return activeId;
}
