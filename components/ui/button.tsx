import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-all duration-150 ease-out outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // The one gradient CTA on the page. See gradient discipline in CLAUDE.md.
        gradient: "bg-gradient-brand text-canvas hover:opacity-90",
        accent: "bg-accent text-canvas hover:opacity-90",
        outline:
          "border border-line text-ink hover:border-accent hover:text-accent",
        ghost: "text-ink-muted hover:text-ink",
        link: "text-ink-muted underline-offset-4 hover:text-accent hover:underline",
      },
      size: {
        sm: "h-8 rounded-control px-3 text-sm",
        default: "h-10 rounded-control px-4 text-sm",
        lg: "h-12 rounded-control px-6 text-base",
        pill: "h-10 rounded-pill px-4 text-sm",
        inline: "h-auto p-0 text-sm",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
