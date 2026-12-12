"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Touch screens cannot hover, so a card gets the "lit" class while it is in the middle of the screen.
export default function TouchHover() {
  const path = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("lit", e.isIntersecting)),
      { rootMargin: "-35% 0px -35% 0px" },
    );
    document.querySelectorAll(".card, .stat, .industry, .pledge, .others a").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);

  return null;
}
