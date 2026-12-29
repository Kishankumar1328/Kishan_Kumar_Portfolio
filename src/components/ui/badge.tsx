import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-[6px] border px-2.5 py-1 font-mono text-[12px] font-medium tracking-[0.06em] uppercase transition-colors',
  {
    variants: {
      variant: {
        default: 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)]',
        accent: 'border-[var(--accent-primary)]/30 bg-[var(--palette-powder-blue)]/60 text-[var(--accent-primary)]',
        muted: 'border-[var(--border-color)] bg-[var(--bg-muted)] text-[var(--text-secondary)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
