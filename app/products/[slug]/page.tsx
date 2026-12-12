import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Scene } from "@/components/BannerScene";
import OrderSteps from "@/components/OrderSteps";
import PageBanner from "@/components/PageBanner";
import { productDetails, products } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => products.find((p) => p.slug === slug);

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: find((await params).slug)?.name };
}

export default async function ProductPage({ params }: Props) {
  const product = find((await params).slug);
  if (!product) notFound();
  const detail = productDetails[product.slug];

  return (
    <>
      <PageBanner scene={product.slug as Scene} title={product.name} text={product.summary} />
      <section className="section">
        <div className="wrap grid two">
          <img className="feature" src={product.image} alt={product.name} />
          <div>
            <h2>Overview</h2>
            {detail && <p>{detail.overview}</p>}
            <h3>Common uses</h3>
            <ul className="chips">{product.uses.map((u) => <li key={u}>{u}</li>)}</ul>
            <Link className="btn" href="/contact">Request a quote</Link>
          </div>
        </div>
      </section>
      {detail && (
        <section className="section alt">
          <div className="wrap grid two">
            <div>
              <h2>Sizes and grades</h2>
              <table className="specs">
                <tbody>
                  {detail.specs.map(([label, value]) => (
                    <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
                  ))}
                </tbody>
              </table>
              <p className="note">Indicative ranges. Ask us to confirm stock, grade and size.</p>
            </div>
            <div>
              <h2>Processing services</h2>
              <ul className="ticks">{detail.services.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="wrap">
          <h2>How to order</h2>
          <OrderSteps />
          <h3 className="more">Other products</h3>
          <ul className="others">
            {products.filter((p) => p.slug !== product.slug).map((p) => (
              <li key={p.slug}><Link href={`/products/${p.slug}`}><img src={p.image} alt="" loading="lazy" /><span>{p.name} →</span></Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
