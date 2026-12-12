"use client";

import { animate, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Geçici sayaç animasyonu: kesin veriler girilene kadar sayılar
 * alt ve üst aralık arasında sürekli artıp azalır.
 */
export function StatCounter({ value, suffix }: { value: number; suffix: string }) {
  const reduced = useReducedMotion();
  const min = Math.max(1, Math.round(value * 0.35));
  const max = Math.max(value + 6, Math.round(value * 1.45));
  const [display, setDisplay] = useState(min);

  useEffect(() => {
    if (reduced) return;
    const duration = 1.8 + (value % 7) * 0.22;
    const controls = animate(min, max, {
      duration,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "reverse",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [min, max, value, reduced]);

  return (
    <span className="tabular-nums">
      {reduced ? value : display}
      {suffix}
    </span>
  );
}
