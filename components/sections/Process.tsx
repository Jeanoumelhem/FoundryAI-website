import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Reveal } from "@/components/Reveal";
import { process } from "@/lib/content";

export function Process() {
  return (
    <section id="how-it-works" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-ink sm:text-4xl">
            {process.heading}
          </h2>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {process.steps.map((step, i) => (
            <li key={step.index} className="h-full">
              <Reveal delay={i * 80} className="h-full">
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-sm font-bold text-accent">
                        {step.index}
                      </span>
                      <span className="text-sm text-ink-muted">
                        {step.duration}
                      </span>
                    </div>
                    <CardTitle className="mt-2">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed text-ink-muted">
                      {step.body}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
