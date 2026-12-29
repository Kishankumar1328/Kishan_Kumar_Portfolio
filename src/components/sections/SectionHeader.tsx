import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  id?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  id,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4 max-w-3xl">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-[var(--accent-primary)] shrink-0" aria-hidden="true" />
        <span className="type-tech-label text-[var(--accent-primary)]">{eyebrow}</span>
      </div>
      <h2 id={id} className="type-section-heading text-[var(--text-primary)]">
        {title}
      </h2>
      {description && (
        <p className="type-body text-[var(--text-secondary)] max-w-2xl">{description}</p>
      )}
    </div>
  );
}
