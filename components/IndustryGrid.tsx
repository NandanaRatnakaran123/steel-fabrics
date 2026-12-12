import Link from "next/link";
import Jumper from "@/components/Jumper";
import { industries, products } from "@/lib/content";

export default function IndustryGrid() {
  return (
    <div className="perch">
      <Jumper />
      <div className="grid two">
      {industries.map((industry, i) => (
        <article key={industry.name} className="industry">
          <img src={industry.image} alt="" loading="lazy" />
          <span className="industry-number" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          <div className="industry-body">
            <h3>{industry.name}</h3>
            <p>{industry.text}</p>
            <ul>
              {products.filter((p) => industry.products.includes(p.slug)).map((p) => (
                <li key={p.slug}><Link href={`/products/${p.slug}`}>{p.name} →</Link></li>
              ))}
            </ul>
          </div>
        </article>
      ))}
      </div>
    </div>
  );
}
