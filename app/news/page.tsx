import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import NewsList from "@/components/NewsList";

export const metadata: Metadata = { title: "News" };

export default function Page() {
  return (
    <>
      <PageBanner scene="news" title="News" text="Announcements and updates." />
      <section className="section">
        <div className="wrap">
          <NewsList />
        </div>
      </section>
    </>
  );
}
