"use client";

import { useEffect, useRef, useState } from "react";
import { Picture } from "@/components/picture";

const REST = 12;
const MIN = 4;
const MAX = 96;

/**
 * Der eine laute Moment der Seite: Ein dreckiges Büro, am linken Rand schon angewischt.
 * Wer die Kante nach rechts zieht (Maus, Finger, Pfeiltasten), macht es sauber.
 * Bildpaar: scripts/make-hero-wipe.mjs
 */
export function HeroWipe() {
  const [value, setValue] = useState(REST);
  const stopIntro = useRef(() => {});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    setValue(0);
    const timer = window.setTimeout(() => {
      const startedAt = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - startedAt) / 1400);
        setValue(REST * (1 - Math.pow(1 - t, 4)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, 450);

    stopIntro.current = () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
    return () => stopIntro.current();
  }, []);

  // An den Anschlägen ganz dreckig bzw. ganz sauber, obwohl der Griff im Bild bleibt
  const cleaned = value >= MAX ? 100 : value <= MIN ? 0 : value;
  const imgClass = "h-full w-full object-cover object-left";

  return (
    <div className="relative">
      <div className="media aspect-[4/3] select-none sm:aspect-[16/11] lg:aspect-square">
        <Picture
          src="/images/wipe-sauber.jpg"
          alt="Aufgeräumtes Büro mit sauberem Schreibtisch, leerem Boden und klaren Fenstern"
          priority
          width={1368}
          height={941}
          sizes="(min-width: 1024px) 48rem, 110vw"
          widths={[800, 1368]}
          className="absolute inset-0 block h-full w-full"
          imgClassName={imgClass}
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${cleaned}%)` }} aria-hidden="true">
          <Picture
            src="/images/wipe-dreckig.jpg"
            alt=""
            priority
            width={1368}
            height={941}
            sizes="(min-width: 1024px) 48rem, 110vw"
            widths={[800, 1368]}
            className="absolute inset-0 block h-full w-full"
            imgClassName={imgClass}
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(12,46,58,0.08)]"
          aria-hidden="true"
        />

        {/* Abzieher-Kante */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-[3px] -translate-x-1/2 bg-white shadow-[0_0_24px_rgba(255,255,255,0.9)]"
          style={{ left: `${Math.min(MAX, Math.max(MIN, value))}%` }}
          aria-hidden="true"
        >
          <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-accent shadow-[0_8px_24px_-6px_rgba(12,46,58,0.45)]">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </div>

        <label className="sr-only" htmlFor="hero-wipe">
          Büro sauber wischen
        </label>
        <input
          id="hero-wipe"
          type="range"
          min={MIN}
          max={MAX}
          value={Math.round(Math.min(MAX, Math.max(MIN, value)))}
          aria-valuetext={`${Math.round(cleaned)} % sauber`}
          onChange={(event) => {
            stopIntro.current();
            setValue(Number(event.target.value));
          }}
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
