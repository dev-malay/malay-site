export function SiteFooter() {
  return (
    <footer className="screen-line-bottom flex items-center justify-between gap-4 pt-3 pb-[calc(env(safe-area-inset-bottom)_+_0.75rem)] font-mono text-xs text-faint">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-[18px] z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18px] -bottom-px z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
      <p className="min-w-0">
        always down to meet people building interesting things. ai, agent
        infra, open source, startups.
      </p>
      <p className="shrink-0">© 2026 malay</p>
    </footer>
  );
}
