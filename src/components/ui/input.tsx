import * as React from 'react';
import { cn } from '@/lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        'w-full rounded-[10px] bg-[var(--bg-secondary)] border border-[var(--border-color)] px-4 py-3 text-sm sm:text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/65 focus:border-[var(--accent-primary)] outline-none transition-colors',
        className
      )}
      {...props}
    />
  )
);
Input.displayName = 'Input';
