import Link from "next/link";
import type { ReactNode } from "react";
import Parallax from "@/components/Parallax";

type Props = { image: string; title: string; text: string; href: string; action: string; children?: ReactNode };

export default function ParallaxBand({ image, title, text, href, action, children }: Props) {
  return (
    <section className="band">
      <Parallax>
        <img className="band-media" src={image} alt="" />
      </Parallax>
      {children}
      <div className="wrap band-text">
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="btn" href={href}>{action}</Link>
      </div>
    </section>
  );
}
