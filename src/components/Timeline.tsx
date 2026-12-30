import { experiences, type Role } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

const VISIBLE_HIGHLIGHTS = 3;

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="text-sm leading-relaxed text-foreground">
          {item}
        </li>
      ))}
    </ul>
  );
}

function Job({ job }: { job: Role }) {
  const first = job.highlights.slice(0, VISIBLE_HIGHLIGHTS);
  const rest = job.highlights.slice(VISIBLE_HIGHLIGHTS);

  return (
    <li className="grid gap-4 border-t border-edge py-8 md:grid-cols-[18rem_1fr] md:gap-16">
      <div>
        <p className="text-sm text-muted">{job.period}</p>
        <h3 className="mt-1 font-serif text-3xl tracking-tight">{job.company}</h3>
        <p className="mt-1 text-sm text-muted">
          {job.role} · {job.location}
        </p>
        {job.url && (
          <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-accent underline decoration-accent/30 underline-offset-4"
          >
            {job.url.replace("https://", "")}
          </a>
        )}
      </div>
      <div className="max-w-2xl">
        {job.summary && <p className="mb-4 text-sm leading-relaxed text-muted">{job.summary}</p>}
        <Highlights items={first} />
        {rest.length > 0 && (
          <details className="mt-3">
            <summary className="cursor-pointer text-sm text-muted hover:text-foreground">
              {rest.length} more
            </summary>
            <div className="mt-3">
              <Highlights items={rest} />
            </div>
          </details>
        )}
      </div>
    </li>
  );
}

export function Timeline() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-edge px-6 py-20 md:py-28" aria-labelledby="experience-heading">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03 — Experience" id="experience-heading" title="Four chapters." />
        <ol className="mt-12">
          {experiences.map((job) => (
            <Job key={job.company} job={job} />
          ))}
        </ol>
      </div>
    </section>
  );
}
