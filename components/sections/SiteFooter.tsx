import { Wordmark } from "@/components/Wordmark";
import { footer } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-2">
          <Wordmark />
          <p className="text-sm text-ink-muted">{footer.line}</p>
        </div>
        <p className="text-sm text-ink-muted">{footer.copyright}</p>
      </div>
    </footer>
  );
}
