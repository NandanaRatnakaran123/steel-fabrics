import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ProductGrid from "@/components/ProductGrid";

export const metadata: Metadata = { title: "Products" };

export default function Page() {
  return (
    <>
      <PageBanner scene="products" title="Products" text="Stock material and cut-to-size supply." />
      <section className="section">
        <div className="wrap">
          <ProductGrid />
        </div>
      </section>
    </>
  );
}
