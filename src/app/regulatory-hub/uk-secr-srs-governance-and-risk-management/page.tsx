import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContentWithSidebar from "@/components/ContentWithSidebar";
import { site } from "@/lib/site";
import { absUrl } from "@/lib/url";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "UK SECR and SRS governance",
  description:
    "Structure SECR and SRS oversight, decision rights, risk linkage and evidence so climate disclosures remain defensible and repeatable each cycle.",
  path: "/regulatory-hub/uk-secr-srs-governance-and-risk-management",
});

export default function Page() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "UK SECR and SRS disclosures: governance and risk management essentials",
    dateModified: "2026-02-26",
    author: { "@type": "Organization", name: site.legalName },
    publisher: { "@type": "Organization", name: site.legalName, url: site.baseUrl },
    mainEntityOfPage: absUrl("/regulatory-hub/uk-secr-srs-governance-and-risk-management"),
  };

  return (
    <div>
      <PageHero
        title="UK SECR and SRS governance and risk management"
        subtitle="SECR and SRS reporting remains defensible when governance and risk processes are explicit: ownership, decision rights, cadence, escalation and evidence trails."
        primaryAction={{ label: "UK SECR and SRS reporting services", href: "/services/esg-advisory/uk-secr-srs-reporting" }}
        secondaryAction={{ label: "Back to Regulatory hub", href: "/regulatory-hub" }}
        imageSrc="/hero/uk-climate.jpg"
        imageAlt="UK SECR and SRS governance and risk management"
      />

      {/* Two-thirds column with the standard sidebar, 11 December 2026. */}
      <ContentWithSidebar route="/regulatory-hub/uk-secr-srs-governance-and-risk-management">

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-semibold">What leaders should put in place</h2>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {[
              ["Ownership and oversight", "Named owner, committee oversight, and defined decision rights for key disclosures."],
              ["Risk linkage", "SECR and SRS risks mapped into ERM with owners, monitoring cadence, and escalation paths."],
              ["Evidence trail", "Evidence standards for risk processes, assumptions and decisions."],
              ["Change control", "A mechanism to track changes in assumptions and methodologies across cycles."],
            ].map(([t, d]) => (
              <div key={t} className="bg-slate-50 border rounded-2xl p-6">
                <div className="font-semibold text-slate-900">{t}</div>
                <div className="mt-2 text-sm text-slate-600">{d}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium text-center">
              Discuss governance setup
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