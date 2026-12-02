"use client";

import { useMemo, useState } from "react";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { IMAGES } from "@/lib/images";
import { useEvents, type EventItem } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarDays, Clock3, MapPin, Printer } from "lucide-react";

const CATEGORIES = [
  "All",
  "District",
  "Academic",
  "Athletics",
  "Arts",
  "School Board",
  "Community",
  "Enrollment",
] as const;

type Category = (typeof CATEGORIES)[number];

export default function CalendarView({ navigate }: { navigate: (to: string) => void }) {
  const { data, isLoading, isError } = useEvents();
  const [active, setActive] = useState<Category>("All");

  const events = data?.events ?? [];

  /* Counts per category (client-side, over the full event list) */
  const counts = useMemo(() => {
    const c = new Map<string, number>([["All", events.length]]);
    for (const e of events) c.set(e.category, (c.get(e.category) ?? 0) + 1);
    return c;
  }, [events]);

  /* Filter + group by month label, e.g. "December 2025" */
  const groups = useMemo(() => {
    const list = (active === "All" ? events : events.filter((e) => e.category === active))
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date));
    const map = new Map<string, EventItem[]>();
    for (const e of list) {
      const label = new Date(e.date).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
      const bucket = map.get(label);
      if (bucket) bucket.push(e);
      else map.set(label, [e]);
    }
    return Array.from(map.entries());
  }, [active, events]);

  return (
    <>
      <PageHero
        image={IMAGES.theater}
        alt="The stage of the Cedar Grove Area High School auditorium, home of many district events"
        title="District Calendar"
        subtitle="Board meetings, concerts, conferences, and milestone dates for the 2026-27 school year"
        crumbs={[
          { label: "Home", href: "#/" },
          { label: "Calendar" },
        ]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 lg:py-12">
        {/* ---------- Note card ---------- */}
        <section
          aria-label="Calendar notes"
          className="mb-8 flex gap-3 rounded-md border border-border bg-secondary/50 p-5"
        >
          <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
          <div className="text-[13.5px] leading-relaxed text-foreground/80">
            <p>
              This calendar is maintained by the superintendent&rsquo;s office. Athletic contest
              times are subject to change — confirm with the athletics office. Emergency make-up
              days follow Policy 830.
            </p>
            <p className="mt-2 flex flex-wrap items-center gap-x-1.5">
              <Printer className="h-3.5 w-3.5 text-gold" aria-hidden />
              A printable version of the 2026-27 calendar is available through the{" "}
              <button
                onClick={() => navigate("#/parents")}
                className="font-semibold text-primary underline underline-offset-2 hover:text-gold"
              >
                Family Portal
              </button>
              .
            </p>
          </div>
        </section>

        {/* ---------- Category filter chips (with per-category counts) ---------- */}
        <section aria-label="Filter events by category" className="mb-9">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Event categories">
            {CATEGORIES.map((cat) => {
              const selected = active === cat;
              const n = counts.get(cat) ?? 0;
              return (
                <Button
                  key={cat}
                  size="sm"
                  variant={selected ? "default" : "outline"}
                  aria-pressed={selected}
                  onClick={() => setActive(cat)}
                  className={
                    selected
                      ? "bg-primary text-white hover:bg-primary/90"
                      : "border-border bg-card text-foreground/70 hover:border-gold hover:text-primary"
                  }
                >
                  {cat}
                  <span
                    className={
                      selected
                        ? "ml-1 text-[11px] font-bold text-white/70"
                        : "ml-1 text-[11px] font-bold text-muted-foreground"
                    }
                  >
                    {n}
                  </span>
                </Button>
              );
            })}
          </div>
        </section>

        {/* ---------- Grouped event list ---------- */}
        <section aria-label="District events by month">
          {isLoading ? (
            <div className="space-y-3" aria-live="polite" aria-label="Loading calendar">
              <Skeleton className="h-20 w-full rounded-md" />
              <Skeleton className="h-20 w-full rounded-md" />
              <Skeleton className="h-20 w-full rounded-md" />
              <Skeleton className="h-20 w-full rounded-md" />
              <Skeleton className="h-20 w-full rounded-md" />
            </div>
          ) : isError ? (
            <p className="rounded-md border border-border bg-card px-5 py-8 text-center text-[14px] text-muted-foreground">
              The district calendar is temporarily unavailable. Please refresh the page or try
              again in a few minutes.
            </p>
          ) : groups.length === 0 ? (
            <p className="rounded-md border border-border bg-card px-5 py-8 text-center text-[14px] text-muted-foreground">
              {active === "All"
                ? "No upcoming events are posted at this time. Please check back soon."
                : `No ${active} events are currently listed for the 2026-27 school year. Choose another category or check back later.`}
            </p>
          ) : (
            <div className="space-y-10">
              {groups.map(([monthLabel, monthEvents]) => (
                <div key={monthLabel}>
                  <SectionHeading
                    title={monthLabel}
                    action={
                      <span className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                        {monthEvents.length} {monthEvents.length === 1 ? "event" : "events"}
                      </span>
                    }
                  />
                  <ul className="space-y-3">
                    {monthEvents.map((e) => {
                      const d = new Date(e.date);
                      return (
                        <li key={e.id}>
                          <article className="flex gap-4 rounded-md border border-border bg-card p-4 transition hover:border-gold/60 hover:shadow-sm">
                            <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-sm bg-primary text-primary-foreground">
                              <span className="text-[10px] font-bold uppercase tracking-wide text-gold">
                                {d.toLocaleDateString("en-US", { month: "short" })}
                              </span>
                              <span className="font-display text-xl font-bold leading-none">
                                {d.getDate()}
                              </span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <h3 className="text-[14.5px] font-semibold leading-snug text-primary">
                                {e.title}
                              </h3>
                              <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                                {e.description}
                              </p>
                              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-muted-foreground">
                                <span className="inline-flex items-center gap-1">
                                  <Clock3 className="h-3 w-3" aria-hidden /> {e.time}
                                </span>
                                <span className="inline-flex items-center gap-1">
                                  <MapPin className="h-3 w-3" aria-hidden /> {e.building}
                                </span>
                                <Badge
                                  variant="outline"
                                  className="border-gold/70 bg-gold/10 text-[11px] font-semibold text-primary"
                                >
                                  {e.category}
                                </Badge>
                              </p>
                            </div>
                          </article>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
