import BannerScene, { type Scene } from "@/components/BannerScene";

export default function PageBanner({ title, text, scene }: { title: string; text: string; scene: Scene }) {
  const floor = scene === "coils" || scene === "products" || scene === "news";
  return (
    <section className={floor ? "banner floor" : "banner"}>
      <BannerScene scene={scene} />
      <div className="wrap banner-text">
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
