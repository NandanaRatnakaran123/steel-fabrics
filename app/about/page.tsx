import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import { company } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return (
    <>
      <PageBanner scene="about" title="About" text="Who we are and how we work." />
      <section className="section">
        <div className="wrap">
          <h2>Our story</h2>
          <p>{company.name} supplies steel and fabricates it to order. Replace this paragraph with your history, team and certifications.</p>
          <div className="grid two photos">
            <img className="feature" src="/images/steel-plant.webp" alt="Aerial view of a steel plant" loading="lazy" />
            <img className="feature" src="/images/control-room.webp" alt="Operators in a mill control room" loading="lazy" />
          </div>
        </div>
      </section>
    </>
  );
}
