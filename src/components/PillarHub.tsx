import Link from "next/link";
import PairCallout, { type PairCalloutProps } from "@/components/PairCallout";
import ContentWithSidebar from "@/components/ContentWithSidebar";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import { absUrl } from "@/lib/url";
import type { Pillar } from "@/lib/service-pillars";

export type PillarFaq = {
  question: string;
  answer: string;
};

export type PillarHubProps = {
  pillar: Pillar;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  /** Optional caveat under the hero buttons. */
  heroNote?: string;

  /** Why this pillar exists. Two or three short paragraphs. */
  problemHeading: string;
  problemParagraphs: string[];

  /** Situations that mean it is time to call. */
  signals: string[];

  faqs: PillarFaq[];

  /**
   * Optional override for the hero and "When to call us" call to action.
   * Defaults to the assessment. Used where the reader is not a buyer of an
   * assessment, for example a manufacturer arriving from sourcing outreach.
   */
  primaryAction?: { label: string; href: string };

  /** Optional replacement for the line under "When to call us". */
  signalsIntro?: string;
  /**
   * Optional links to matching move pages or the FDE page, shown under the
   * problem section. SEO brief for Batches 3 and 4, 30 October 2026.
   */
  callouts?: PairCalloutProps[];
};

export default function PillarHub({
  pillar,
  heroTitle,
  heroSubtitle,
  heroImage,
  heroImageAlt,
  heroNote,
  problemHeading,
  problemParagraphs,
  signals,
  faqs,
  primaryAction,
  signalsIntro,
  callouts,
}: PillarHubProps) {
  const cta = primaryAction ?? { label: site.assessment.label, href: "/contact" };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
      { "@type": "ListItem", position: 2, name: "Services", item: absUrl("/services") },
      { "@type": "ListItem", position: 3, name: pillar.title, item: absUrl(pillar.route) },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pillar.title,
    serviceType: pillar.title,
    url: absUrl(pillar.route),
    description: pillar.summary,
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
      name: `${pillar.title} services`,
      itemListElement: pillar.lines.map((line, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: line.label,
        description: line.summary,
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
        primaryAction={cta}
        secondaryAction={{ label: "All services", href: "/services" }}
        note={heroNote}
        imageSrc={heroImage}
        imageAlt={heroImageAlt}
      />

      {/* Two-thirds column with the standard sidebar, 11 December 2026. */}
      <ContentWithSidebar route={pillar.route}>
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

      {/* SERVICE LINES */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold">What this covers</h2>
          <p className="mt-4 text-slate-600 max-w-3xl leading-relaxed">{pillar.rationale}</p>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {pillar.lines.map((line) => {
              // A line whose route is an anchor on this hub is described in
              // full here. Give the card the anchor id and no outbound link.
              const anchorPrefix = `${pillar.route}#`;
              const anchor = line.route.startsWith(anchorPrefix)
                ? line.route.slice(anchorPrefix.length)
                : undefined;

              return (
              <div
                key={line.route}
                id={anchor}
                className="bg-white border rounded-2xl p-8 scroll-mt-24"
              >
                <h3 className="text-xl font-semibold text-slate-900">{line.label}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{line.summary}</p>

                <ul className="mt-5 text-sm text-slate-600 space-y-2">
                  {line.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {anchor ? null : line.live ? (
                  <Link
                    href={line.route}
                    className="mt-6 inline-block text-indigo-700 font-medium hover:text-indigo-800"
                  >
                    Read more →
                  </Link>
                ) : (
                  <div className="mt-6 text-xs font-medium uppercase tracking-wide text-slate-400">
                    Page in progress
                  </div>
                )}
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SIGNALS */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">When to call us</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                {signalsIntro ??
                  "Any one of these is enough. You do not need a defined project first, and the assessment exists partly to work out whether there is one."}
              </p>
              <Link
                href={cta.href}
                className="mt-7 inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium"
              >
                {cta.label}
              </Link>
            </div>

            <ul className="space-y-4">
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
      </section>

      {/* FAQs */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold">FAQs</h2>
          <div className="mt-12 grid gap-6">
            {faqs.map((faq) => (
              <details key={faq.question} className="bg-white border rounded-2xl p-6">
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
