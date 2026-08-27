"use client";

import { useEffect, useState } from "react";

/**
 * Ticks once per second, aligned to the real second boundary
 * (rather than a naive setInterval which drifts over time).
 */
export function useClock(): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const current = new Date();
      setNow(current);
      const delay = 1000 - current.getMilliseconds();
      timeoutId = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timeoutId);
  }, []);

  return now;
}
