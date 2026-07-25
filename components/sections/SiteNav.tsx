import { Button } from "@/components/ui/button";
import { Wordmark } from "@/components/Wordmark";
import { BOOKING_URL, site } from "@/lib/content";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/80 backdrop-blur-md">
      {/* py-3 keeps the bar at 64px so `scroll-mt-16` clears it exactly. */}
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
        <a href="#top" aria-label={`${site.name} — home`}>
          <Wordmark />
        </a>
        <Button asChild variant="outline" size="pill">
          <a href={BOOKING_URL}>{site.bookCta}</a>
        </Button>
      </nav>
    </header>
  );
}
