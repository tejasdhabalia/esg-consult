import { site } from "@/lib/site";

/**
 * The standard right-hand sidebar for every content page that is not an
 * insight article: move pages, service pages, area hubs and regulatory hub
 * pages. Agreed with Tejas 11 December 2026.
 *
 * Insight articles pass their sidebar props inline. Everything else reads
 * them from here, by route, so links are edited in one place.
 *
 * Rules:
 * - Service pages (/services/...) show no author card. Move pages and
 *   regulatory hub pages show it, as insight articles do.
 * - Two to four links per list. Every href must resolve directly, never
 *   through a redirect (scripts/audit-links.py checks this).
 * - A page never lists itself; PageSidebar filters it out.
 */

export type SidebarLinkRef = { label: string; href: string; description?: string };

export type SidebarCta = {
  title: string;
  body: string;
  href: string;
  label: string;
};

export type PageSidebarEntry = {
  cta: SidebarCta;
  relatedServices: SidebarLinkRef[];
  related: SidebarLinkRef[];
  relatedHeading?: string;
};

/* Calls to action ------------------------------------------------------ */

const MOVE_CTA: SidebarCta = {
  title: "Get your move plan",
  body: `${site.movePlan.session}, and you leave with a one-page plan of the move, whoever runs it.`,
  href: "/contact",
  label: site.movePlan.label,
};

const TECH_CTA: SidebarCta = {
  title: "A free working session",
  body: `${site.movePlan.session} on your systems and the decision in front of you. You leave with a one-page plan you can act on.`,
  href: "/contact",
  label: site.headerCta.label,
};

const ESG_CTA: SidebarCta = {
  title: "Talk through your reporting",
  body: `${site.movePlan.session} on your reporting scope, data owners and evidence. You leave knowing what to fix first.`,
  href: "/contact",
  label: site.headerCta.label,
};

const CRM_CTA: SidebarCta = {
  title: "A free working session",
  body: `${site.movePlan.session} on your CRM, pipeline reporting and the handoffs between teams. You leave with a one-page plan.`,
  href: "/contact",
  label: site.headerCta.label,
};

const FINANCE_CTA: SidebarCta = {
  title: "Talk through your finance operations",
  body: `${site.movePlan.session} on what your finance team spends its month on and what could move offshore.`,
  href: "/contact",
  label: site.headerCta.label,
};

const SOURCING_CTA: SidebarCta = {
  title: "Talk through your market entry",
  body: `${site.movePlan.session} on the market, the products and the partners you are weighing.`,
  href: "/contact",
  label: site.headerCta.label,
};

/* Link library: one label per route ------------------------------------ */

