"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Slide } from "@/lib/content";

export default function Hero({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const slide = slides[index];

  return (
    <section className="hero" aria-roledescription="carousel">
      {slide.video && !paused ? (
        <video key={slide.video} className="hero-media" src={slide.video} poster={slide.image} autoPlay muted loop playsInline />
      ) : (
        <img key={slide.image} className="hero-media" src={slide.image} alt="" />
      )}
      <div className="wrap hero-text">
        <h1>{slide.title}</h1>
        <p>{slide.text}</p>
        <Link className="btn" href={slide.href}>Explore</Link>
      </div>
      <div className="wrap hero-controls">
        {slides.map((s, i) => (
          <button key={s.title} className={i === index ? "dot active" : "dot"} aria-label={`Show slide ${i + 1}`} onClick={() => setIndex(i)} />
        ))}
        <button className="pause" onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
      </div>
    </section>
  );
}
