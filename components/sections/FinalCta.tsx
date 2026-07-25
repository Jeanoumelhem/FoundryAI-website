import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/Reveal";
import { BOOKING_URL, finalCta, site } from "@/lib/content";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      {/*
        The one permitted accent element: a blurred gradient wash bled off the
        bottom edge. Decorative, and never directly behind the copy.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-32 flex justify-center"
      >
        <div className="glow-gradient h-48 w-full max-w-3xl rounded-pill" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-start gap-6">
            <h2 className="font-display max-w-2xl text-3xl leading-tight font-bold text-ink sm:text-5xl">
              {finalCta.heading}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-ink-muted">
              {finalCta.body}
            </p>
            <Button asChild variant="accent" size="lg">
              <a href={BOOKING_URL}>{site.bookCta}</a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
