import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { BOOKING_URL, hero, site } from "@/lib/content";

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8">
      <Reveal>
        <h1 className="font-display max-w-4xl text-4xl leading-[1.08] font-bold text-ink sm:text-6xl">
          {hero.heading}
        </h1>
      </Reveal>

      <Reveal delay={80}>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
          {hero.subheading}
        </p>
      </Reveal>

      <Reveal delay={160}>
        <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
          {/* The single gradient CTA on the page. */}
          <Button asChild variant="gradient" size="lg">
            <a href={BOOKING_URL}>{site.bookCta}</a>
          </Button>
          <Button
            asChild
            variant="link"
            size="inline"
            className="self-start sm:ml-2"
          >
            <a href="#how-it-works">{hero.secondaryCta}</a>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
