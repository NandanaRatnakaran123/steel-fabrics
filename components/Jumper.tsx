"use client";

import { useEffect, useRef } from "react";

// A site worker who runs in from the right, then hops between the cards below and does a job on each.
// This file moves him; poses for each joint are in globals.css. His feet are the bottom of the box.
const Leg = ({ side }: { side: "near" | "far" }) => (
  <g className={`thigh ${side}`}>
    <path d="M38 106q12-7 25 0l-5 48h-16z" />
    <g className="shin">
      <path d="M42 150h16l-3 40H44z" />
      <path className="boot" d="M43 186h13l2 14H31q-1-8 11-10z" />
    </g>
  </g>
);

const Arm = ({ side }: { side: "near" | "far" }) => (
  <g className={`upper-arm ${side}`}>
    <path d="M42 54q11-8 19 3l-5 32H43z" />
    <g className="forearm">
      <path d="M43 84h13l-3 29h-9z" />
      {side === "near" && (
        <>
          <g className="prop hammer"><path d="M48 112L30 126" stroke="#8a5a32" strokeWidth="4" /><path d="M24 118l13 15-6 5-13-15z" fill="#aeb9c9" /></g>
          <g className="prop plan"><path d="M22 98l34 6-5 30-34-6z" fill="#fff" stroke="#c9501e" strokeWidth="2" /><path d="M26 108l22 4M25 115l18 3M24 122l21 4" stroke="#47607f" strokeWidth="2" /></g>
        </>
      )}
      <path className="glove" d="M43 111h11l1 11q-6 5-12 0z" />
    </g>
  </g>
);

const jobs = ["wave", "hammer", "measure", "sit"];

export default function Jumper() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const man = ref.current;
    const perch = man?.parentElement;
    if (!man || !perch) return;
    const cards = Array.from(perch.querySelectorAll<HTMLElement>(".industry"));
    if (!cards.length) return;

    const spot = (card: HTMLElement) => ({ x: card.offsetLeft + card.offsetWidth * 0.6 - man.offsetWidth / 2, y: card.offsetTop - man.offsetHeight + 3 });
    const at = (p: { x: number; y: number }) => `translate(${p.x}px, ${p.y}px)`;
    let here = spot(cards[1] ?? cards[0]);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      man.style.transform = at(here);
      man.className = "jumper stand";
      return;
    }

    let stopped = false;
    let inView = false;
    let arrived = false;
    let job = 0;
    let current = 1;
    const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
    const pose = (name: string, facingRight = false) => { man.className = `jumper ${name}${facingRight ? " right" : ""}`; };

    // Moves to a point, along an arc when height is above zero.
    const move = async (to: { x: number; y: number }, ms: number, height: number) => {
      const from = here;
      const frames = Array.from({ length: 21 }, (_, i) => {
        const t = i / 20;
        return { transform: at({ x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t - 4 * height * t * (1 - t) }) };
      });
      const animation = man.animate(frames, { duration: ms, easing: "linear" });
      here = to;
      man.style.transform = at(to);
      await animation.finished.catch(() => {});
    };

    const jumpTo = async (to: { x: number; y: number }) => {
      const right = to.x > here.x + 5;
      pose("crouch", right);
      await wait(220);
      pose("air", right);
      await move(to, 900, 80 + Math.max(0, here.y - to.y) * 0.3);
      pose("crouch", right);
      await wait(220);
    };

    const visible = (card: HTMLElement) => {
      const top = card.getBoundingClientRect().top;
      return top > man.offsetHeight + 40 && top < window.innerHeight - 40;
    };

    const play = async () => {
      while (!stopped) {
        if (!inView) { await wait(300); continue; }
        if (!arrived) {
          current = cards[1] ? 1 : 0;
          const target = spot(cards[current]);
          here = { x: window.innerWidth, y: target.y };
          man.style.transform = at(here);
          pose("run");
          await move({ x: target.x + 150, y: target.y }, 1100, 0);
          await jumpTo(target);
          arrived = true;
        } else {
          // Next card that is on screen, so he never jumps out of sight.
          const next = [1, 2, 3].map((step) => (current + step) % cards.length).find((i) => visible(cards[i]));
          if (next !== undefined && next !== current) {
            current = next;
            await jumpTo(spot(cards[current]));
          }
        }
        pose("stand");
        await wait(500);
        pose(jobs[job++ % jobs.length]);
        await wait(2600);
        pose("stand");
        await wait(300);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (!inView) arrived = false;
    });
    observer.observe(perch);
    play();
    return () => {
      stopped = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="jumper hidden" aria-hidden="true">
      <svg viewBox="0 0 100 200">
        <g className="body">
          <Leg side="far" />
          <g className="torso">
            <Arm side="far" />
            <path d="M36 53q14-10 29 1l-1 57H37q-6-30-1-58z" fill="#1d3050" />
            <path d="M36 55l13-4 3 13 5-13 8 5-2 48H37q-4-24-1-49z" fill="#e8631f" />
            <path d="M35 84h30v5H35zM36 96h28v5H36z" fill="#e8edf3" />
            <path d="M45 40h14v13H45z" fill="#b87d5a" />
            <path d="M41 27q0-8 10-8t10 10q0 16-11 16-7 0-8-7l-4-1 3-5z" fill="#c68b66" />
            <path d="M37 26q1-19 15-19t14 19l3 1v4H34v-4z" fill="#f2a100" />
            <Arm side="near" />
          </g>
          <Leg side="near" />
        </g>
        <g className="prop tape">
          <path d="M20 197H-170" pathLength={1} />
          <path d="M-170 188v12" />
        </g>
      </svg>
    </div>
  );
}
