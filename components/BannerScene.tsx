import type { CSSProperties, ReactNode } from "react";
import { news } from "@/lib/content";

// One animated scene per page heading. All drawn here; styles are in globals.css.
export type Scene =
  | "products" | "coils" | "structural" | "tubes" | "sheets"
  | "about" | "industries" | "sustainability" | "news" | "contact";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties;

const Art = ({ children }: { children: ReactNode }) => <svg className="art" viewBox="0 0 500 240">{children}</svg>;

// A toothed wheel: a dashed thick circle makes the teeth.
const Gear = ({ x, y, r, teeth, className }: { x: number; y: number; r: number; teeth: number; className: string }) => (
  <g className={className}>
    <circle cx={x} cy={y} r={r} fill="none" stroke="#7f9cc4" strokeWidth="14" strokeDasharray={`${(Math.PI * r) / teeth} ${(Math.PI * r) / teeth}`} />
    <circle cx={x} cy={y} r={r - 12} fill="#24364f" stroke="#cfd6e0" strokeWidth="6" />
    <path d={`M${x - r + 14} ${y}H${x + r - 14}M${x} ${y - r + 14}V${y + r - 14}`} stroke="#cfd6e0" strokeWidth="5" />
    <circle cx={x} cy={y} r="9" fill="#c9501e" />
  </g>
);

const scenes: Record<Scene, ReactNode> = {
  coils: (
    <>
      <div className="crane"><div className="hoist"><span className="coil" /></div></div>
      <span className="coil roll one" />
      <span className="coil roll two" />
      <span className="coil roll three" />
      <div className="conveyor" />
    </>
  ),
  products: (
    <>
      <span className="load-item coil" style={delay(0)} />
      <span className="load-item beams" style={delay(-4.5)} />
      <span className="load-item pipes" style={delay(-9)} />
      <span className="load-item plates" style={delay(-13.5)} />
      <div className="conveyor" />
    </>
  ),
  structural: (
    <Art>
      {["M100 230V130", "M250 230V130", "M400 230V130", "M92 130H258", "M242 130H408", "M100 130V40", "M250 130V40", "M400 130V40", "M92 40H258", "M242 40H408", "M100 130L250 40", "M400 130L250 40"].map((d, i) => (
        <path key={d} d={d} className="girder" style={delay(i * 0.35)} />
      ))}
      <path d="M60 232H440" stroke="#7f9cc4" strokeWidth="6" />
    </Art>
  ),
  tubes: (
    <Art>
      {[[140, 200], [212, 200], [284, 200], [356, 200], [176, 138], [248, 138], [320, 138], [212, 76], [284, 76]].map(([x, y], i) => (
        <g key={i} className="pipe" style={delay(i * 0.25)}>
          <circle cx={x} cy={y} r="29" fill="#0a1220" stroke="#aeb9c9" strokeWidth="11" />
          <circle cx={x} cy={y} r="34" fill="none" stroke="#e8edf3" strokeWidth="1.5" />
        </g>
      ))}
      <path d="M90 236H410" stroke="#c9501e" strokeWidth="6" />
    </Art>
  ),
  sheets: (
    <Art>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} className="plate" style={delay(i * 0.3)}>
          <path d={`M110 ${196 - i * 17}h230l60-30h-230z`} fill={i === 7 ? "#c9501e" : "#8fa0b8"} stroke="#e8edf3" strokeWidth="1.5" />
          <path d={`M110 ${196 - i * 17}h230l60-30v9l-60 30h-230z`} fill="#46546b" />
        </g>
      ))}
    </Art>
  ),
  about: (
    <Art>
      <Gear x={190} y={130} r={70} teeth={14} className="gear" />
      <Gear x={313} y={88} r={46} teeth={9} className="gear reverse" />
      <Gear x={373} y={180} r={34} teeth={7} className="gear" />
    </Art>
  ),
  industries: (
    <Art>
      {[[40, 90], [95, 150], [150, 110], [380, 170], [435, 120]].map(([x, h], i) => (
        <g key={x} className="tower" style={delay(i * 0.2)}>
          <rect x={x} y={230 - h} width="44" height={h} fill="#2c456b" />
          <path d={`M${x + 11} ${240 - h}V220M${x + 33} ${240 - h}V220`} stroke="#ffd089" strokeWidth="6" strokeDasharray="7 11" />
        </g>
      ))}
      <path d="M200 190Q290 60 380 190" fill="none" stroke="#7f9cc4" strokeWidth="8" />
      <path d="M230 154V190M260 133V190M290 125V190M320 133V190M350 154V190" stroke="#7f9cc4" strokeWidth="3" />
      <path d="M195 192H385" stroke="#cfd6e0" strokeWidth="8" />
      <g className="vehicle"><path d="M0 168h26v18H0zM28 174h10l5 7v5H28z" fill="#c9501e" /><circle cx="8" cy="187" r="4" fill="#fff" /><circle cx="34" cy="187" r="4" fill="#fff" /></g>
      <path d="M0 232H500" stroke="#7f9cc4" strokeWidth="4" />
    </Art>
  ),
  sustainability: (
    <Art>
      <g className="cycle">
        {[0, 120, 240].map((turn) => (
          <g key={turn} transform={`rotate(${turn} 290 120)`}>
            <path d="M290 34A86 86 0 0 1 367 82" fill="none" stroke="#5fb58f" strokeWidth="16" strokeLinecap="round" />
            <path d="M350 94L382 108L384 72Z" fill="#5fb58f" />
          </g>
        ))}
      </g>
      <circle cx="290" cy="120" r="42" fill="#8fa0b8" stroke="#e8edf3" strokeWidth="4" />
      <circle cx="290" cy="120" r="15" fill="#0d1b2e" />
    </Art>
  ),
  news: (
    <>
      <Art>
        {[0, 0.8, 1.6].map((s) => <circle key={s} className="signal" cx="360" cy="80" r="70" style={delay(s)} />)}
        <path d="M360 80L330 200M360 80L390 200M339 164H381M348 128H372" stroke="#cfd6e0" strokeWidth="5" fill="none" />
        <circle cx="360" cy="80" r="11" fill="#c9501e" />
      </Art>
      <div className="ticker">
        <div>{[...news, ...news].map((n, i) => <span key={i}>{n.title}</span>)}</div>
      </div>
    </>
  ),
  contact: (
    <Art>
      <path className="route" d="M20 190C120 40 260 240 400 110" />
      {[0, 1].map((s) => <circle key={s} className="signal" cx="410" cy="110" r="50" style={delay(s)} />)}
      <path d="M410 108s-24-26-24-46a24 24 0 0 1 48 0c0 20-24 46-24 46Z" fill="#c9501e" />
      <circle cx="410" cy="62" r="9" fill="#fff" />
      <g className="letter"><rect x="-22" y="-15" width="44" height="30" rx="3" fill="#fff" /><path d="M-22-13L0 4L22-13" fill="none" stroke="#c9501e" strokeWidth="3" /></g>
    </Art>
  ),
};

export default function BannerScene({ scene }: { scene: Scene }) {
  return <div className={`yard scene-${scene}`} aria-hidden="true">{scenes[scene]}</div>;
}
