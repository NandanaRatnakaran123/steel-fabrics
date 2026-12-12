// Thin recycling loop for the "less waste" band.
export default function RecycleRing() {
  return (
    <svg className="ring" viewBox="0 0 200 200" aria-hidden="true">
      <g>
        {[0, 120, 240].map((turn) => (
          <g key={turn} transform={`rotate(${turn} 100 100)`}>
            <path d="M100 22A78 78 0 0 1 170 66" />
            <path d="M157 64L172 70L174 53" />
          </g>
        ))}
      </g>
      <circle cx="100" cy="100" r="34" />
      <circle cx="100" cy="100" r="12" />
    </svg>
  );
}
