import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { absUrl } from "@/lib/url";
import { pageMetadata } from "@/lib/page-metadata";
import { tejas, personSchema } from "@/lib/authors";
import AiRoiTool from "./AiRoiTool";

/*
  AI ROI calculator. Brief 1, technology content plan; built as a page
  instead of a spreadsheet, decided by Tejas 30 October 2026. The companion
  article is /insights/ai-roi.

  Brief 9 (SEO project, 2 December 2026): the calculator sits straight
  under a compact hero, open with no form; the form comes after the free
  result (see AiRoiTool). The explanatory sections moved below the tool.
  Title tag and meta description deliberately unchanged.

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
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-6 md:pt-10 pb-16">
        {/* Example result: above the calculator from md up, below it on phones so the inputs come first. */}
        <div className="flex flex-col gap-10">
          <figure className="order-2 md:order-1">
            <Image
              src={EXAMPLE_IMAGE}
              alt={EXAMPLE_ALT}
              width={1200}
              height={470}
              sizes="(min-width: 896px) 848px, 100vw"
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
      </div>

      <div className="max-w-4xl mx-auto px-6 pb-16 space-y-14">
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
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(toolSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </div>
  );
}
