import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/Reveal";
import { fit } from "@/lib/content";

const columns = [
  { ...fit.good, marker: "+", markerClass: "text-accent" },
  { ...fit.bad, marker: "–", markerClass: "text-ink-muted" },
];

export function Fit() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-4xl">
            {fit.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {columns.map((column, i) => (
            <Reveal key={column.title} delay={i * 80} className="h-full">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{column.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-4">
                    {column.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className={`${column.markerClass} shrink-0 leading-relaxed`}
                        >
                          {column.marker}
                        </span>
                        <span className="text-sm leading-relaxed text-ink-muted">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
