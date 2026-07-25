import { cn } from "@/lib/utils";

/** The wordmark is one of only three places the brand gradient may appear. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "text-gradient font-display text-base font-bold tracking-tight",
        className,
      )}
    >
      FOUNDRY AI
    </span>
  );
}
