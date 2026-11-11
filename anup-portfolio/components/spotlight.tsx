"use client";

import { useEffect } from "react";

/**
 * One document-level listener that drives the cursor glow on every
 * `.spotlight` element (all Cards). It writes the pointer position into CSS
 * variables; the gradient itself lives in globals.css. Mouse/pen only.
 */
export function SpotlightTracker() {
  useEffect(() => {
    let current: HTMLElement | null = null;

    function reset(el: HTMLElement | null) {
      el?.style.removeProperty("--spot-x");
      el?.style.removeProperty("--spot-y");
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      const target = (e.target as Element | null)?.closest<HTMLElement>(".spotlight") ?? null;
      if (target !== current) {
        reset(current);
        current = target;
      }
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      target.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    }

    function onLeave() {
      reset(current);
      current = null;
    }

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
