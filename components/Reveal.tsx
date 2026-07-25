"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Fades and lifts its children into place the first time they scroll into
 * view. The animation itself lives in globals.css under [data-reveal]; this
 * only flips the attribute. Reduced-motion users get the shown state on mount.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const reveal = () => {
      setShown(true);
      observer.disconnect();
      document.removeEventListener("visibilitychange", checkNow);
    };

    /*
      Safety net. IntersectionObserver callbacks need rendered frames, so a
      section scrolled past while the tab is backgrounded never gets one and
      would stay at opacity 0 forever. Anything at or above the fold is
      revealed directly instead of waiting for the observer.
    */
    const checkNow = () => {
      if (document.visibilityState !== "visible") return;
      if (el.getBoundingClientRect().top < window.innerHeight) reveal();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    observer.observe(el);
    document.addEventListener("visibilitychange", checkNow);
    checkNow();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", checkNow);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={shown ? "shown" : "hidden"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(className)}
    >
      {children}
    </div>
  );
}
