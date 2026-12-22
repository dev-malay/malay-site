import { useState } from 'react';
import { EXPERIENCE_DATA } from '@/constants/data';
import { BriefcaseIcon, ChevronRightIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

type Experience = (typeof EXPERIENCE_DATA)[number];

function WorkItem({
  company,
  role,
  date,
  sections,
  index,
}: Experience & { index: number }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = `work-panel-${index}`;

  return (
    <div>
      <div className="group relative flex items-center justify-between gap-4">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={panelId}
          aria-label={
            expanded
              ? `Hide ${company} details`
              : `Show ${company} details`
          }
          onClick={() => setExpanded((value) => !value)}
          className="absolute inset-0 cursor-pointer"
        />
        <div className="flex min-w-0 items-start gap-3">
          <span
            aria-hidden="true"
            className="flex size-6 shrink-0 items-center justify-center rounded-md border border-faint/15 bg-surface text-muted ring-1 ring-line ring-offset-1 ring-offset-background"
          >
            <BriefcaseIcon className="size-3.5" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="relative font-medium text-foreground">
                {company}
              </span>
              <ChevronRightIcon
                className={cn(
                  'size-3.5 text-muted transition-all duration-200',
                  expanded
                    ? 'rotate-90 opacity-100'
                    : 'opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100 [@media(hover:none)]:opacity-100',
                )}
              />
            </div>
            <p>{role}</p>
          </div>
        </div>
        <div className="shrink-0 text-right font-mono text-[13px] text-faint">
          <p>{date}</p>
        </div>
      </div>
      <div
        id={panelId}
        className={cn(
          'grid transition-[grid-template-rows,opacity] duration-200 ease-out',
          expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          {sections.map((section, sectionIndex) => (
            <div key={sectionIndex} className={sectionIndex > 0 ? 'mt-2' : ''}>
              {'heading' in section && section.heading && (
                <p className="mt-1 flex gap-2.5 pl-9 font-mono text-xs leading-6 text-faint">
                  {section.heading}
                </p>
              )}
              {section.points.map((point) => (
                <p key={point} className="mt-1 flex gap-2.5 pl-9">
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] size-1 shrink-0 rounded-full bg-faint"
                  />
                  <span className="min-w-0">{point}</span>
                </p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function WorkSection() {
  return (
    <section id="work" aria-label="work" className="pb-4">
      <SectionHeading className="mb-4">Work</SectionHeading>
      <div className="space-y-3">
        {EXPERIENCE_DATA.map((experience, index) => (
          <WorkItem
            key={experience.company}
            {...experience}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
