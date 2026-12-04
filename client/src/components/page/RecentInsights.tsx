import { ArrowUpRight } from "lucide-react";
import { CmsState } from "@/components/CmsState";
import { ImageFrame } from "@/components/page/ImageFrame";
import { Link } from "wouter";
import { getInsights, resolveMediaUrl } from "@/lib/cms-client";
import { useCmsResource } from "@/hooks/useCmsResource";

/** The three latest insights as an editorial grid. Normal page flow: nothing is pinned. */
export function RecentInsights() {
  const state = useCmsResource(() => getInsights(), []);

  return (
    <div className="journal-grid">
      <CmsState state={state} emptyMessage="New perspectives are being prepared. Check back soon.">
        {(list) =>
          list.slice(0, 3).map((item) => (
            <Link href={`/insights/${item.slug}`} className="journal-card" key={item.documentId}>
              <ImageFrame src={resolveMediaUrl(item.coverImage?.url)} alt="" className="journal-image" />
              <div className="journal-meta"><span>{item.category}</span><span>{item.readTime}</span></div>
              <h3>{item.title}<ArrowUpRight size={20} strokeWidth={1.4} aria-hidden="true" /></h3>
              <p>{item.excerpt}</p>
            </Link>
          ))
        }
      </CmsState>
    </div>
  );
}
