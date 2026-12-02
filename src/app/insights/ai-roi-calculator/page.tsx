import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { absUrl } from "@/lib/url";
import { pageMetadata } from "@/lib/page-metadata";
import { tejas, personSchema } from "@/lib/authors";
import InsightSidebar from "@/components/InsightSidebar";
import AiRoiTool from "./AiRoiTool";

/*
  AI ROI calculator. Brief 1, technology content plan; built as a page
  instead of a spreadsheet, decided by Tejas 30 October 2026. The companion
  article is /insights/ai-roi.

  Brief 9 (SEO project, 2 December 2026): the calculator sits straight
  under a compact hero, open with no form; the form comes after the free
  result (see AiRoiTool). The explanatory sections moved below the tool.
  Title tag and meta description deliberately unchanged.

  2 December 2026, Tejas: the page follows the standard insight layout, a
  main column with the shared InsightSidebar, plus an FAQ with FAQPage
  schema. The FAQ answers describe the calculator's own rules in
  src/lib/ai-roi.ts and do not repeat the three FAQs on /insights/ai-roi.

  The example result image is a real run of the quick estimate with its
  default inputs (finance team, rupees). If DEFAULT_QUICK_INPUTS or the
  calculation in src/lib/ai-roi.ts changes, regenerate it.
*/
export const metadata = pageMetadata({
  title: "AI ROI calculator: is your AI paying back?",
  description:
    "Work out whether an AI use case pays back: payback in months, three-year value and whether it is ready to scale. Results emailed to you.",
  path: "/insights/ai-roi-calculator",
  ogImage: "/og/ai-roi-calculator.webp",
  ogImageAlt: "An AI ROI calculator that tests a business case at half the planned adoption.",
});

const PATH = "/insights/ai-roi-calculator";
const linkClass = "text-indigo-700 underline underline-offset-2 hover:text-indigo-900";
const FAQS = [
  {
    q: "How does the AI ROI calculator work out payback?",
    a: "Payback is the one-off cost divided by the net value per month, which is the value the use case creates each month minus what it costs to run. The calculator shows it at the adoption you planned, at half that and at one and a half times.",
  },
  {
    q: "Why test the business case at half the planned adoption?",
    a: "Adoption is the assumption most likely to be wrong, and licences and running costs do not fall when fewer people use the tool. If the case only pays back at full adoption, it depends on people changing how they work, so that change needs a plan and a budget of its own.",
  },
  {
    q: "What costs should an AI business case include?",
    a: "One-off costs for data preparation, integration and change management, then running costs for licences, usage, reviewing the output and governance. Data preparation and review time are the two most often left out.",
  },
  {
    q: "Should I use the quick estimate or the detailed calculator?",
    a: "Use the quick estimate if you know how many people do the work, what they cost and roughly how much of their week it takes. Use the detailed calculator if a process or quality team already records task volumes, handling times and error rates.",
  },
  {
    q: "Do I need to give my email to use the calculator?",
    a: "No. The verdict and payback at planned adoption show without a form. The results at half and one and a half times adoption, the three-year net value and an emailed copy need your name, work email and company.",
  },
  {
    q: "How accurate is the result?",
    a: "It is only as good as the baseline you enter. Time freed only counts if it goes somewhere, such as hires you no longer need or work you can value, so the calculator asks where it goes rather than counting every hour as savings.",
  },
];

const EXAMPLE_IMAGE = "/insights/ai-roi-calculator-example.webp";
const EXAMPLE_ALT =
  "Example result: a finance team case pays back in 14.7 months at planned adoption, needs work first, and is shown at half, planned and one and a half times adoption.";

