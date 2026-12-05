import { DownloadsCta } from "@/components/page/Downloads";
import { CmsState } from "@/components/CmsState";
import { SectionHeading } from "@/components/page/SectionHeading";
import { getTeamMembers, resolveMediaUrl } from "@/lib/cms-client";
import { initials } from "@/lib/format";
import { useCmsResource } from "@/hooks/useCmsResource";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function TeamSection() {
  const state = useCmsResource(() => getTeamMembers(), []);
  const gridRef = useScrollReveal<HTMLDivElement>(".team-card", [state.status]);
  return <section className="section-pad bg-stone"><div className="container"><div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-end"><SectionHeading eyebrow="The people behind the work" title="Meet the team." copy="The people who look after leadership, legal work, communications, marketing, technology and administration at AJIYA." /><DownloadsCta compact /></div><div className="team-grid mt-14" ref={gridRef}><CmsState state={state} emptyMessage="Team profiles are being finalized. Reach out and we'll connect you with the right person directly.">{(members) => members.map((member) => (
          <article className="team-card" key={member.documentId}>
            <div className="team-photo">
              {member.photo?.url
                ? <img src={resolveMediaUrl(member.photo.url)} alt={member.photo.alternativeText || `${member.name}, ${member.role}`} width={533} height={533} loading="lazy" decoding="async" />
                : <span className="team-initials" aria-hidden="true">{initials(member.name)}</span>}
            </div>
            <div className="team-body">
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-copy">{member.note}</p>
              {!member.verified && <span className="team-note">Profile details to be confirmed</span>}
            </div>
          </article>
        ))}</CmsState></div></div></section>;
}
