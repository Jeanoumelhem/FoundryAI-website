import { Reveal } from "@/components/Reveal";
import { problem } from "@/lib/content";

export function Problem() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-4xl">
            {problem.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
          {problem.items.map((item, i) => (
            <Reveal key={item.index} delay={i * 80}>
              <div>
                <span className="font-display text-sm font-bold text-accent">
                  {item.index}
                </span>
                <h3 className="font-display mt-3 text-lg font-bold text-ink">
                  {item.label}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
