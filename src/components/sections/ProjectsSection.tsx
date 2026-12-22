import { Fragment } from 'react';
import { PROJECTS_DATA } from '@/constants/data';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function ProjectsSection() {
  const rows: (typeof PROJECTS_DATA)[] = [];
  for (let i = 0; i < PROJECTS_DATA.length; i += 2) {
    rows.push(PROJECTS_DATA.slice(i, i + 2));
  }

  return (
    <section id="projects" aria-label="projects" className="pb-4">
      <SectionHeading className="mb-4">Projects</SectionHeading>
      <div className="relative flex flex-col gap-3 sm:gap-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -bottom-4 left-1/2 w-px bg-[image:var(--dots-y)] max-sm:hidden"
        />
        {rows.map((row, rowIndex) => (
          <Fragment key={rowIndex}>
            {rowIndex > 0 && (
              <div
                aria-hidden="true"
                className="-mx-4 h-px bg-[image:var(--dots-x)] max-sm:hidden"
              />
            )}
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-8">
              {row.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
