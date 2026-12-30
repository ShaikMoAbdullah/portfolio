export const profile = {
  name: "Shaik Mohammad Abdullah",
  role: "Senior Product Engineer · Full stack",
  email: "shaikmoabdullah@gmail.com",
  phoneDisplay: "+91 87480 57505",
  whatsapp: "https://wa.me/918748057505",
  linkedin: "https://linkedin.com/in/shaikmoabdullah",
  github: "https://github.com/shaikmoabdullah",
  x: "https://x.com/shaikmoabdullah",
  resume: "/Shaik_Mohammad_Abdullah_Resume.pdf",
};

// Program and platform scale at Karya. Engineering figures live in the case studies.
export const scaleStats = [
  { value: "65M+", label: "Tasks on the platform" },
  { value: "70+", label: "Languages, across 6 countries" },
  { value: "60,000", label: "Workers on speech programs, $2M paid in wages" },
  { value: "150K+", label: "Human evaluations" },
] as const;

export const programs = [
  "A 100,000-hour speech program across 22 languages.",
  "A 6,000-hour speech program with Google and IISc: 24K+ speakers in 30 districts.",
  "Evaluations of 23,000+ real-world queries for Microsoft and 10,000 queries for Anthropic.",
] as const;

export const about =
  "Based in Bengaluru and currently at Karya, on a data-collection platform used in six countries. Earlier work spans grocery, HR, and consumer SaaS at ZopSmart, and a property marketplace at MountBlue. Umrain, an Umrah planning product, was built solo.";

export const kroger = {
  org: "ZopSmart",
  name: "Category discovery for Kroger",
  summary:
    "Homepage and category-discovery flows on the 2nd-largest US grocery e-commerce SaaS.",
  results: [
    { value: "3×", label: "Click-through" },
    { value: "+12%", label: "Product sales" },
  ],
} as const;

export const partners = [
  "Google",
  "Microsoft",
  "Anthropic",
  "IISc",
  "Government of Maharashtra",
  "Government of India",
  "Karnataka Health Promotion Trust",
  "Kroger",
] as const;

export type DemoKind = "preview" | "health" | "query";

export type ScaleFact = { value: string; label: string };

