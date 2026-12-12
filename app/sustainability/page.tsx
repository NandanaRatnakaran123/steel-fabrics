import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import Commitments from "@/components/Commitments";

export const metadata: Metadata = { title: "Sustainability" };

export default function Page() {
  return (
    <>
      <PageBanner scene="sustainability" title="Sustainability" text="Using material with care." />
      <section className="section">
        <div className="wrap">
          <Commitments />
        </div>
      </section>
    </>
  );
}
