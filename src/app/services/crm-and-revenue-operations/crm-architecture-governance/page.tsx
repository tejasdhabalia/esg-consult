import Link from "next/link";
import PageHero from "@/components/PageHero";
import ContentWithSidebar from "@/components/ContentWithSidebar";
import { site } from "@/lib/site";
import { absUrl } from "@/lib/url";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata({
  title: "CRM architecture and governance",
  description:
    "CRM architecture and governance. Data model discipline, single source of truth, integrations with finance and service, controls and reporting definitions.",
  path: "/services/crm-and-revenue-operations/crm-architecture-governance",
});

export default function CRMGovernancePage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
      { "@type": "ListItem", position: 2, name: "Services", item: absUrl("/services") },
      { "@type": "ListItem", position: 3, name: "Marketing Automation and RevOps", item: absUrl("/services/crm-and-revenue-operations") },
      { "@type": "ListItem", position: 4, name: "CRM Architecture and Governance", item: absUrl("/services/crm-and-revenue-operations/crm-architecture-governance") },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "CRM Architecture and Governance",
    description:
      "Advisory and delivery leadership for CRM architecture and governance including data model discipline, integrations across finance and service, controls, evidence trails, and reporting definitions leaders can trust.",
    provider: { "@type": "Organization", name: site.legalName, url: site.baseUrl },
    areaServed: ["EU", "United Kingdom", "India"],
    serviceType: [
      "CRM governance and operating model",
      "Data model and taxonomy design",
      "Identity and source of truth alignment",
      "Integrations across finance, service and contact centre signals",
      "Data quality controls and evidence trails",
      "Reporting definitions and dashboard governance",
    ],
    url: absUrl("/services/crm-and-revenue-operations/crm-architecture-governance"),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What does CRM governance consulting involve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "CRM governance consulting defines and puts in place the data model, taxonomy, change control process, and reporting standards that keep your CRM accurate and trustworthy over time. We fix the root causes of dirty data and unreliable dashboards.",
        },
      },
      {
        "@type": "Question",
        name: "Which CRM platforms do you work with?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We are platform-agnostic. We design the governance framework and data model, then put it in place within your existing CRM including Salesforce, HubSpot, Microsoft Dynamics, and others.",
        },
      },
      {
        "@type": "Question",
        name: "How long does a CRM governance engagement take?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most engagements begin with a diagnostic to assess current data quality, definition gaps, and integration issues. A phased rollout typically runs over 8 to 16 weeks depending on complexity and the number of integrated systems.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between CRM architecture and CRM governance?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Architecture covers the structural design: objects, fields, relationships and integrations. Governance covers the operational controls: who owns what, change approval, data quality rules, and how the system evolves. Both are required for lasting CRM reliability.",
        },
      },
    ],
  };

  return (
    <div>
      <PageHero
        title="CRM architecture and governance"
        subtitle="Build a CRM foundation leaders can trust. Data model discipline, source of truth, integrations across finance and service, controls and reporting governance that keeps dashboards stable over time."
        primaryAction={{ label: "Book a consultation", href: "/contact" }}
        secondaryAction={{ label: "Back to Marketing Automation", href: "/services/crm-and-revenue-operations" }}
        imageSrc="/hero/crm.jpg"
        imageAlt="CRM governance and data architecture theme"
      />

      {/* Two-thirds column with the standard sidebar, 11 December 2026. */}
      <ContentWithSidebar route="/services/crm-and-revenue-operations/crm-architecture-governance">

      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-semibold">When CRM becomes chaotic, execution breaks</h2>
          <p className="mt-6 text-slate-600">
            CRM governance fixes drifting definitions, duplicate records, unreliable dashboards, and disconnected workflows.
            Once the foundation is stable, automation and AI can deliver value without compounding chaos.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link className="underline text-slate-700" href="/services/crm-and-revenue-operations/lifecycle-lead-management">
              Lifecycle and lead management
            </Link>
            <Link className="underline text-slate-700" href="/services/crm-and-revenue-operations/revenue-analytics">
              Revenue analytics and measurement
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold">What we deliver</h2>
          <div className="grid md:grid-cols-2 gap-8 mt-14">
            {[
              ["Target data model and taxonomy", "Objects, fields, naming conventions, required fields, and ownership standards."],
              ["Source of truth and identity discipline", "Customer and account identifiers, dedupe logic, and reconciliation across tools."],
              ["Permissions and change control", "Role-based access, workflow standards, and change governance to prevent sprawl."],
              ["Integrations across finance and service", "Align billing, tickets, call outcomes and customer status signals to the operating model."],
              ["Data quality controls and evidence trails", "Validation rules, exception handling, monitoring and auditability."],
              ["Reporting definitions governance", "Stable metric definitions and lifecycle taxonomy so dashboards match reality."],
            ].map(([t, d]) => (
              <div key={t} className="bg-white border rounded-2xl p-8 shadow-sm">
                <div className="font-semibold text-slate-900">{t}</div>
                <div className="mt-3 text-sm text-slate-600">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      </ContentWithSidebar>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}