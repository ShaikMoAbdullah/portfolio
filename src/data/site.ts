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

// Hero shows outcomes at scale. Route counts and check counts live in the case studies.
export const heroMetrics = [
  { target: 65, suffix: "M+", label: "Tasks on the platform", context: "Data-collection platform, 6 countries" },
  { target: 70, suffix: "+", label: "Languages supported", context: "Shared component library, one system" },
  { target: 90, prefix: "~", suffix: "%", label: "Fewer pre-launch issues", context: "Staged release and health checks" },
] as const;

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
      { value: "TODO", label: "Permission checks per day at peak" },
      { value: "TODO", label: "p95 latency of an access check" },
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
      { value: "TODO", label: "Items promoted per release at peak" },
    ],
    stack: ["TypeScript", "React", "PostgreSQL", "Jest"],
    demo: "preview",
  },
  {
    slug: "platform-by-karya",
    name: "Data-collection platform",
    org: "Karya",
    metric: { value: "65M+", label: "Tasks on the platform" },
    summary:
      "A shared TypeScript component library, so a new data-collection program is configuration, not a new build. 70+ languages, 6 countries.",
    problem:
      "Each new data-collection program needed a new build, which made every partner request an engineering project.",
    context:
      "The platform serves operations teams and workers across six countries, including people on low-bandwidth phones and low-literacy users.",
    did: [
      "Built 30+ components (audio transcription, image annotation, fill-in-the-blanks, and others) in a shared TypeScript core used by the web portal and the Android app.",
      "Programs are assembled from configuration, including interfaces for low-bandwidth and low-literacy users.",
      "Shipped automated worker notifications with deep links, including feedback on rejected work, and persisted worker preferences and draft state.",
      "Added a CI rule that requires staging before main, and set up the platform's documentation site.",
    ],
    decision:
      "Build a shared component set, so operations assemble a new program without a new build.",
    call:
      "A shared component set takes longer to design, and it limits a program to what the components can express. That constraint is why one system runs in six countries.",
    result: "65M+ tasks, 70+ languages, and 6 countries.",
    scale: [
      { value: "65M+", label: "Tasks on one platform" },
      { value: "6", label: "Countries, served by one shared component set" },
      { value: "TODO", label: "Peak concurrent workers" },
    ],
    stack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    liveUrl: "https://platform.karya.in",
  },
  {
    slug: "partner-programs",
    name: "Research and government data programs",
    org: "Karya",
    metric: { value: "150K+", label: "Human evaluations" },
    summary:
      "Speech, language, and evaluation programs for research and government partners, all run on one platform.",
    problem:
      "Partners needed large-scale speech collection and human evaluation of AI output across many languages.",
    context:
      "Each program needed its own pipeline, rubric, or language set, then a deployment operations could run.",
    did: [
      "Co-designed and deployed data pipelines with Google, IISc, Microsoft, and Anthropic.",
      "A 100,000-hour speech program across 22 languages, with 60,000 workers and $2M in wages paid out.",
      "A 6,000-hour speech program with Google and IISc: 24K+ speakers across 30 districts.",
      "A human evaluation of 23,000+ real-world queries for Microsoft, with 150,000+ human evaluations, and a 10,000-query evaluation for Anthropic.",
      "Scoped language support with a state government, so farmers could use public apps in four languages.",
    ],
    decision:
      "Run each program on the shared platform, and scope language support with the people who run it.",
    call:
      "A shared platform limits a partner to what the components can express. That is what let one system serve six countries and the languages the government apps were missing.",
    result:
      "Programs shipped on one platform, with four languages scoped for state apps.",
    scale: [
      { value: "150K+", label: "Human evaluations delivered" },
      { value: "60,000", label: "Workers across the speech programs" },
      { value: "22", label: "Languages in the 100,000-hour program" },
    ],
    stack: ["TypeScript", "PostgreSQL", "React"],
  },
  {
    slug: "umrain",
    name: "Umrain",
    org: "Umrain · Founder",
    founder: true,
    metric: { value: "$43K", label: "Revenue, bootstrapped" },
    summary:
      "A self-serve way to plan and book Umrah without an agent. I shut it down when the license, not the product, was the wall.",
    problem:
      "Pilgrims planning Umrah were dependent on agents for a trip they could have specified themselves: preferences, budget, and dates.",
    context:
      "I solo-founded it alongside a full-time role and owned the site, pricing, vendors, operations, and support. It ran from 2023 to 2025.",
    did: [
      "Solo-built and deployed the site on Cloudflare Workers: prerendered React, TypeScript, and Tailwind, plus an edge API for lead capture (validation, same-origin checks, bot filtering, KV storage, webhook).",
      "Vitest tests and GitHub Actions CI on the site.",
      "Turned each quote request into a personalized home-to-home itinerary, written by hand, with an itemised quote before booking.",
      "Drove $43K revenue over the period.",
    ],
    decision:
      "Show the full price in writing before anyone books, and build the itinerary by hand from the quote.",
    call:
      "Stopped in 2025. Operations could not scale past IATA certification and Saudi Arabia travel regulations. The product worked. The operating license did not.",
    result: "$43K revenue. Shut down in 2025 on certification and regulation, not on demand.",
    stack: ["React", "TypeScript", "Cloudflare Workers", "Vitest"],
    liveUrl: "https://umrain.in",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export type Principle = {
  id: string;
  label: string;
  title: string;
  body: string;
  proof: string;
  demo?: DemoKind;
};

export const principles: Principle[] = [
  {
    id: "decide",
    label: "Decide",
    title: "Write the rule down, then enforce it in code.",
    body: "I write the spec first: user stories, acceptance criteria, and non-goals. The key rule, that nothing is paid before approval, lives in a database transaction, not in a setting someone can change by mistake.",
    proof: "Pre-launch issues fell by close to 90%.",
    demo: "preview",
  },
  {
    id: "ship",
    label: "Ship",
    title: "Make the product configurable, not a new build each time.",
    body: "A shared TypeScript component library lets a new program be assembled from configuration. Access follows the same idea: Permit.io with RBAC and ReBAC across 100+ API routes, managed from a screen.",
    proof: "Access provisioning went from hours to seconds.",
  },
  {
    id: "measure",
    label: "Measure",
    title: "Put the check on the screen that fixes the problem.",
    body: "Each automated health check opens the screen where the problem can be fixed, so the person who finds an issue can resolve it without an engineer.",
    proof: "7 checks, each with a fix.",
    demo: "health",
  },
];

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
    role: "Founder (alongside full-time role)",
    period: "2023 – 2025",
    location: "Bengaluru",
    founder: true,
    summary:
      "Bootstrapped Umrah planning product, built and run alongside a full-time role. $43K revenue. Stopped in 2025.",
    highlights: [
      "Solo-built and deployed the site on Cloudflare Workers: prerendered React, TypeScript, and Tailwind, plus an edge API for lead capture, with Vitest and GitHub Actions CI.",
      "Turned quote requests into personalized home-to-home itineraries, written by hand, with an itemised quote before booking.",
      "Stopped because operations could not scale past IATA certification and Saudi Arabia travel regulations.",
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
  { href: "/#approach", id: "approach", label: "Approach" },
  { href: "/#experience", id: "experience", label: "Experience" },
  { href: "/#contact", id: "contact", label: "Contact" },
] as const;
