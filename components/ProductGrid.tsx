import Link from "next/link";
import { products } from "@/lib/content";

export default function ProductGrid() {
  return (
    <div className="grid four">
      {products.map((p) => (
        <Link key={p.slug} href={`/products/${p.slug}`} className="card">
          <img src={p.image} alt="" loading="lazy" />
          <div>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
