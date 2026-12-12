import { company, enquiryTips } from "@/lib/content";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export default function ContactAside() {
  const rows = [
    { label: "Call us", value: company.phone, href: `tel:${company.phone.replace(/\s/g, "")}`, icon: "M6 3h4l2 5-3 2c1.5 3 3 4.500 6 6l2-3 4 2v4c0 1-1 2-2 2C11 21 3 13 3 5c0-1 1-2 3-2Z" },
    { label: "Email", value: company.email, href: `mailto:${company.email}`, icon: "M3 6h18v12H3zM3 7l9 7 9-7" },
    { label: "Visit", value: company.address, icon: "M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12Zm0-9.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z" },
    { label: "Hours", value: company.hours, icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5l4 2" },
  ];

  return (
    <aside className="contact-aside">
      <ul className="reach">
        {rows.map((row, i) => (
          <li key={row.label} style={delay(i * 0.15)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={row.icon} pathLength={1} style={delay(0.3 + i * 0.15)} /></svg>
            <div>
              <span>{row.label}</span>
              {row.href ? <a href={row.href}>{row.value}</a> : <strong>{row.value}</strong>}
            </div>
          </li>
        ))}
      </ul>
      <h3>Helpful to include</h3>
      <ul className="ticks">{enquiryTips.map((tip) => <li key={tip}>{tip}</li>)}</ul>
      <img className="feature" src="/images/steel-stock.webp" alt="Steel coils, sections and pipes in a warehouse" loading="lazy" />
    </aside>
  );
}
