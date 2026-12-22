import { ICONS, type IconName } from '@/constants/icons';
import { cn } from '@/lib/utils';

type BrandIconProps = {
  name: IconName;
  className?: string;
};

export function BrandIcon({ name, className }: BrandIconProps) {
  const icon = ICONS[name];
  return (
    <svg
      viewBox={icon.viewBox}
      fill="currentColor"
      aria-hidden="true"
      className={cn('size-4', className)}
    >
      <path d={icon.path} />
    </svg>
  );
}

export type { IconName };