const L = {
  // Services
  technology: { label: "Technology", href: "/services/technology" },
  erp: { label: "ERP systems", href: "/services/erp-systems" },
  crm: { label: "CRM and revenue operations", href: "/services/crm-and-revenue-operations" },
  commerce: { label: "Commerce and digital platforms", href: "/services/commerce-and-digital-platforms" },
  integration: { label: "Integration", href: "/services/integration" },
  aiGov: { label: "AI governance and adoption", href: "/services/ai-governance-and-adoption" },
  fde: { label: "Forward deployed engineer", href: "/services/forward-deployed-engineer" },
  selection: { label: "Systems selection", href: "/services/systems-selection" },
  oversight: { label: "Implementation and delivery oversight", href: "/services/implementation-oversight" },
  crmArch: { label: "CRM architecture and governance", href: "/services/crm-and-revenue-operations/crm-architecture-governance" },
  crmLife: { label: "Lifecycle and lead management", href: "/services/crm-and-revenue-operations/lifecycle-lead-management" },
  crmRev: { label: "Revenue analytics", href: "/services/crm-and-revenue-operations/revenue-analytics" },
  sustainability: { label: "Sustainability", href: "/services/sustainability" },
  esg: { label: "ESG and CSRD reporting systems", href: "/services/esg-advisory" },
  csrdAdv: { label: "CSRD advisory", href: "/services/esg-advisory/csrd-advisory" },
  brsrAdv: { label: "BRSR advisory", href: "/services/esg-advisory/brsr-advisory" },
  ukAdv: { label: "UK SECR and SRS reporting", href: "/services/esg-advisory/uk-secr-srs-reporting" },
  carbon: { label: "Carbon accounting", href: "/services/esg-advisory/carbon-accounting" },
  netZero: { label: "Net zero and decarbonisation", href: "/services/esg-advisory/net-zero-and-decarbonisation" },
  cdp: { label: "CDP reporting", href: "/services/esg-advisory/cdp-reporting" },
  climate: { label: "Climate risk", href: "/services/esg-advisory/climate-risk" },
  ecovadis: { label: "EcoVadis readiness", href: "/services/esg-advisory/ecovadis-readiness" },
  bcorp: { label: "B Corp certification", href: "/services/esg-advisory/b-corp-certification" },
  outsourcedSus: { label: "Outsourced sustainability management", href: "/services/esg-advisory/outsourced-sustainability-management" },
  product: { label: "Product sustainability", href: "/services/esg-advisory/product-sustainability" },
  rfp: { label: "RFP and tender support", href: "/services/esg-advisory/rfp-tender-support" },
  supplier: { label: "Supplier engagement", href: "/services/esg-advisory/supplier-engagement" },
  strategy: { label: "Sustainability strategy", href: "/services/esg-advisory/sustainability-strategy" },
  training: { label: "Sustainability training", href: "/services/esg-advisory/sustainability-training" },
  finance: { label: "Finance and accounting", href: "/services/finance-and-accounting" },
  sourcing: { label: "Sourcing and market entry", href: "/services/sourcing-and-market-entry" },

  // Moves
  mvTally: { label: "Moving off Tally", href: "/migrations/tally-to-erp", description: "When to move to an ERP" },
  mvCrm: { label: "Changing CRM", href: "/migrations/crm", description: "Switch without losing the pipeline" },
  mvRecovery: { label: "When an implementation stalls", href: "/migrations/implementation-recovery", description: "Finish the move you started" },
  mvData: { label: "Getting your data AI-ready", href: "/migrations/ai-ready-data", description: "When the AI case depends on scattered data" },
  mvCommerce: { label: "Replatforming your store", href: "/migrations/ecommerce-migration", description: "Move the store without losing orders" },

  // Insights
  aiRoi: { label: "Why your AI pilot is not paying back", href: "/insights/ai-roi", description: "Measure AI ROI before you scale" },
  aiCalc: { label: "AI ROI calculator", href: "/insights/ai-roi-calculator", description: "Payback and a verdict for one use case" },
  register: { label: "AI use case register", href: "/insights/ai-use-case-register", description: "Know where AI is used and who owns it" },
  nist: { label: "NIST AI RMF starter profile", href: "/insights/nist-ai-rmf-starter-profile", description: "A governance model for AI use" },
  fdeVs: { label: "FDE or implementation consultant", href: "/insights/forward-deployed-engineer-vs-implementation-consultant", description: "Who makes the AI plan land" },
  aiMkt: { label: "AI marketing readiness", href: "/insights/ai-marketing-readiness", description: "Is your marketing data ready for AI?" },
  erpDemo: { label: "ERP demo script and scorecard", href: "/insights/erp-demo-script-and-scorecard", description: "Make vendors show your hardest days" },
  access: { label: "Access and vendor risk checklist", href: "/insights/access-and-vendor-risk-checklist", description: "20 questions on access and vendor risk" },
  crmSop: { label: "CRM governance SOP template", href: "/insights/crm-governance-checklist", description: "Who owns which field and why" },
  funnel: { label: "Leaky funnel audit", href: "/insights/leaky-funnel-audit", description: "Find where leads drop out" },
  automation: { label: "Marketing automation maturity", href: "/insights/marketing-automation-maturity", description: "Score your automation set-up" },
  attribution: { label: "Revenue attribution readiness", href: "/insights/revenue-attribution-readiness", description: "Can you trust your attribution?" },
  dpdpAssess: { label: "DPDP exposure assessment", href: "/insights/dpdp-exposure-assessment", description: "Eighteen questions, gaps named" },
  csrd90: { label: "CSRD readiness: the first 90 days", href: "/insights/csrd-readiness-first-90-days", description: "The readiness checklist" },
  cdpPack: { label: "CDP response planning pack", href: "/insights/cdp-response-planning-pack", description: "Plan the response cycle" },
  climateReg: { label: "Climate risk register template", href: "/insights/climate-risk-register-template", description: "Risks, owners and controls" },
  ecovadisMatrix: { label: "EcoVadis evidence matrix", href: "/insights/ecovadis-evidence-matrix", description: "Evidence for each theme" },
  tenderBank: { label: "ESG tender response question bank", href: "/insights/esg-tender-response-question-bank", description: "Answers buyers ask for" },
  netZeroStarter: { label: "Net zero roadmap starter", href: "/insights/net-zero-roadmap-starter", description: "Baseline, targets and levers" },
  scope3Pack: { label: "Scope 3 supplier data request pack", href: "/insights/scope-3-supplier-data-request-pack", description: "What to ask suppliers for" },
  charter: { label: "Sustainability steering committee charter", href: "/insights/sustainability-steering-committee-charter", description: "Who decides what, and when" },

  // Regulatory hub
  whatCsrd: { label: "What is CSRD?", href: "/regulatory-hub/what-is-csrd", description: "A practical explainer" },
  whatEsrs: { label: "What is ESRS?", href: "/regulatory-hub/what-is-esrs", description: "The CSRD reporting standards" },
  whatDm: { label: "What is double materiality?", href: "/regulatory-hub/what-is-double-materiality", description: "Impact and financial materiality" },
  whatBrsr: { label: "What is SEBI BRSR?", href: "/regulatory-hub/what-is-sebi-brsr", description: "India's listed company reporting" },
  csrdScope: { label: "CSRD scoping and timeline", href: "/regulatory-hub/csrd-in-scope-and-timeline", description: "What to confirm first" },
  dmMapping: { label: "Double materiality and ESRS mapping", href: "/regulatory-hub/csrd-double-materiality-and-esrs-mapping", description: "From topics to disclosures" },
  brsrCore: { label: "BRSR Core KPI mapping and controls", href: "/regulatory-hub/brsr-core-readiness-kpis-controls", description: "KPIs, owners and controls" },
  brsrChain: { label: "BRSR value chain data collection", href: "/regulatory-hub/brsr-value-chain-data-collection", description: "Collecting supplier data" },
  ukGov: { label: "UK SECR and SRS governance", href: "/regulatory-hub/uk-secr-srs-governance-and-risk-management", description: "Governance and risk management" },
  ukMetrics: { label: "UK SECR and SRS metrics and targets", href: "/regulatory-hub/uk-secr-srs-metrics-targets-and-evidence", description: "Metrics, targets and evidence" },
  aiAct: { label: "EU AI Act timeline", href: "/regulatory-hub/eu-ai-act-in-scope-and-timeline", description: "What applies and when" },
  dpdp: { label: "India's DPDP Act timeline", href: "/regulatory-hub/dpdp-in-scope-and-timeline", description: "What commences when" },
} satisfies Record<string, SidebarLinkRef>;

