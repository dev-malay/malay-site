import { SOCIAL_LINKS } from '@/constants/data';
import { BrandIcon } from '@/components/ui/BrandIcon';
import { ArrowUpRightIcon, MailIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

function socialHref(label: string, fallback: string) {
  return SOCIAL_LINKS.find((link) => link.label === label)?.href ?? fallback;
}

type ContactItem = {
  label: string;
  href: string;
  external: boolean;
  icon: ReactNode;
};

const CONTACT_ITEMS: ContactItem[] = [
  {
    label: 'GitHub',
    href: socialHref('github', 'https://github.com/dev-malay'),
    external: true,
    icon: <BrandIcon name="github" className="size-4" />,
  },
  {
    label: 'Twitter',
    href: socialHref('twitter/x', 'https://x.com/max_codes'),
    external: true,
    icon: <BrandIcon name="x" className="size-4" />,
  },
  {
    label: 'LinkedIn',
    href: socialHref('linkedIn', '#'),
    external: false,
    icon: <BrandIcon name="linkedin" className="size-4" />,
  },
  {
    label: 'Email',
    href: socialHref('mail', 'mailto:malayworkz@gmail.com'),
    external: false,
    icon: <MailIcon className="size-4" />,
  },
];

export function ContactSection() {
  return (
    <section id="contact" aria-label="contact">
      <SectionHeading>Contact</SectionHeading>
      <ul className="-mx-4 grid grid-cols-2 sm:grid-cols-4">
        {CONTACT_ITEMS.map((item, index) => {
          const external = item.external || item.href.startsWith('http');
          return (
            <li key={item.label} className="relative">
              <a
                href={item.href}
                className="group flex items-center justify-center gap-2.5 px-4 py-4 text-sm text-muted no-underline transition-colors hover:bg-btn hover:text-foreground"
                {...(external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <span className="grid size-8 place-items-center rounded-lg border border-btn-border bg-btn transition-colors">
                  {item.icon}
                </span>
                {item.label}
                <ArrowUpRightIcon className="size-3.5 text-faint transition-colors group-hover:text-foreground" />
              </a>
              {index < 3 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-y-0 right-0 w-px bg-[image:var(--dots-y)]',
                    index === 1 && 'max-sm:hidden',
                  )}
                />
              )}
              {index < 2 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[image:var(--dots-x)] sm:hidden"
                />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
