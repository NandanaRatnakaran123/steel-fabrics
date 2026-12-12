import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactAside from "@/components/ContactAside";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return (
    <>
      <PageBanner scene="contact" title="Contact" text="Tell us what you need." />
      <section className="section">
        <div className="wrap">
          <div className="grid two">
            <ContactForm />
            <ContactAside />
          </div>
        </div>
      </section>
    </>
  );
}
