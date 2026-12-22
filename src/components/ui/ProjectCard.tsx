import { useEffect, useRef, type ReactNode } from 'react';
import type { PROJECTS_DATA } from '@/constants/data';
import { BrandIcon, type IconName } from '@/components/ui/BrandIcon';
import { DitherBackdrop } from '@/components/ui/DitherBackdrop';
import { GlobeIcon } from '@/components/ui/Icons';

export type ProjectData = (typeof PROJECTS_DATA)[number];

const STACK_ICONS: Record<string, IconName> = {
  Bun: 'bun',
  TypeScript: 'typescript',
  Turborepo: 'turborepo',
  SQLite: 'sqlite',
  Redis: 'redis',
  gRPC: 'grpc',
  'Cosine Vectors': 'cosine',
  Express: 'express',
  NeonDB: 'neon',
  React: 'react',
  Drizzle: 'drizzle',
  'Redis Streams': 'redis',
  PostgreSQL: 'postgresql',
  Prisma: 'prisma',
  WebSockets: 'websockets',
  'Next.js': 'nextdotjs',
  'Tailwind CSS': 'tailwindcss',
};

function ProjectPreview({
  name,
  video,
  poster,
  img,
}: {
  name: string;
  video?: string;
  poster?: string;
  img?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.play().catch(() => {});
        } else {
          element.pause();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (video) {
    return (
      <video
        ref={videoRef}
        src={video}
        poster={poster ?? img}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`${name} demo`}
        className="block aspect-video w-full object-cover"
      />
    );
  }

  return (
    <img
      src={img ?? '/projects/substrate.svg'}
      alt={`${name} preview`}
      decoding="async"
      className="block aspect-video w-full object-cover"
    />
  );
}

function ProjectAction({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  const external = href.startsWith('http');
  return (
    <span className="group/tip relative flex">
      <a
        href={href}
        aria-label={label}
        className="flex size-7 items-center justify-center rounded-lg border border-btn-border bg-btn text-muted/80 no-underline transition-all hover:bg-btn-hover hover:text-foreground active:scale-[0.98]"
        {...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {children}
      </a>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 translate-y-1 rounded-md bg-foreground px-2 py-1 text-xs whitespace-nowrap text-background opacity-0 transition-all duration-100 group-hover/tip:translate-y-0 group-hover/tip:opacity-100"
      >
        {label}
      </span>
    </span>
  );
}

export function ProjectCard({ project }: { project: ProjectData }) {
  const { name, tagline, desc, stack, link, github, img, video, poster, status } =
    project;
  const target = link ?? github ?? '#';
  const tech = (stack ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const liveLabel = status ?? 'Live';

  return (
    <article className="group/card flex flex-col text-muted">
      <a
        href={target}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="block aspect-video overflow-hidden rounded-xl border border-line bg-surface no-underline"
      >
        <div className="relative size-full bg-background">
          <DitherBackdrop />
          <div className="absolute top-[17%] left-1/2 w-[90%] -translate-x-1/2 overflow-hidden rounded-md border border-black/10 shadow-xl shadow-black/20 transition-transform duration-300 ease-out group-hover/card:-translate-y-2 motion-reduce:transition-none dark:border-white/15 dark:shadow-black/60">
            <ProjectPreview
              name={name}
              video={video}
              poster={poster}
              img={img}
            />
          </div>
        </div>
      </a>
      <div className="flex flex-1 flex-col pt-3">
        <h3 className="font-medium text-foreground">
          <a
            href={target}
            target="_blank"
            rel="noopener noreferrer"
            className="decoration-transparent hover:decoration-transparent"
          >
            {name}
          </a>
          {tagline && (
            <span className="ml-2 font-mono text-xs font-normal text-faint">
              — {tagline}
            </span>
          )}
        </h3>
        <p className="mt-1.5 line-clamp-4 text-sm">{desc}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <ul className="flex flex-wrap items-center gap-2.5 pb-1.5">
            {tech.map((item, index) => (
              <li
                key={`${item}-${index}`}
                className="group/tip relative flex text-muted/80 transition-colors hover:text-foreground"
              >
                <BrandIcon
                  name={STACK_ICONS[item] ?? 'grpc'}
                  className="size-4"
                />
                <span className="sr-only">{item}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 translate-y-1 rounded-md bg-foreground px-2 py-1 text-xs whitespace-nowrap text-background opacity-0 transition-all duration-100 group-hover/tip:translate-y-0 group-hover/tip:opacity-100"
                >
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 gap-1.5">
            {github && (
              <ProjectAction href={github} label="GitHub">
                <BrandIcon name="github" className="size-4" />
              </ProjectAction>
            )}
            {link && (
              <ProjectAction href={link} label={liveLabel}>
                <GlobeIcon className="size-4" />
              </ProjectAction>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
