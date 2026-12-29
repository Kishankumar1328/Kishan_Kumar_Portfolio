import * as React from 'react';
import { cn } from '@/lib/utils';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        'w-full rounded-[10px] bg-[var(--bg-secondary)] border border-[var(--border-color)] px-4 py-3 text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:border-[var(--accent-primary)] outline-none transition-colors resize-none',
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = 'Textarea';
