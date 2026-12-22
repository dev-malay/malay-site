import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { ContactSection } from '@/components/sections/ContactSection';
import { WorkSection } from '@/components/sections/WorkSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { OpenSourceSection } from '@/components/sections/OpenSourceSection';
import { GithubActivitySection } from '@/components/sections/GithubActivitySection';
import { StackSection } from '@/components/sections/StackSection';
import { WritingSection } from '@/components/sections/WritingSection';
import { usePageTitle } from '@/lib/usePageTitle';

export default function HomePage() {
  usePageTitle('malay | max');

  return (
    <div className="overflow-x-clip">
      <main className="column-lines mx-auto max-w-[43.75rem] bg-background px-4 pt-12 sm:pt-16">
        <SiteHeader />
        <div className="space-y-4 py-4">
          <p>
            I build software that feels alive - on to making ideas shippable,
            with an obsession for the details most people never notice but
            everyone feels.
          </p>
          <p>
            My range runs from multi-agent systems and RAG pipelines to
            full-stack AI/web apps. Day to day it's Next.js and TypeScript, plus
            whatever gets the job done.
          </p>
          <p>5x Hackathons. 2x Startup SWE.</p>
          <p>Available for ~ Full-Time, Freelance, or Collabs.</p>
        </div>
        <ContactSection />
        <WorkSection />
        <ProjectsSection />
        <OpenSourceSection />
        <GithubActivitySection />
        <StackSection />
        <WritingSection />
        <SiteFooter />
      </main>
    </div>
  );
}
