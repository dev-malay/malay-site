import { DitherBackdrop } from '@/components/ui/DitherBackdrop';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function SiteHeader() {
  return (
    <header className="screen-line-bottom isolate flex items-center gap-3 py-5 sm:gap-4 sm:py-3">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-[18px] z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18px] -bottom-px z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -top-12 bottom-px -z-10 overflow-hidden [mask-image:radial-gradient(ellipse_45%_60%_at_27%_65%,transparent_45%,black_100%)] sm:-top-16"
      >
        <DitherBackdrop />
      </div>
      <img
        src="/max4.jpg"
        alt="malay"
        className="size-16 shrink-0 rounded-full border border-line object-cover sm:size-20"
      />
      <div className="min-w-0">
        <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          malay
        </h1>
        <div>
          <p className="shimmer shimmer-once shimmer-duration-1500 inline-block text-nowrap font-mono text-sm text-muted">
            wired in · ai &amp; infra
          </p>
        </div>
      </div>
      <div className="absolute -top-12 right-0 flex h-12 items-center sm:-top-16 sm:h-16">
        <ThemeToggle />
      </div>
    </header>
  );
}
