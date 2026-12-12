"use client";

import { useEffect, useRef, useState } from "react";
import { news } from "@/lib/content";

const format = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

// A flatbed truck delivers the news: it drives in from the right when scrolled into view.
export default function NewsList() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState(""); // "" shows it parked, for visitors without JavaScript

  useEffect(() => {
    const road = ref.current;
    if (!road || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setState("waiting");
    // Drives in once the road is well up the screen, so phones see the whole run.
    const enter = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setState("arrived");
    }, { rootMargin: "0px 0px -35% 0px" });
    // Resets after it has fully left the screen, so it drives in again next time.
    const leave = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setState("waiting");
    });
    enter.observe(road);
    leave.observe(road);
    return () => {
      enter.disconnect();
      leave.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`road ${state}`}>
      <div className="truck">
        <div className="cab" aria-hidden="true">
          <svg viewBox="0 0 200 190">
            <defs>
              <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2c456b" /><stop offset="1" stopColor="#0d1b2e" />
              </linearGradient>
              <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#cfe0f2" /><stop offset="1" stopColor="#47607f" />
              </linearGradient>
            </defs>
            <rect x="178" y="14" width="9" height="130" rx="3" fill="#8b97a8" />
            <path d="M58 22h106a10 10 0 0 1 10 10v122H12v-52q0-8 6-12l18-10 14-50q2-8 8-8Z" fill="url(#paint)" />
            <path d="M63 34h42v46H50Z" fill="url(#glass)" />
            <path d="M114 34h34a5 5 0 0 1 5 5v41h-39Z" fill="url(#glass)" />
            <path d="M109 28v120M52 92h110" stroke="#ffffff30" strokeWidth="1.5" fill="none" />
            <rect x="12" y="122" width="162" height="7" fill="#c9501e" />
            <text x="118" y="112" fill="#fff" fontSize="15" fontWeight="700" textAnchor="middle">S&amp;F</text>
            <rect x="12" y="102" width="9" height="14" rx="2" fill="#ffe2a8" />
            <path d="M14 134h24M14 141h24" stroke="#8b97a8" strokeWidth="3" />
            <rect x="4" y="148" width="194" height="14" rx="4" fill="#2a3444" />
          </svg>
          <span className="wheel" />
          <span className="wheel" />
        </div>
        <div className="trailer">
          <div className="cargo">
            {news.map((n, i) => (
              <article key={n.title} className="load" style={{ animationDelay: `${2.4 + i * 0.5}s` }}>
                <time dateTime={n.date}>{format.format(new Date(n.date))}</time>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </article>
            ))}
          </div>
          <div className="bed" />
          <div className="axles" aria-hidden="true">
            <span className="wheel" />
            <span className="wheel" />
            <span className="wheel" />
          </div>
        </div>
      </div>
    </div>
  );
}
