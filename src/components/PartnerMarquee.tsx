import { partners } from "@/data/site";

// The track scrolls by half its width. min-w-[100vw] keeps each half at least as wide
// as the screen, so no blank gap appears before the loop restarts.
function Names({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden
      className={`flex min-w-[100vw] shrink-0 items-center justify-around gap-x-12 px-6 ${
        duplicate ? "marquee-duplicate" : ""
      }`}
    >
      {partners.map((name) => (
        <li key={name} className="whitespace-nowrap font-serif text-2xl text-faint md:text-3xl">
          {name}
        </li>
      ))}
    </ul>
  );
}

export function PartnerMarquee() {
  return (
    <section aria-label="Selected partners and clients" className="border-y border-edge py-7">
      <p className="sr-only">Worked with {partners.join(", ")}.</p>
      <div className="marquee">
        <div className="marquee-track flex w-max">
          <Names />
          <Names duplicate />
        </div>
      </div>
    </section>
  );
}