const RELATED_READING = "Related reading";

/* Entries by route ------------------------------------------------------ */

const esg = (relatedServices: SidebarLinkRef[], related: SidebarLinkRef[]): PageSidebarEntry => ({
  cta: ESG_CTA,
  relatedServices,
  related,
  relatedHeading: RELATED_READING,
});

export const PAGE_SIDEBARS: Record<string, PageSidebarEntry> = {
  /* Moves */
  "/migrations/tally-to-erp": {
    cta: MOVE_CTA,
    relatedServices: [L.erp, L.selection, L.oversight],
    related: [L.erpDemo, L.mvRecovery, L.access],
    relatedHeading: RELATED_READING,
  },
  "/migrations/crm": {
    cta: MOVE_CTA,
    relatedServices: [L.crm, L.crmArch, L.selection],
    related: [L.crmSop, L.funnel, L.mvRecovery],
    relatedHeading: RELATED_READING,
  },
  "/migrations/implementation-recovery": {
    cta: MOVE_CTA,
    relatedServices: [L.oversight, L.erp, L.integration],
    related: [L.erpDemo, L.mvTally, L.access],
    relatedHeading: RELATED_READING,
  },
  "/migrations/ai-ready-data": {
    cta: MOVE_CTA,
    relatedServices: [L.aiGov, L.integration, L.fde],
    related: [L.aiRoi, L.aiCalc, L.register],
    relatedHeading: RELATED_READING,
  },
  "/migrations/ecommerce-migration": {
    cta: MOVE_CTA,
    relatedServices: [L.commerce, L.integration, L.selection],
    related: [L.mvRecovery, L.access, L.attribution],
    relatedHeading: RELATED_READING,
  },

  /* Technology */
  "/services/technology": {
    cta: TECH_CTA,
    relatedServices: [L.selection, L.oversight, L.fde],
    related: [L.erpDemo, L.aiRoi, L.mvTally, L.mvRecovery],
    relatedHeading: RELATED_READING,
  },
  "/services/erp-systems": {
    cta: TECH_CTA,
    relatedServices: [L.selection, L.oversight, L.integration],
    related: [L.erpDemo, L.mvTally, L.mvRecovery],
    relatedHeading: RELATED_READING,
  },
  "/services/systems-selection": {
    cta: TECH_CTA,
    relatedServices: [L.erp, L.crm, L.commerce],
    related: [L.erpDemo, L.access, L.mvTally],
    relatedHeading: RELATED_READING,
  },
  "/services/implementation-oversight": {
    cta: TECH_CTA,
    relatedServices: [L.erp, L.selection, L.integration],
    related: [L.mvRecovery, L.erpDemo, L.access],
    relatedHeading: RELATED_READING,
  },
  "/services/commerce-and-digital-platforms": {
    cta: TECH_CTA,
    relatedServices: [L.integration, L.selection, L.crm],
    related: [L.mvCommerce, L.attribution, L.access],
    relatedHeading: RELATED_READING,
  },
  "/services/integration": {
    cta: TECH_CTA,
    relatedServices: [L.erp, L.crm, L.commerce],
    related: [L.mvData, L.mvRecovery, L.access],
    relatedHeading: RELATED_READING,
  },
  "/services/ai-governance-and-adoption": {
    cta: TECH_CTA,
    relatedServices: [L.fde, L.integration],
    related: [L.aiCalc, L.register, L.aiAct, L.nist],
    relatedHeading: RELATED_READING,
  },
  "/services/forward-deployed-engineer": {
    cta: TECH_CTA,
    relatedServices: [L.aiGov, L.integration],
    related: [L.fdeVs, L.aiRoi, L.aiCalc, L.mvData],
    relatedHeading: RELATED_READING,
  },

  /* CRM */
  "/services/crm-and-revenue-operations": {
    cta: CRM_CTA,
    relatedServices: [L.crmArch, L.crmLife, L.crmRev],
    related: [L.crmSop, L.mvCrm, L.funnel, L.attribution],
    relatedHeading: RELATED_READING,
  },
  "/services/crm-and-revenue-operations/crm-architecture-governance": {
    cta: CRM_CTA,
    relatedServices: [L.crm, L.crmLife, L.crmRev],
    related: [L.crmSop, L.mvCrm, L.dpdpAssess],
    relatedHeading: RELATED_READING,
  },
  "/services/crm-and-revenue-operations/lifecycle-lead-management": {
    cta: CRM_CTA,
    relatedServices: [L.crm, L.crmArch, L.crmRev],
    related: [L.funnel, L.automation, L.aiMkt],
    relatedHeading: RELATED_READING,
  },
  "/services/crm-and-revenue-operations/revenue-analytics": {
    cta: CRM_CTA,
    relatedServices: [L.crm, L.crmArch, L.crmLife],
    related: [L.attribution, L.funnel, L.crmSop],
    relatedHeading: RELATED_READING,
  },

  /* Sustainability */
  "/services/sustainability": esg([L.esg, L.csrdAdv, L.brsrAdv], [L.whatCsrd, L.whatBrsr, L.csrd90]),
  "/services/esg-advisory": esg([L.csrdAdv, L.brsrAdv, L.carbon], [L.whatCsrd, L.whatBrsr, L.csrd90, L.ukGov]),
  "/services/esg-advisory/csrd-advisory": esg([L.carbon, L.brsrAdv, L.ukAdv], [L.whatCsrd, L.csrdScope, L.dmMapping, L.csrd90]),
  "/services/esg-advisory/brsr-advisory": esg([L.csrdAdv, L.carbon, L.supplier], [L.whatBrsr, L.brsrCore, L.brsrChain]),
  "/services/esg-advisory/uk-secr-srs-reporting": esg([L.carbon, L.climate, L.csrdAdv], [L.ukGov, L.ukMetrics, L.climateReg]),
  "/services/esg-advisory/carbon-accounting": esg([L.netZero, L.supplier, L.cdp], [L.scope3Pack, L.netZeroStarter, L.ukMetrics]),
  "/services/esg-advisory/net-zero-and-decarbonisation": esg([L.carbon, L.supplier, L.strategy], [L.netZeroStarter, L.scope3Pack, L.cdpPack]),
  "/services/esg-advisory/cdp-reporting": esg([L.carbon, L.climate, L.netZero], [L.cdpPack, L.climateReg, L.scope3Pack]),
  "/services/esg-advisory/climate-risk": esg([L.cdp, L.ukAdv, L.csrdAdv], [L.climateReg, L.ukGov, L.cdpPack]),
  "/services/esg-advisory/ecovadis-readiness": esg([L.rfp, L.supplier, L.bcorp], [L.ecovadisMatrix, L.tenderBank, L.charter]),
  "/services/esg-advisory/b-corp-certification": esg([L.ecovadis, L.strategy, L.outsourcedSus], [L.charter, L.ecovadisMatrix, L.tenderBank]),
  "/services/esg-advisory/outsourced-sustainability-management": esg([L.strategy, L.carbon, L.csrdAdv], [L.charter, L.csrd90, L.netZeroStarter]),
  "/services/esg-advisory/product-sustainability": esg([L.carbon, L.supplier, L.ecovadis], [L.scope3Pack, L.tenderBank, L.netZeroStarter]),
  "/services/esg-advisory/rfp-tender-support": esg([L.ecovadis, L.bcorp, L.supplier], [L.tenderBank, L.ecovadisMatrix, L.cdpPack]),
  "/services/esg-advisory/supplier-engagement": esg([L.carbon, L.brsrAdv, L.ecovadis], [L.scope3Pack, L.brsrChain, L.netZeroStarter]),
  "/services/esg-advisory/sustainability-strategy": esg([L.netZero, L.outsourcedSus, L.csrdAdv], [L.charter, L.whatDm, L.netZeroStarter]),
  "/services/esg-advisory/sustainability-training": esg([L.strategy, L.outsourcedSus, L.csrdAdv], [L.charter, L.whatCsrd, L.whatBrsr]),

  /* Finance, sourcing */
  "/services/finance-and-accounting": {
    cta: FINANCE_CTA,
    relatedServices: [L.erp, L.technology],
    related: [L.mvTally, L.erpDemo],
    relatedHeading: RELATED_READING,
  },
  "/services/sourcing-and-market-entry": {
    cta: SOURCING_CTA,
    relatedServices: [L.commerce, L.finance],
    related: [L.mvCommerce, L.tenderBank],
    relatedHeading: RELATED_READING,
  },

  /* Regulatory hub: calls to action keep each page's existing lead magnet. */
  "/regulatory-hub/what-is-csrd": {
    cta: {
      title: "CSRD readiness checklist",
      body: "A five-section readiness checklist covering scoping, double materiality, data governance, governance structure and assurance readiness.",
      href: "/insights/csrd-readiness-first-90-days",
      label: "Get the checklist",
    },
    relatedServices: [L.csrdAdv, L.esg],
    related: [L.whatEsrs, L.whatDm, L.whatBrsr, L.csrdScope],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/what-is-double-materiality": {
    cta: {
      title: "CSRD readiness checklist",
      body: "Double materiality is one of five sections in the readiness checklist, alongside scoping, data governance, governance structure and assurance.",
      href: "/insights/csrd-readiness-first-90-days",
      label: "Get the checklist",
    },
    relatedServices: [L.csrdAdv, L.strategy],
    related: [L.dmMapping, L.whatCsrd, L.whatEsrs, L.whatBrsr],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/what-is-esrs": {
    cta: {
      title: "CSRD readiness checklist",
      body: "A five-section readiness checklist covering scoping, double materiality, data governance, governance structure and assurance readiness.",
      href: "/insights/csrd-readiness-first-90-days",
      label: "Get the checklist",
    },
    relatedServices: [L.csrdAdv, L.carbon],
    related: [L.whatCsrd, L.whatDm, L.dmMapping, L.whatBrsr],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/what-is-sebi-brsr": {
    cta: {
      title: "BRSR advisory",
      body: "We help India-listed companies build the KPI governance, evidence trails and assurance readiness BRSR Core asks for.",
      href: "/services/esg-advisory/brsr-advisory",
      label: "View BRSR advisory",
    },
    relatedServices: [L.brsrAdv, L.supplier],
    related: [L.brsrCore, L.brsrChain, L.whatCsrd, L.whatDm],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/csrd-in-scope-and-timeline": {
    cta: {
      title: "CSRD readiness checklist",
      body: "Once scope and timing are settled, the checklist covers what comes next: double materiality, data governance and assurance readiness.",
      href: "/insights/csrd-readiness-first-90-days",
      label: "Get the checklist",
    },
    relatedServices: [L.csrdAdv, L.esg],
    related: [L.whatCsrd, L.dmMapping, L.whatEsrs],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/csrd-double-materiality-and-esrs-mapping": {
    cta: {
      title: "CSRD readiness checklist",
      body: "A five-section readiness checklist covering scoping, double materiality, data governance, governance structure and assurance readiness.",
      href: "/insights/csrd-readiness-first-90-days",
      label: "Get the checklist",
    },
    relatedServices: [L.csrdAdv, L.strategy],
    related: [L.whatDm, L.whatEsrs, L.csrdScope],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/brsr-core-readiness-kpis-controls": {
    cta: {
      title: "BRSR advisory",
      body: "We help India-listed companies build the KPI governance, evidence trails and assurance readiness BRSR Core asks for.",
      href: "/services/esg-advisory/brsr-advisory",
      label: "View BRSR advisory",
    },
    relatedServices: [L.brsrAdv, L.carbon],
    related: [L.whatBrsr, L.brsrChain, L.charter],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/brsr-value-chain-data-collection": {
    cta: {
      title: "Scope 3 supplier data request pack",
      body: "What to ask suppliers for, in what format and by when, so value chain data arrives in a form you can use.",
      href: "/insights/scope-3-supplier-data-request-pack",
      label: "Get the pack",
    },
    relatedServices: [L.brsrAdv, L.supplier],
    related: [L.whatBrsr, L.brsrCore, L.scope3Pack],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/uk-secr-srs-governance-and-risk-management": {
    cta: {
      title: "Climate risk register template",
      body: "Record climate risks with owners, controls and review dates, the evidence a governance disclosure rests on.",
      href: "/insights/climate-risk-register-template",
      label: "Get the template",
    },
    relatedServices: [L.ukAdv, L.climate],
    related: [L.ukMetrics, L.climateReg, L.charter],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/uk-secr-srs-metrics-targets-and-evidence": {
    cta: {
      title: "Net zero roadmap starter",
      body: "Baseline, targets and reduction levers in one place, so the metrics you report connect to a plan.",
      href: "/insights/net-zero-roadmap-starter",
      label: "Get the starter",
    },
    relatedServices: [L.ukAdv, L.carbon],
    related: [L.ukGov, L.netZeroStarter, L.scope3Pack],
    relatedHeading: "Related terms and guides",
  },
  "/regulatory-hub/eu-ai-act-in-scope-and-timeline": {
    cta: {
      title: "AI use case register template",
      body: "A register that records where AI is used across the business, who owns each use, which obligations attach and what evidence exists. The work every AI Act question depends on.",
      href: "/insights/ai-use-case-register",
      label: "Get the template",
    },
    relatedServices: [L.aiGov, L.fde],
    related: [L.register, L.nist, L.aiMkt, L.dpdp],
    relatedHeading: RELATED_READING,
  },
  "/regulatory-hub/dpdp-in-scope-and-timeline": {
    cta: {
      title: "DPDP exposure assessment",
      body: "Eighteen questions across notice and consent, rights, breach readiness, retention, children's data and vendors. Scored, with the specific gaps named rather than a single number.",
      href: "/insights/dpdp-exposure-assessment",
      label: "Take the assessment",
    },
    relatedServices: [L.crm, L.integration],
    related: [L.dpdpAssess, L.aiAct, L.nist],
    relatedHeading: RELATED_READING,
  },
};
