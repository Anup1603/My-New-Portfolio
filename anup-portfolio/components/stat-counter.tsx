"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

export function StatCounter({
  value,
  prefix = "",
  suffix = "",
  label,
  decimals = 0,
  className,
  valueClassName,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Fraction digits to show, e.g. 1 for "3.6M+". */
  decimals?: number;
  className?: string;
  valueClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  // Starts at the real value so the server-rendered HTML never shows 0; the
  // count-up from 0 only runs once the counter scrolls into view.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} className={cn("text-center", className)}>
      <p
        className={cn(
          "text-2xl font-semibold tabular-nums tracking-tight text-success sm:text-3xl",
          valueClassName
        )}
      >
        {prefix}
        {display.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}
        {suffix}
      </p>
      <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{label}</p>
    </div>
  );
}
