"use client";

import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/lib/content";

const icons: Record<Stat["icon"], string> = {
  years: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l4 2",
  projects: "M4 21V4h16M4 9l5-5M17 4v8m-2 0h4v4h-4zM2 21h9",
  tonnes: "M5 3h14v4h-5v10h5v4H5v-4h5V7H5z",
  cities: "M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
};

// Counts from zero to the number at the start of the value, keeping any suffix.
export default function Stats({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(1); // 1 shows real values without JavaScript
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const section = ref.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setSeen(true);
      return;
    }
    let frame = 0;
    setProgress(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setSeen(true);
      let start = 0;
      const tick = (now: number) => {
        start ||= now;
        const t = Math.min(1, (now - start) / 1600);
        setProgress(1 - (1 - t) ** 3);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} className={seen ? "stats seen" : "stats"}>
      <div className="wrap grid four">
        {stats.map((s) => {
          const number = parseInt(s.value, 10);
          const suffix = s.value.slice(String(number).length);
          return (
            <div key={s.label} className="stat">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[s.icon]} /></svg>
              <strong>{Math.round(number * progress)}{suffix}</strong>
              <span>{s.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
