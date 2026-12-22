import { useEffect } from 'react';
import { useTheme } from '@/providers/ThemeProvider';
import { ThemeIcon } from './Icons';

export function ThemeToggle() {
  const { toggleTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== 'd' ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      ) {
        return;
      }
      toggleTheme();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleTheme]);

  return (
    <span className="group/tip relative flex">
      <button
        type="button"
        aria-label="Toggle mode"
        onClick={toggleTheme}
        className="flex cursor-pointer text-foreground/80 transition-colors hover:text-foreground"
      >
        <ThemeIcon className="size-4" />
      </button>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-full right-0 z-10 mt-2 flex -translate-y-1 items-center gap-2 rounded-md bg-foreground py-1 pr-1 pl-2 text-xs whitespace-nowrap text-background opacity-0 transition-all duration-100 group-hover/tip:translate-y-0 group-hover/tip:opacity-100"
      >
        Toggle mode
        <kbd className="rounded bg-background/20 px-1.5 font-sans text-[11px]">
          D
        </kbd>
      </span>
    </span>
  );
}
