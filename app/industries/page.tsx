import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import IndustryGrid from "@/components/IndustryGrid";

export const metadata: Metadata = { title: "Industries" };

export default function Page() {
  return (
    <>
      <PageBanner scene="industries" title="Industries" text="Where our steel goes to work." />
      <section className="section">
        <div className="wrap">
          <IndustryGrid />
        </div>
      </section>
    </>
  );
}
