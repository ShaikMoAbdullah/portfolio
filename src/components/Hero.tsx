import Image from "next/image";
import { about, profile } from "@/data/site";

export function Hero() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-16 md:py-24" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1fr_16rem] md:gap-16 lg:grid-cols-[1fr_20rem]">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">
            {profile.name} · {profile.role}
          </p>
          <h1
            id="hero-heading"
            className="mt-5 font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            Systems built <em className="italic text-accent">to scale.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground">
            5+ years building B2B and B2C SaaS in TypeScript, React, Node.js, and PostgreSQL, from
            design to release.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{about}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition-opacity hover:opacity-90"
            >
              See the work
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full px-5 py-2.5 text-sm font-medium text-foreground ring-1 ring-edge transition-colors hover:bg-surface"
            >
              Email me
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-5 py-2.5 text-sm font-medium text-foreground ring-1 ring-edge transition-colors hover:bg-surface"
            >
              Resume
            </a>
          </div>
        </div>
        <div className="relative order-first aspect-[4/5] w-32 overflow-hidden rounded-3xl md:order-none md:w-full">
          <Image
            src="/profile.png"
            alt={profile.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 128px, 320px"
            priority
          />
        </div>
      </div>
    </section>
  );
}
