"use client";

import { useEffect, useState } from "react";
import { useAnnouncements, type Announcement } from "@/lib/api";
import { Megaphone } from "lucide-react";

export function AnnouncementTicker({ navigate }: { navigate: (to: string) => void }) {
  const { data } = useAnnouncements();
  const items: Announcement[] = data?.announcements ?? [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (items.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % items.length), 7000);
    return () => clearInterval(t);
  }, [items.length]);

  if (items.length === 0) return null;
  const current = items[index % items.length];

  return (
    <div className="bg-gold/15 border-b border-gold/40">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 text-sm">
        <span className="hidden shrink-0 items-center gap-1.5 rounded-sm bg-primary px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground sm:flex">
          <Megaphone className="h-3 w-3" aria-hidden />
          Announcements
        </span>
        <button
          key={current.id}
          onClick={() => current.href && navigate(current.href)}
          className="min-w-0 flex-1 truncate text-left text-foreground/90 hover:text-primary"
          title={current.text}
        >
          {current.text}
          {current.href && <span className="ml-2 text-xs font-semibold text-primary">Read more &rarr;</span>}
        </button>
        <div className="flex shrink-0 items-center gap-1" aria-hidden>
          {items.map((a, i) => (
            <button
              key={a.id}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === index % items.length ? "w-4 bg-primary" : "w-1.5 bg-primary/30"
              }`}
              aria-label={`Announcement ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
