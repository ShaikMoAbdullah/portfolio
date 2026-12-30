import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { getCaseStudy, kroger } from "@/data/site";
import { QueryToolDemo } from "./demos/QueryToolDemo";
import { TaskPreviewDemo } from "./demos/TaskPreviewDemo";
import { SectionHeading } from "./SectionHeading";

type StoryProps = {
  org: string;
  title: string;
  summary: string;
  metric?: { value: string; label: string };
  href?: string;
  /** Puts the visual on the left on wide screens. */
  flip?: boolean;
  children: ReactNode;
};

function Story({ org, title, summary, metric, href, flip, children }: StoryProps) {
  return (
    <article className="grid items-center gap-8 border-t border-edge py-12 lg:grid-cols-2 lg:gap-16 lg:py-16">
      <div className={flip ? "lg:order-2" : ""}>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">{org}</p>
        <h3 className="mt-3 font-serif text-4xl leading-[1.08] tracking-tight md:text-5xl">{title}</h3>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{summary}</p>
        {metric && (
          <p className="mt-6 text-metric">
            <span className="block font-serif text-6xl tracking-tight">{metric.value}</span>
            <span className="mt-1 block text-sm text-muted">{metric.label}</span>
          </p>
        )}
        {href && (
          <Link
            href={href}
            className="group mt-6 inline-flex items-center gap-1 text-sm font-medium underline decoration-edge underline-offset-4 hover:decoration-current"
          >
            Read the story<span className="sr-only">: {title}</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
      <div className="min-w-0">{children}</div>
    </article>
  );
}

export function WorkGrid() {
  const release = getCaseStudy("task-preview")!;
  const access = getCaseStudy("access-and-queries")!;
  const umrain = getCaseStudy("umrain")!;

  return (
    <section id="work" className="scroll-mt-24 px-6 pb-8 pt-20 md:pt-28" aria-labelledby="work-heading">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01 — Work"
          id="work-heading"
          title="Shipped systems."
          className="mb-12"
        />

        <Story
          org={release.org}
          title={release.name}
          summary={release.summary}
          metric={release.metric}
          href={`/work/${release.slug}`}
        >
          <TaskPreviewDemo />
        </Story>

        <Story
          org={access.org}
          title={access.name}
          summary={access.summary}
          metric={access.metric}
          href={`/work/${access.slug}`}
          flip
        >
          <QueryToolDemo />
        </Story>

        <Story
          org={umrain.org}
          title={umrain.name}
          summary={umrain.summary}
          metric={umrain.metric}
          href={`/work/${umrain.slug}`}
        >
          <div className="rounded-2xl border border-edge bg-page p-5 md:p-6">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
              From request to booking
            </p>
            <ol className="mt-3 divide-y divide-edge text-base leading-relaxed text-foreground">
              {[
                "A pilgrim shared preferences, budget, and dates.",
                "A home-to-home itinerary was built around them.",
                "Every item was quoted in writing.",
                "They booked without an agent.",
              ].map((step, index) => (
                <li key={step} className="flex gap-4 py-3">
                  <span aria-hidden="true" className="font-serif text-metric">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </Story>

        <Story org={kroger.org} title={kroger.name} summary={kroger.summary} flip>
          <dl className="grid gap-4 sm:grid-cols-2">
            {kroger.results.map((result) => (
              <div key={result.label} className="flex flex-col rounded-3xl border border-edge bg-surface p-8">
                <dt className="order-2 mt-2 text-sm text-muted">{result.label}</dt>
                <dd className="font-serif text-7xl tracking-tight text-metric">{result.value}</dd>
              </div>
            ))}
          </dl>
        </Story>
      </div>
    </section>
  );
}
