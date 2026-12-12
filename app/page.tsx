import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import IndustryGrid from "@/components/IndustryGrid";
import ParallaxBand from "@/components/ParallaxBand";
import QuoteBanner from "@/components/QuoteBanner";
import RecycleRing from "@/components/RecycleRing";
import Stats from "@/components/Stats";
import NewsList from "@/components/NewsList";
import { slides, stats } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero slides={slides} />
      <div className="over-hero">
      <Stats stats={stats} />
      <section className="section">
        <div className="wrap">
          <h2>Our products</h2>
          <ProductGrid />
        </div>
      </section>
      <ParallaxBand image="/images/construction-site.webp" title="Fabricated to your drawing" text="Send us the drawing and quantities. We cut, weld and finish to suit." href="/contact" action="Send a drawing" />
      <section className="section alt">
        <div className="wrap">
          <h2>Industries we serve</h2>
          <IndustryGrid />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2>Latest news</h2>
          <NewsList />
        </div>
      </section>
      <ParallaxBand image="/images/control-room.webp" title="Less waste, more life" text="Steel can be recycled again and again." href="/sustainability" action="Our commitments">
        <RecycleRing />
      </ParallaxBand>
      <QuoteBanner />
      </div>
    </>
  );
}
