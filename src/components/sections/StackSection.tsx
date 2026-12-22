import { BrandIcon, type IconName } from '@/components/ui/BrandIcon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SKILLS_DATA } from '@/constants/data';

type SkillMeta = {
  group: string;
  icon: IconName;
  href: string;
};

const SKILL_META: Record<string, SkillMeta> = {
  JavaScript: {
    group: 'Language',
    icon: 'javascript',
    href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
  },
  TypeScript: {
    group: 'Language',
    icon: 'typescript',
    href: 'https://www.typescriptlang.org',
  },
  Python: {
    group: 'Language',
    icon: 'python',
    href: 'https://www.python.org',
  },
  React: {
    group: 'Frontend',
    icon: 'react',
    href: 'https://react.dev',
  },
  NextJs: {
    group: 'Frontend',
    icon: 'nextdotjs',
    href: 'https://nextjs.org',
  },
  Tailwind: {
    group: 'Frontend',
    icon: 'tailwindcss',
    href: 'https://tailwindcss.com',
  },
  'shadcn/ui': {
    group: 'Frontend',
    icon: 'shadcnui',
    href: 'https://ui.shadcn.com',
  },
  Nodejs: {
    group: 'Backend',
    icon: 'nodedotjs',
    href: 'https://nodejs.org',
  },
  Bun: {
    group: 'Backend',
    icon: 'bun',
    href: 'https://bun.sh',
  },
  Express: {
    group: 'Backend',
    icon: 'express',
    href: 'https://expressjs.com',
  },
  WebSockets: {
    group: 'Backend',
    icon: 'websockets',
    href: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
  },
  MongoDB: {
    group: 'Database',
    icon: 'mongodb',
    href: 'https://www.mongodb.com',
  },
  Postgres: {
    group: 'Database',
    icon: 'postgresql',
    href: 'https://www.postgresql.org',
  },
  MySQL: {
    group: 'Database',
    icon: 'mysql',
    href: 'https://www.mysql.com',
  },
  Redis: {
    group: 'Database',
    icon: 'redis',
    href: 'https://redis.io',
  },
  Prisma: {
    group: 'Database',
    icon: 'prisma',
    href: 'https://www.prisma.io',
  },
  Git: {
    group: 'Cloud & DevOps',
    icon: 'git',
    href: 'https://git-scm.com',
  },
  GitHub: {
    group: 'Cloud & DevOps',
    icon: 'github',
    href: 'https://github.com',
  },
  Docker: {
    group: 'Cloud & DevOps',
    icon: 'docker',
    href: 'https://www.docker.com',
  },
  AWS: {
    group: 'Cloud & DevOps',
    icon: 'amazonaws',
    href: 'https://aws.amazon.com',
  },
  Vercel: {
    group: 'Cloud & DevOps',
    icon: 'vercel',
    href: 'https://vercel.com',
  },
  Render: {
    group: 'Cloud & DevOps',
    icon: 'render',
    href: 'https://render.com',
  },
  OpenAI: {
    group: 'AI',
    icon: 'openai',
    href: 'https://openai.com',
  },
  'Claude Code': {
    group: 'AI',
    icon: 'claude',
    href: 'https://claude.com/product/claude-code',
  },
  Cursor: {
    group: 'AI',
    icon: 'cursor',
    href: 'https://cursor.com',
  },
  Codex: {
    group: 'AI',
    icon: 'openai',
    href: 'https://openai.com/codex/',
  },
};

const GROUP_ORDER = [
  'Language',
  'Frontend',
  'Backend',
  'Database',
  'Cloud & DevOps',
  'AI',
];

const GROUPS = GROUP_ORDER.map((label) => ({
  label,
  items: SKILLS_DATA.filter((skill) => SKILL_META[skill.label]?.group === label),
}));

export function StackSection() {
  return (
    <section id="stack" aria-label="stack">
      <SectionHeading>Stack</SectionHeading>
      <div className="relative -mx-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-52 w-px bg-[image:var(--dots-y)] max-sm:hidden"
        />
        {GROUPS.map((group, groupIndex) => (
          <div
            key={group.label}
            className="grid items-start gap-y-2 bg-[image:var(--dots-x)] bg-[length:100%_1px] bg-bottom bg-no-repeat p-4 last:bg-none sm:grid-cols-[12rem_1fr]"
          >
            <div className="text-sm leading-6">
              <span
                aria-hidden="true"
                className="mr-1.5 font-mono text-[13px] text-muted/80 select-none"
              >
                {String(groupIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-foreground">{group.label}</span>
            </div>
            <ul className="flex flex-wrap gap-1.5 sm:px-4">
              {group.items.map((skill) => {
                const meta = SKILL_META[skill.label];
                return (
                  <li key={skill.label} className="flex">
                    <a
                      href={meta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-6 items-center gap-[5px] rounded-full bg-chip px-2 font-mono text-xs text-foreground no-underline shadow-[inset_0_0_0_1px_var(--line)]"
                    >
                      <BrandIcon
                        name={meta.icon}
                        className="size-3.5 shrink-0 text-muted/80"
                      />
                      {skill.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