export type CaseStudy = {
  slug: string;
  name: string;
  org: string;
  featured?: boolean;
  founder?: boolean;
  metric: { value: string; label: string };
  summary: string;
  problem: string;
  context: string;
  did: string[];
  /** Engineering scale: volume, load, latency, reliability. Rendered when present. */
  scale?: ScaleFact[];
  decision: string;
  call: string;
  result: string;
  stack: string[];
  liveUrl?: string;
  demo?: DemoKind;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "access-and-queries",
    name: "Access control and plain-English queries",
    org: "Karya",
    featured: true,
    metric: { value: "Seconds", label: "To provision access" },
    summary:
      "Permissions defined in code and managed from a screen, plus a query tool that lets non-engineers ask live questions in plain English.",
    problem:
      "Access was granted by editing the database by hand, and non-engineers could not get live data without writing SQL.",
    context:
      "Internal staff, external workers, and clients need different rights, and the data is sensitive. Every access change was a request to engineering.",
    did: [
      "Integrated Permit.io for RBAC and ReBAC on an API with 100+ routes: 4 global and 5 project roles, permissions in code, inactive users denied, and a self-serve admin screen.",
      "Built the admin screen for granting roles (React, TypeScript), so provisioning takes seconds instead of hours.",
      "Built a natural-language query tool over PostgreSQL: query input, results, saved history, and reusable templates.",
    ],
    decision:
      "Keep permissions in one place, in code, and give non-engineers a query interface instead of database access.",
    call:
      "Fewer people can see everything, and non-engineers get live numbers without waiting on a request queue.",
    result:
      "Access provisioning went from hours to seconds. Non-engineers pull live data without engineering support.",
    scale: [
      { value: "100+", label: "API routes behind one permission model" },
      { value: "TBC", label: "Permission checks per day at peak (yet to be confirmed)" },
      { value: "TBC", label: "p95 latency of an access check (yet to be confirmed)" },
    ],
    stack: ["TypeScript", "React", "Koa", "PostgreSQL", "Permit.io"],
    liveUrl: "https://karya.in",
    demo: "query",
  },
  {
    slug: "task-preview",
    name: "Staged release workflow",
    org: "Karya",
    featured: true,
    metric: { value: "~90%", label: "Fewer pre-launch issues" },
    summary:
      "Items stay in staging, with payouts off, until an approval step passes. A review operation takes more than 50% less time.",
    problem:
      "Work reached workers before anyone had checked it, and a test run could trigger real payouts.",
    context:
      "Operations and data teams found the same problems at different times, through chat threads with engineers. The check needed to live in the product.",
    did: [
      "Wrote the spec first: user stories, acceptance criteria, and non-goals.",
      "Built a staging state. Items stay there, with payouts off, until an approval step passes. Promotion runs in one database transaction and rebuilds dependent records in order.",
      "Added automated health checks: 7 rules, each opening the screen where the problem is fixed.",
    ],
    decision:
      "The payout hold is enforced in the database transaction, not in a setting someone can skip.",
    call:
      "Work reaches users later. The wait is the check, and most issues are caught before launch.",
    result:
      "Pre-launch issues fell by close to 90%, and a review operation takes more than 50% less time.",
    scale: [
      { value: "~90%", label: "Fewer pre-launch issues" },
      { value: "7", label: "Automated health rules, each linked to the screen that fixes it" },
      { value: "TBC", label: "Items promoted per release at peak (yet to be confirmed)" },
    ],
    stack: ["TypeScript", "React", "PostgreSQL", "Jest"],
    demo: "preview",
  },
  {
    slug: "umrain",
    name: "Umrain",
    org: "Umrain · Founder",
    founder: true,
    metric: { value: "$43K", label: "Revenue, bootstrapped" },
    summary:
      "A self-serve way to plan and book Umrah without an agent. Built and run solo, from the first page to paying customers.",
    problem:
      "Pilgrims planning Umrah were dependent on agents for a trip they could have specified themselves: preferences, budget, and dates.",
    context:
      "Solo-founded and bootstrapped, covering the site, pricing, vendors, operations, and support from 2024 to 2026.",
    did: [
      "Solo-built and deployed the site on Cloudflare Workers: prerendered React, TypeScript, and Tailwind, plus an edge API for lead capture (validation, same-origin checks, bot filtering, KV storage, webhook).",
      "Turned each quote request into a personalized home-to-home itinerary, with an itemised quote before booking.",
      "Drove $43K revenue over the period.",
    ],
    decision:
      "Show the full price in writing before anyone books, with an itinerary built around each request.",
    call:
      "A quote for each request takes more work than instant checkout, and it lets pilgrims see what they are paying for.",
    result:
      "$43K in revenue, bootstrapped. Wound down in 2026: live flight and hotel inventory required heavy global distribution system (GDS) fees that were not viable without funding, alongside IATA certification and Saudi Arabia travel regulations.",
    stack: ["React", "TypeScript", "Cloudflare Workers"],
    liveUrl: "https://umrain.in",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export type Role = {
  company: string;
  url?: string;
  role: string;
  period: string;
  location: string;
  summary?: string;
  highlights: string[];
  founder?: boolean;
};

export const experiences: Role[] = [
  {
    company: "Karya",
    url: "https://karya.in",
    role: "Senior Product Engineer (Full Stack)",
    period: "Sep 2024 – Present",
    location: "Bengaluru",
    summary:
      "Full stack on a data-collection platform for operations teams and workers across six countries. TypeScript, React, Node.js, and PostgreSQL.",
    highlights: [
      "Integrated Permit.io for RBAC and ReBAC across 100+ API routes. Access provisioning went from hours to seconds.",
      "Staged release workflow with a payout hold, enforced in one database transaction. Pre-launch issues fell by close to 90%.",
      "Shared TypeScript component library (30+ components) for the web portal and the Android app. 65M+ tasks, 70+ languages, 6 countries.",
      "Built a natural-language query tool over PostgreSQL, so non-engineers pull live data.",
      "Speech and evaluation data programs for Google, Microsoft, Anthropic, IISc, and state governments.",
      "Work daily in the Karya TypeScript monorepo (npm workspaces, Lerna) across backend, auth, payments, cron, frontend, and shared packages.",
      "Use Cursor daily for AI-assisted development, and continuously review the code it produces before it ships.",
    ],
  },
  {
    company: "Umrain",
    url: "https://umrain.in",
    role: "Solo founder",
    period: "2024 – 2026",
    location: "Bengaluru",
    founder: true,
    summary:
      "Bootstrapped Umrah planning product. $43K revenue.",
    highlights: [
      "Solo-built and deployed the site on Cloudflare Workers: prerendered React, TypeScript, and Tailwind, plus an edge API for lead capture.",
      "Turned quote requests into personalized home-to-home itineraries, with an itemised quote before booking.",
      "Wound down in 2026: GDS fees for live flight and hotel inventory were not viable while bootstrapped, alongside IATA certification and Saudi Arabia travel regulations.",
    ],
  },
  {
    company: "ZopSmart",
    url: "https://zopsmart.com",
    role: "Software Engineer",
    period: "Feb 2022 – Aug 2024",
    location: "Bengaluru",
    summary:
      "Grocery, HR, and consumer SaaS. Shipped from the backlog through launch, with the CTO and stakeholders.",
    highlights: [
      "Kroger, US grocery e-commerce: homepage and category-discovery flows on the 2nd-largest US grocery e-commerce SaaS. Click-through rose 3× and product sales rose 12%.",
      "EazyUpdates, task-management SaaS: leave and payroll tracking for HR, plus GitHub and Google Calendar integrations. About half of the product build.",
      "Smrize, productivity SaaS: mobile-first book summaries with audio. Traffic rose 20%, with 24-minute average daily sessions.",
    ],
  },
  {
    company: "MountBlue Technologies",
    url: "https://mountblue.io",
    role: "Software Engineer",
    period: "Aug 2021 – Feb 2022",
    location: "Bengaluru",
    summary:
      "Two-sided property marketplace. Landlords list properties, and tenants browse and enquire.",
    highlights: [
      "Shipped the e-property listing marketplace with a responsive, accessible UI and unit and integration test coverage.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "SQL", "Python"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "Redux Toolkit", "Chakra UI", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Koa", "REST", "Joi", "Permit.io", "RBAC", "ReBAC"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "Schema design", "Migrations", "Transactions"],
  },
  {
    title: "Quality",
    items: ["Jest", "React Testing Library", "Vitest", "GitHub Actions", "Sentry"],
  },
  {
    title: "AI",
    items: ["Cursor", "Code review", "LLM integration", "LLM evaluation"],
  },
  {
    title: "Product",
    items: ["PRDs", "Technical design", "Partner discovery", "Metric definition"],
  },
  {
    title: "Spoken",
    items: ["English", "Arabic (basic)"],
  },
];

export const navLinks = [
  { href: "/#about", id: "about", label: "About" },
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;
