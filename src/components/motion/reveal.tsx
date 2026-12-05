"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { EASE_OUT, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger children marked with data-reveal-item */
  stagger?: boolean;
  y?: number;
  delay?: number;
};

export function Reveal({
  children,
  className,
  stagger = false,
  y = 18,
  delay = 0,
}: RevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (stagger) {
        const items = root.querySelectorAll<HTMLElement>("[data-reveal-item]");
        gsap.set(items, { y, opacity: 0 });
        gsap.to(items, {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          delay,
          ease: EASE_OUT,
          clearProps: "transform",
        });
      } else {
        gsap.fromTo(
          root,
          { y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay,
            ease: EASE_OUT,
            clearProps: "transform",
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [stagger, y, delay]);

  return (
    <div
      ref={rootRef}
      className={cn(stagger ? undefined : "opacity-0", className)}
    >
      {children}
    </div>
  );
}
