"use client";

import { useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Wraps a control for Gojek-like press feedback via GSAP. */
export function Pressable({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function down() {
    if (prefersReducedMotion() || !ref.current) return;
    gsap.to(ref.current, { scale: 0.97, duration: 0.12, ease: "power2.out" });
  }

  function up() {
    if (prefersReducedMotion() || !ref.current) return;
    gsap.to(ref.current, { scale: 1, duration: 0.22, ease: "power2.out" });
  }

  return (
    <div
      ref={ref}
      className={cn("origin-center will-change-transform", className)}
      onPointerDown={down}
      onPointerUp={up}
      onPointerLeave={up}
      onPointerCancel={up}
    >
      {children}
    </div>
  );
}
