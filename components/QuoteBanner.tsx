import Link from "next/link";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

// A part drawing sketches itself on the left; a quantity list ticks off on the right.
export default function QuoteBanner() {
  return (
    <section className="cta">
      <svg className="blueprint" aria-hidden="true">
        <defs>
          <pattern id="steel-lines" width="360" height="240" patternUnits="userSpaceOnUse">
            {/* roof truss */}
            <path d="M20 70L90 25L160 70ZM55 48V70M90 25V70M125 48V70M55 48L90 70L125 48" />
            {/* coil */}
            <circle cx="230" cy="60" r="34" /><circle cx="230" cy="60" r="24" /><circle cx="230" cy="60" r="10" />
            {/* I-beam section */}
            <path d="M300 30H345V39H327V91H345V100H300V91H318V39H300Z" />
            {/* stacked pipes */}
            <circle cx="42" cy="190" r="17" /><circle cx="76" cy="190" r="17" /><circle cx="59" cy="160" r="17" />
            {/* lattice girder */}
            <path d="M120 150H250V180H120ZM120 180L146 150L172 180L198 150L224 180L250 150" />
            {/* ruler */}
            <path d="M150 215H340M150 207V223M340 207V223M180 215V209M210 215V209M240 215V209M270 215V209M300 215V209" />
            {/* bolt head */}
            <path d="M306 135L322 144V162L306 171L290 162V144Z" /><circle cx="306" cy="153" r="7" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#steel-lines)" stroke="none" />
      </svg>
      <svg className="sketch left" viewBox="0 0 220 180" aria-hidden="true">
        {["M50 30H170V50H122V130H170V150H50V130H98V50H50Z", "M50 14H170M50 8V20M170 8V20", "M192 30V150M186 30H198M186 150H198"].map((d, i) => (
          <path key={d} d={d} pathLength={1} style={delay(i * 0.9)} />
        ))}
      </svg>
      <svg className="sketch right" viewBox="0 0 220 180" aria-hidden="true">
        <path d="M30 10H190V170H30Z" pathLength={1} />
        {[45, 80, 115, 150].map((y, i) => (
          <g key={y}>
            <path d={`M80 ${y}H170`} pathLength={1} style={delay(0.5 + i * 0.5)} />
            <path d={`M48 ${y - 3}l7 7l13 -15`} pathLength={1} style={delay(0.8 + i * 0.5)} />
          </g>
        ))}
      </svg>
      <div className="wrap">
        <h2>Have a drawing or a quantity list?</h2>
        <Link className="btn" href="/contact">Request a quote</Link>
      </div>
    </section>
  );
}
