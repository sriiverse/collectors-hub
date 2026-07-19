import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default:   'border-transparent bg-brand-100 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300',
        secondary: 'border-transparent bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300',
        outline:   'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400',
        premium:   'border-transparent bg-gradient-brand text-white',
        destructive:'border-transparent bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400',
        success:   'border-transparent bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
        warning:   'border-transparent bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
      },
      size: {
        sm:   'px-1.5 py-0 text-[10px]',
        default:'px-2.5 py-0.5 text-xs',
        lg:   'px-3 py-1 text-sm',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant, size }), className)} {...props} />;
}

export { Badge, badgeVariants };