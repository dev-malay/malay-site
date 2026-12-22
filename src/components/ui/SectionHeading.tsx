import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  children: ReactNode;
  className?: string;
};

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        'screen-line-top screen-line-bottom relative py-3 text-lg font-semibold tracking-tight text-foreground',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[calc(100%_+_17px)] w-screen bg-[image:var(--stripes)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[calc(100%_+_17px)] w-screen bg-[image:var(--stripes)]"
      />
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-[18px] z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -right-[18px] z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-[18px] z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-[18px] z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
    </h2>
  );
}
