"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Moves its children slower than the page. The layer is taller than its parent
// (see .parallax in globals.css), and travel is limited to that spare height.
export default function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const frame = layer?.parentElement;
    if (!layer || !frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let id = 0;
    const update = () => {
      id = 0;
      const box = frame.getBoundingClientRect();
      const distance = box.top + box.height / 2 - window.innerHeight / 2;
      const progress = Math.max(-1, Math.min(1, distance / ((window.innerHeight + box.height) / 2)));
      const slack = (layer.offsetHeight - frame.offsetHeight) / 2;
      layer.style.transform = `translate3d(0, ${-progress * slack}px, 0)`;
    };
    const schedule = () => { id ||= requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <div ref={ref} className="parallax">{children}</div>;
}
