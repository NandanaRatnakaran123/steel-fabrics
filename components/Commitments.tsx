import type { ReactNode } from "react";
import { commitments } from "@/lib/content";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });
const part = "M20 20h60v34H20zM92 20l44 0-44 46zM140 24v46h-46zM20 66h60v36H20zM154 20h46v50h-46z";

// One animated picture per commitment, in the same order as lib/content.ts.
const art: ReactNode[] = [
  // Offcuts drop into a furnace.
  <>
    {["M62 6h26v10H62z", "M100 2l18 8-8 14z", "M128 8h12v24h-12z"].map((d, i) => (
      <path key={d} d={d} className="offcut" style={delay(i * 0.8)} fill="#aeb9c9" />
    ))}
    <path d="M55 62h110l-12 50H67z" fill="#46546b" />
    <ellipse cx="110" cy="62" rx="55" ry="9" className="melt" />
    <path d="M50 62h120" stroke="#cfd6e0" strokeWidth="5" />
  </>,
  // A torch traces parts nested tightly on a plate.
  <>
    <rect x="10" y="10" width="200" height="100" rx="3" fill="#24364f" stroke="#8fa0b8" strokeWidth="2" />
    <path d={part} pathLength={1} className="cut" />
    <circle r="5" className="torch" style={{ offsetPath: `path("${part}")` }} />
  </>,
  // A hard hat inside a shield, ticked off.
  <>
    <path d="M110 6l52 18v34c0 30-22 46-52 58-30-12-52-28-52-58V24z" pathLength={1} className="shield" />
    <g className="hat">
      <path d="M82 66q2-30 28-30t28 30z" fill="#f2a100" />
      <path d="M74 66h72v8H74zM104 34h12v20h-12z" fill="#f2a100" />
    </g>
    <path d="M90 90l13 12 28-24" pathLength={1} className="tick" />
  </>,
];

export default function Commitments() {
  return (
    <div className="grid three">
      {commitments.map((item, i) => (
        <article key={item.name} className="pledge">
          <svg viewBox="0 0 220 120" aria-hidden="true">{art[i]}</svg>
          <div>
            <h3>{item.name}</h3>
            <p>{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
