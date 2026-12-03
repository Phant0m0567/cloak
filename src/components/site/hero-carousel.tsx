"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type Slide = {
  image: string;
  alt: string;
  kicker: string;
  title: string;
  text: string;
  ctas: { label: string; href: string; style: "gold" | "outline" }[];
};

const AUTO_ADVANCE_MS = 7000;

export function HeroCarousel({
  slides,
  navigate,
}: {
  slides: Slide[];
  navigate: (to: string) => void;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const count = slides.length;

  const go = useCallback(
    (next: number) => setIndex(((next % count) + count) % count),
    [count],
  );

  useEffect(() => {
    if (paused || count <= 1) return;
    timer.current = setInterval(() => setIndex((i) => (i + 1) % count), AUTO_ADVANCE_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [paused, count]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="District highlights"
      className="relative bg-primary"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative h-[420px] w-full overflow-hidden sm:h-[460px] lg:h-[520px]">
        {slides.map((s, i) => (
          <div
            key={s.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              i === index ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <img src={s.image} alt={s.alt} className="h-full w-full object-cover" />
            <div
              className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/55 to-primary/20"
              aria-hidden
            />
            <div className="absolute inset-0 flex items-center">
              <div className="mx-auto w-full max-w-7xl px-4">
                <div className="max-w-2xl">
                  <p className="mb-3 inline-flex items-center rounded-sm bg-gold px-3 py-1 text-[12px] font-bold uppercase tracking-[0.14em] text-primary">
                    {s.kicker}
                  </p>
                  <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                    {s.title}
                  </h1>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                    {s.text}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {s.ctas.map((c) => (
                      <Button
                        key={c.label}
                        onClick={() => navigate(c.href)}
                        variant={c.style === "outline" ? "outline" : "default"}
                        className={cn(
                          c.style === "gold" && "bg-gold text-primary hover:bg-gold/90",
                          c.style === "outline" &&
                            "border-white/60 bg-white/10 text-white hover:bg-white hover:text-primary",
                        )}
                      >
                        {c.label}
                        {c.style === "gold" && <ArrowRight className="ml-1 h-4 w-4" />}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <button
        onClick={() => go(index - 1)}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/45"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={() => go(index + 1)}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/45"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((s, i) => (
          <button
            key={s.title}
            onClick={() => go(i)}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            className={cn(
              "h-2.5 rounded-full transition-all",
              i === index ? "w-7 bg-gold" : "w-2.5 bg-white/50 hover:bg-white/80",
            )}
          />
        ))}
      </div>
    </section>
  );
}