export default function AiRoiCalculatorPage() {
  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "AI ROI calculator",
    description:
      "Calculates payback, three-year net value and whether one AI use case is ready to scale, needs work first or is not yet worth it, at half, planned and one and a half times planned adoption.",
    url: absUrl(PATH),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: personSchema(tejas),
    publisher: { "@type": "Organization", name: site.legalName, url: site.baseUrl },
    dateCreated: "2026-10-30",
    dateModified: "2026-12-02",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absUrl("/") },
      { "@type": "ListItem", position: 2, name: "Insights", item: absUrl("/insights") },
      { "@type": "ListItem", position: 3, name: "AI ROI calculator", item: absUrl(PATH) },
    ],
  };

  return (
    <div className="bg-white">
      <div className="bg-indigo-950 text-white px-6 py-6 md:py-12">
        <div className="max-w-4xl mx-auto">
          <nav className="text-sm text-indigo-300 mb-3 md:mb-5">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/insights" className="hover:text-white">Insights</Link>
            <span className="mx-2">/</span>
            <span className="text-indigo-100">AI ROI calculator</span>
          </nav>
          <h1 className="text-2xl md:text-4xl font-bold leading-tight mb-3">
            AI ROI calculator: does your AI business case survive 50% adoption?
          </h1>
          <p className="md:text-lg max-w-2xl text-indigo-100">
            Enter one AI use case. See payback in months and whether it is ready to scale, then test
            it at half and one and a half times the adoption you planned.
          </p>
          {/* Byline from md up only, so on phones the inputs follow the intro directly (Brief 9). */}
          <div className="mt-6 hidden md:flex flex-wrap items-center gap-4 text-sm text-indigo-300">
            <Link href="/team" className="flex items-center gap-2 hover:opacity-90">
              <Image src={tejas.imageSrc} alt={tejas.name} width={32} height={32} className="rounded-full object-cover" />
              <div>
                <div className="text-white font-medium underline-offset-2 hover:underline">{tejas.name}</div>
                <div className="text-xs opacity-80">{tejas.roleShort}</div>
              </div>
            </Link>
            <span>·</span>
            <span>Updated 2 December 2026</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-6 md:pt-10 pb-20">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 min-w-0 space-y-14">
            {/* Example result: above the calculator from md up, below it on phones so the inputs come first. */}
            <div className="flex flex-col gap-10">
              <figure className="order-2 md:order-1">
                <Image
                  src={EXAMPLE_IMAGE}
                  alt={EXAMPLE_ALT}
                  width={1200}
                  height={470}
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="w-full h-auto rounded-2xl border border-slate-200"
                />
                <figcaption className="mt-2 text-sm text-slate-500">
                  Example result from the quick estimate, using the example finance team the calculator
                  opens with.
                </figcaption>
              </figure>
              <div className="order-1 md:order-2">
                <AiRoiTool />
              </div>
            </div>

            <div className="space-y-14 text-slate-600 leading-relaxed">
              <section className="space-y-4 text-slate-600 leading-relaxed">
                <h2 className="text-2xl font-bold text-slate-900">What it works out</h2>
                <p>
                  There are two ways in, depending on the numbers you have. Most companies start with the
                  quick estimate: how many people do the work, what they cost, roughly how much of their
                  week it takes, whether you plan to hire and what you spend outside the team. Nobody needs
                  to time a task.
                </p>
                <p>
                  If a process or quality team already measures the work, the detailed calculator uses
                  task volumes, handling times and error rates instead. Both add the one-off and running
                  costs. Amounts can be in rupees, dollars, pounds or euros.
                </p>
                <p>
                  It returns the value per month, the running cost, payback in months and net value over
                  three years. It shows each at half the adoption you planned and at one and a half times,
                  because most AI cases live or die on whether people actually use it.
                </p>
              </section>

              <section className="space-y-4 text-slate-600 leading-relaxed">
                <h2 className="text-2xl font-bold text-slate-900">Ready to scale, needs work first or not yet</h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong className="text-slate-900">Ready to scale</strong> when it pays back within 12 months at
                    the adoption you planned, and still comes out ahead over three years at half that adoption.
                  </li>
                  <li>
                    <strong className="text-slate-900">Needs work first</strong> when it pays back within 36 months at
                    planned adoption but fails the scale test: slower than 12 months, or behind over three
                    years at half adoption. Fix adoption, data, ownership or cost before spending more.
                  </li>
                  <li>
                    <strong className="text-slate-900">Not yet</strong> when it does not pay back within 36
                    months even at planned adoption.
                  </li>
                </ul>
                <p>
                  Why the rules are this strict, and the costs most pilots leave out, are in{" "}
                  <Link href="/insights/ai-roi" className={linkClass}>
                    why your AI pilot is not paying back
                  </Link>
                  .
                </p>
              </section>

              <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-600 leading-relaxed">
                <h2 className="text-lg font-semibold text-slate-900">Before and after the calculation</h2>
                <p className="mt-2">
                  Keep each use case in the{" "}
                  <Link href="/insights/ai-use-case-register" className={linkClass}>AI use case register</Link>
                  , so you know what you run before you ask whether it pays. If the case depends on data
                  spread across systems that do not talk, start with{" "}
                  <Link href="/migrations/ai-ready-data" className={linkClass}>getting the data ready</Link>.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-block bg-indigo-700 text-white text-sm font-semibold px-5 py-3 rounded-lg hover:bg-indigo-800"
                >
                  {site.movePlan.label}
                </Link>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Frequently asked questions</h2>
                <div className="space-y-6">
                  {FAQS.map((faq) => (
                    <div key={faq.q}>
                      <h3 className="font-semibold text-slate-900 mb-2">{faq.q}</h3>
                      <p>{faq.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <InsightSidebar
            cta={{
              title: "Test the business case with us",
              body: "Bring one AI use case to a free 45-minute working session. We check the baseline, the adoption plan and the costs most pilots leave out.",
              href: site.headerCta.href,
              label: site.headerCta.label,
            }}
            author={tejas}
            relatedServices={[
              { label: "AI governance and adoption", href: "/services/ai-governance-and-adoption" },
              { label: "Forward deployed engineer", href: "/services/forward-deployed-engineer" },
              { label: "Integration", href: "/services/integration" },
            ]}
            relatedHeading="Related reading"
            related={[
              { label: "Why your AI pilot is not paying back", href: "/insights/ai-roi", description: "The framework behind this calculator" },
              { label: "AI use case register", href: "/insights/ai-use-case-register", description: "Know what you run before you ask whether it pays" },
              { label: "Getting your data AI-ready", href: "/migrations/ai-ready-data", description: "When the case depends on data spread across systems" },
              { label: "FDE or implementation consultant", href: "/insights/forward-deployed-engineer-vs-implementation-consultant", description: "Who makes the AI plan land in your teams" },
            ]}
          />
        </div>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </div>
  );
}
