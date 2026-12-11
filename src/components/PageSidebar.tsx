import InsightSidebar from "@/components/InsightSidebar";
import { PAGE_SIDEBARS } from "@/lib/page-sidebars";
import { tejas } from "@/lib/authors";

/**
 * The standard sidebar for a page that is not an insight article, read from
 * src/lib/page-sidebars.ts by route. Service pages (/services/...) show no
 * author card; move and regulatory hub pages do. Agreed 11 December 2026.
 */
export default function PageSidebar({ route }: { route: string }) {
  const entry = PAGE_SIDEBARS[route];
  if (!entry) {
    throw new Error(`No sidebar entry for ${route}. Add one to src/lib/page-sidebars.ts.`);
  }
  const notSelf = <T extends { href: string }>(links: T[]) => links.filter((l) => l.href !== route);
  return (
    <InsightSidebar
      cta={entry.cta}
      author={route.startsWith("/services") ? undefined : tejas}
      relatedServices={notSelf(entry.relatedServices)}
      related={notSelf(entry.related)}
      relatedHeading={entry.relatedHeading}
    />
  );
}
