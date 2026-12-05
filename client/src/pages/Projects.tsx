import { CmsState } from "@/components/CmsState";
import { PageHero } from "@/components/page/PageHero";
import { PageShell } from "@/components/SiteChrome";
import { ProjectCard } from "@/components/page/ProjectCard";
import { SectionHeading } from "@/components/page/SectionHeading";
import { Seo } from "@/components/page/Seo";
import { getProjects } from "@/lib/cms-client";
import { useCmsResource } from "@/hooks/useCmsResource";

export function ProjectsPage() {
  const state = useCmsResource(() => getProjects(), []);
  return <PageShell><Seo title="Our Projects" description="Explore AJIYA Urban Rise’s featured residential and masterplanned development projects in Abuja." /><PageHero eyebrow="Our projects" title={<>Places with a<br /><em>point of view.</em></>} copy="Our residential and masterplanned developments in Abuja." /><section className="section-pad bg-charcoal text-limestone"><div className="container"><div className="max-w-xl"><SectionHeading light eyebrow="The portfolio" title="Our developments." copy="Open a project to see its location, status and unit types." /></div><div className="portfolio-grid mt-14"><CmsState state={state} emptyMessage="New developments are being prepared. Get in touch to hear about what's coming next.">{(projectList) => projectList.map((project, index) => <ProjectCard key={project.documentId} project={project} delay={index * 110} />)}</CmsState></div></div></section></PageShell>;
}

export default ProjectsPage;
