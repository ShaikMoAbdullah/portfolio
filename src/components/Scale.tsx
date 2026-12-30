import { programs, scaleStats } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function Scale() {
  return (
    <section id="scale" className="scroll-mt-24 bg-surface-2 pt-20 md:pt-28" aria-labelledby="scale-heading">
      <div className="px-6 pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            index="02 — Scale"
            id="scale-heading"
            title="Programs at Karya."
            lede="Speech and evaluation programs for research and government partners, run on one platform."
          />
          <dl className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {scaleStats.map((stat) => (
              <div key={stat.label} className="flex flex-col border-t border-edge pt-5">
                <dt className="order-2 mt-2 text-sm text-muted">{stat.label}</dt>
                <dd className="font-serif text-5xl tracking-tight text-metric md:text-6xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-10 max-w-3xl space-y-2 text-base leading-relaxed text-foreground">
            {programs.map((program) => (
              <li key={program}>{program}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
