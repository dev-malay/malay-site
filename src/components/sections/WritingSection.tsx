import { BLOGS_DATA } from '@/constants/data';
import { PenIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function WritingSection() {
  return (
    <section id="writing" aria-label="writing" className="screen-line-bottom relative pb-4">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -left-[18px] z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18px] -bottom-px z-10 size-[3px] bg-foreground opacity-40 max-sm:hidden"
      />
      <SectionHeading className="mb-4">Writing</SectionHeading>
      <div>
        {BLOGS_DATA.map((blog) => (
          <article key={blog.id} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-md border border-faint/15 bg-surface text-muted ring-1 ring-line ring-offset-1 ring-offset-background"
            >
              <PenIcon className="size-3.5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-medium text-foreground">{blog.title}</h3>
                <span className="shrink-0 font-mono text-[13px] text-faint">
                  {blog.date}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
