import { Reveal } from "@/components/Reveal";
import { system } from "@/lib/content";

export function System() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-4xl">
            {system.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-muted">
            {system.intro}
          </p>
        </Reveal>

        <dl className="mt-12 border-t border-line">
          {system.items.map((item, i) => (
            <Reveal key={item.label} delay={i * 60}>
              <div className="grid grid-cols-1 gap-3 border-b border-line py-8 sm:grid-cols-[minmax(0,20rem)_1fr] sm:gap-8">
                <dt className="font-display text-lg font-bold text-ink">
                  {item.label}
                </dt>
                <dd className="max-w-2xl text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
