import Link from "next/link";
import PairCallout, { type PairCalloutProps } from "@/components/PairCallout";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import { absUrl } from "@/lib/url";
import RelatedResources, { type RelatedResource } from "@/components/RelatedResources";
import ContentWithSidebar from "@/components/ContentWithSidebar";

export type ServiceScopeItem = {
  title: string;
  detail: string;
  /**
   * Optional sentence with one internal link, shown after the detail.
   * Added for Brief 7 (SEO project, 22 November 2026) so a scope item can
   * point to a resource without turning the detail into markup.
   */
  link?: { before: string; anchor: string; href: string; after: string };
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceLinePageProps = {
  /** Route of this page, e.g. "/services/integration". Used for breadcrumb and schema. */
  route: string;
  /** Service line name as it appears in navigation. */
  label: string;

  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  /** Optional caveat under the hero buttons. */
  heroNote?: string;

  /** The problem this line exists to solve. Two or three short paragraphs. */
  problemHeading: string;
  problemParagraphs: string[];

  /** What the work covers. Four to six items. */
  scope: ServiceScopeItem[];

  /** Named artefacts the client ends up holding. */
  deliverables: string[];

  /** Situations that mean it is time to call. */
  signals: string[];

  faqs: ServiceFaq[];

  /**
   * Optional cross-cutting pages, shown as "how we engage" links.
   * Used for systems selection and implementation oversight, which apply
   * across ERP, CRM and commerce rather than sitting inside any one of them.
   */
  engagementModes?: { route: string; label: string; detail: string }[];

  /**
   * Optional phased engagement shape, for service lines sold as a defined
   * piece of work rather than an open scope. Renders a numbered timeline
   * plus the artefacts held at the end.
   *
   * Do not state a buyer headcount, revenue band or company size anywhere
   * in here. Buyer profile is internal.
   */
  engagement?: {
    heading: string;
    intro: string;
    phases: { period: string; title: string; detail: string }[];
    /** Optional qualifier, e.g. when the engagement would be premature. */
    note?: string;
  };

  /**
   * Optional related insights or regulatory hub pages. Leave undefined where
   * there is no supporting content rather than linking something unrelated.
   * Brief 2, Task 3b (SEO project).
   */
  relatedResources?: RelatedResource[];
  /**
   * Optional links to matching move pages or the FDE page, shown under the
   * problem section. SEO brief for Batches 3 and 4, 30 October 2026.
   */
  callouts?: PairCalloutProps[];
};

/*
  Layout, agreed with Tejas 11 December 2026: problem, scope, deliverables,
  engagement, related resources and FAQs sit in the two-thirds column with
  the standard sidebar (src/lib/page-sidebars.ts, no author card on service
  pages). The dark offer band follows, full width.
*/
export default function ServiceLinePage({
  route,
  label,
  heroTitle,
  heroSubtitle,
  heroImage,
  heroImageAlt,
  heroNote,
  problemHeading,
  problemParagraphs,
  scope,
  deliverables,
  signals,
  faqs,
  engagementModes,
  engagement,
  relatedResources,
  callouts,
}: ServiceLinePageProps) {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
      { "@type": "ListItem", position: 2, name: "Services", item: absUrl("/services") },
      { "@type": "ListItem", position: 3, name: label, item: absUrl(route) },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: label,
    serviceType: label,
    url: absUrl(route),
    description: heroSubtitle,
    // Organization, not ProfessionalService. ProfessionalService is a
    // LocalBusiness subtype and Google then requires a street address, which
    // the firm does not publish. Brief 6, Task 1 (SEO project).
    provider: {
      "@type": "Organization",
      name: site.legalName,
      url: site.baseUrl,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${label} scope`,
      itemListElement: scope.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
      })),
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <div>
      <PageHero
        title={heroTitle}
        subtitle={heroSubtitle}
        primaryAction={{ label: site.movePlan.label, href: "/contact" }}
        secondaryAction={{ label: "Back to services", href: "/services" }}
        note={heroNote}
        imageSrc={heroImage}
        imageAlt={heroImageAlt}
      />

      <ContentWithSidebar route={route}>
      {/* THE PROBLEM */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold max-w-3xl">{problemHeading}</h2>
          <div className="mt-6 max-w-3xl space-y-4">
            {problemParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-slate-600 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          {callouts && callouts.length > 0 && (
            <div className="mt-10 grid gap-4">
              {callouts.map((c) => (
                <PairCallout key={c.href} {...c} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SCOPE */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold">What the work covers</h2>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {scope.map((item) => (
              <div key={item.title} className="bg-white border rounded-2xl p-8">
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                  {item.link && (
                    <>
                      {" "}
                      {item.link.before}{" "}
                      <Link href={item.link.href} className="text-indigo-700 underline underline-offset-2 hover:text-indigo-900">
                        {item.link.anchor}
                      </Link>
                      {item.link.after}
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERABLES AND SIGNALS */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">What you end up holding</h2>
              <p className="mt-3 text-slate-600">
                Named artefacts, handed over. Not a slide deck summarising them.
              </p>
              <ul className="mt-7 space-y-3">
                {deliverables.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border-2 border-slate-900 p-10">
              <h2 className="text-2xl font-semibold text-slate-900">When to call us</h2>
              <p className="mt-3 text-slate-600">
                Any one of these is enough. You do not need a defined project first.
              </p>
              <ul className="mt-7 space-y-4">
                {signals.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PHASED ENGAGEMENT */}
      {/*
        Sits between the deliverables block (bg-white) and the engagement
        modes block (bg-slate-50). No page currently uses both, so the
        alternation holds. If one ever does, flip this to bg-white.
      */}
      {engagement && engagement.phases.length > 0 && (
        <section className="py-24 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-semibold">{engagement.heading}</h2>
            <p className="mt-4 text-slate-600 max-w-3xl leading-relaxed">
              {engagement.intro}
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-12">
              {engagement.phases.map((phase) => (
                <div
                  key={phase.period}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
                    {phase.period}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-slate-900">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {phase.detail}
                  </p>
                </div>
              ))}
            </div>

            {engagement.note && (
              <p className="mt-10 max-w-3xl text-sm text-slate-600 leading-relaxed">
                {engagement.note}
              </p>
            )}
          </div>
        </section>
      )}

      {/* ENGAGEMENT MODES */}
      {engagementModes && engagementModes.length > 0 && (
        <section className="py-24 bg-slate-50">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-semibold">How we engage</h2>
            <p className="mt-4 text-slate-600 max-w-3xl leading-relaxed">
              These apply across every system we work on, not just this one.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-12">
              {engagementModes.map((mode) => (
                <Link
                  key={mode.route}
                  href={mode.route}
                  className="rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <h3 className="text-lg font-semibold text-slate-900">{mode.label}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{mode.detail}</p>
                  <div className="mt-5 text-sm font-medium text-indigo-700">Read more →</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RELATED RESOURCES */}
      {relatedResources && relatedResources.length > 0 && (
        <RelatedResources resources={relatedResources} />
      )}

      {/* FAQs */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold">FAQs</h2>

          <div className="mt-12 grid gap-6">
            {faqs.map((faq) => (
              <details key={faq.question} className="bg-slate-50 border rounded-2xl p-6">
                <summary className="cursor-pointer font-semibold text-slate-900">
                  {faq.question}
                </summary>
                <div className="mt-3 text-sm text-slate-600 leading-relaxed">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      </ContentWithSidebar>

      {/* ENTRY OFFER CTA. Every ServiceLinePage is a technology page, so this
          carries the technology offer. If a non-technology page ever adopts
          this component, make the offer a prop. */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-semibold">A free working session, then a plan you can act on</h2>
              <p className="mt-4 text-slate-300 leading-relaxed">
                {site.movePlan.session}, and you leave with a one-page plan of the move. Week 1
                turns it into the full plan and checks the strategy behind it. Included if you go
                ahead, a fixed fee {site.movePlan.week1Fee.toLowerCase()} if you stop, and you
                keep the plan.
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-block bg-indigo-600 hover:bg-indigo-700 px-6 py-3 rounded-lg font-medium"
              >
                {site.movePlan.label}
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-800/40 p-8">
              <p className="text-slate-300 leading-relaxed">
                {site.positioning.independenceShort}
              </p>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </div>
  );
}
