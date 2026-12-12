// Line-drawn steelworks along the top of the footer, with a working crane and a passing truck.
export default function FooterScene() {
  return (
    <div className="works" aria-hidden="true">
      <div className="works-line" />
      <div className="tower-crane">
        <svg viewBox="0 0 260 130">
          <path d="M40 130V14M58 130V14M40 130l18-23-18-23 18-23-18-23 18-23M10 14H250M10 14l39-12 201 12M10 14v16h20V14" />
          <g className="trolley">
            <path d="M80 14h16M88 14v48" />
            <path className="hook-load" d="M66 62h44M70 62v10M106 62v10M66 72h44" />
          </g>
        </svg>
      </div>
      <svg className="lorry" viewBox="0 0 120 44">
        <path d="M4 32V18l10-12h16v26zM34 26h82v6H34zM44 26V14h28v12M78 26V14h28v12" />
        <circle cx="18" cy="35" r="6" /><circle cx="86" cy="35" r="6" /><circle cx="104" cy="35" r="6" />
      </svg>
    </div>
  );
}
