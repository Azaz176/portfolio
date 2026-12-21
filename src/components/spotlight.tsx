"use client";

import { useRef } from "react";

/** Tracks the pointer so every `.spotlight` child can draw a glow under the cursor. */
export function SpotlightGroup({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const cards = ref.current?.querySelectorAll<HTMLElement>(".spotlight");
    if (!cards) return;
    for (const card of cards) {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    }
  }

  return (
    <div ref={ref} onPointerMove={onPointerMove} className={className}>
      {children}
    </div>
  );
}
