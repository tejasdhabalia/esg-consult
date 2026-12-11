import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContentWithSidebar from "@/components/ContentWithSidebar";
import { site } from "@/lib/site";
import { absUrl } from "@/lib/url";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "UK SECR and SRS metrics and targets",
  description:
    "Practical decisions for SECR and SRS metrics, targets, emissions data governance, controls and evidence trails that reduce late-cycle rework.",
  path: "/regulatory-hub/uk-secr-srs-metrics-targets-and-evidence",
});

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Metrics and targets: emissions, targets and evidence trails",
    dateModified: "2026-02-26",
    author: { "@type": "Organization", name: site.legalName },
    publisher: { "@type": "Organization", name: site.legalName, url: site.baseUrl },
    mainEntityOfPage: absUrl("/regulatory-hub/uk-secr-srs-metrics-targets-and-evidence"),
  };

  return (
    <div>
      <PageHero
        title="Metrics, targets and evidence trails"
        subtitle="Metrics become credible when leaders agree on definitions, data ownership, controls, approvals and evidence storage. This guide outlines practical decisions that prevent late-cycle rework."
        primaryAction={{ label: "UK SECR and SRS reporting services", href: "/services/esg-advisory/uk-secr-srs-reporting" }}
        secondaryAction={{ label: "Back to Regulatory hub", href: "/regulatory-hub" }}
        imageSrc="/hero/uk-climate.jpg"
        imageAlt="SECR and SRS metrics targets evidence trails"
      />

      {/* Two-thirds column with the standard sidebar, 11 December 2026. */}
      <ContentWithSidebar route="/regulatory-hub/uk-secr-srs-metrics-targets-and-evidence">

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-semibold">Decisions that prevent chaos</h2>
          <ul className="mt-6 list-disc list-inside text-slate-700 space-y-2">
            <li>Which metrics leadership will review quarterly and why</li>
            <li>Definitions and boundaries for emissions and operational metrics</li>
            <li>Ownership per metric, plus validations and approvals</li>
            <li>Targets and time horizons, including interim checkpoints</li>
            <li>Evidence storage and change control for methodologies</li>
          </ul>

          <p className="mt-8 text-slate-600 leading-relaxed max-w-3xl">
            Most of the rework in a reporting cycle traces back to one of these five decisions being left open
            until the numbers are already being assembled. Settling them early, and holding the evidence trail
            that supports them, is what{" "}
            <Link
              href="/services/esg-advisory/uk-secr-srs-reporting"
              className="text-indigo-700 hover:text-indigo-800 underline underline-offset-4"
            >
              UK SECR and SRS reporting
            </Link>{" "}
            work is for.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium text-center">
              Discuss metrics and targets
            </Link>
            <Link href="/services/esg-advisory" className="border px-6 py-3 rounded-lg font-medium text-center">
              ESG advisory hub
            </Link>
          </div>
        </div>
      </section>
      </ContentWithSidebar>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    </div>
  );
}