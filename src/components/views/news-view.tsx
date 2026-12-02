"use client";

import { useState } from "react";
import { IMAGES } from "@/lib/images";
import { useNews, fmtDate } from "@/lib/api";
import { PageHero, SectionHeading, GoldRule } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Mail, Newspaper } from "lucide-react";

/* ------------------------------------------------------------------ */
/* District news listing — #/news                                      */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  "All",
  "District",
  "Schools",
  "Academics",
  "Athletics",
  "Arts",
  "Community",
  "School Board",
] as const;

export default function NewsView({ navigate }: { navigate: (to: string) => void }) {
  const [category, setCategory] = useState<string>("All");
  const { data, isLoading } = useNews();

  const articles = data?.articles ?? [];
  const filtered =
    category === "All" ? articles : articles.filter((a) => a.category === category);

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <PageHero
        image={IMAGES.graduation}
        alt="Cedar Grove Area High School graduates celebrating at commencement"
        title="District News"
        subtitle="Announcements, recognitions, and stories from across the district"
        crumbs={[{ label: "Home", href: "#/" }, { label: "District News" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Category filter ---------- */}
        <section aria-label="Filter news by category">
          <SectionHeading kicker="The Latest From CGASD" title="News & Announcements" />
          <div className="flex flex-wrap gap-2" role="group" aria-label="News category filters">
            {CATEGORIES.map((c) => {
              const selected = category === c;
              return (
                <Button
                  key={c}
                  variant={selected ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCategory(c)}
                  aria-pressed={selected}
                  className={
                    selected
                      ? "bg-primary text-white hover:bg-primary/90"
                      : "border-border bg-card text-foreground/80 hover:border-gold hover:text-primary"
                  }
                >
                  {c}
                </Button>
              );
            })}
          </div>
        </section>

        {/* ---------- Article list ---------- */}
        <section aria-label="News articles" className="mt-8">
          {isLoading ? (
            <div className="space-y-6">
              <Skeleton className="h-72 w-full" />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-64 w-full" />
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-md border border-border bg-secondary/50 px-6 py-12 text-center">
              <Newspaper className="mx-auto h-8 w-8 text-gold" aria-hidden />
              <p className="mt-3 font-display text-lg font-bold text-primary">
                No articles in this category right now
              </p>
              <p className="mt-1 text-[13.5px] text-muted-foreground">
                Try another category, or check back soon — new stories are posted weekly.
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Lead story */}
              {lead && (
                <Card
                  className="group cursor-pointer overflow-hidden pt-0 transition hover:shadow-lg"
                  onClick={() => navigate(`#/news/${lead.slug}`)}
                >
                  <div className="grid lg:grid-cols-2">
                    <div className="relative overflow-hidden">
                      <img
                        src={lead.image}
                        alt={`Photo accompanying the article "${lead.title}"`}
                        className="h-64 w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-sm bg-gold px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary">
                        Featured Story
                      </span>
                    </div>
                    <CardContent className="flex flex-col justify-center p-6 lg:p-8">
                      <Badge className="bg-gold/90 text-primary hover:bg-gold">{lead.category}</Badge>
                      <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-primary group-hover:underline">
                        {lead.title}
                      </h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {fmtDate(lead.date)} · {lead.author}
                      </p>
                      <p className="mt-3 text-[14px] leading-relaxed text-foreground/80">
                        {lead.excerpt}
                      </p>
                      <p className="mt-4 text-[13px] font-semibold text-primary">
                        Read the full story
                      </p>
                    </CardContent>
                  </div>
                </Card>
              )}

              {/* Remaining stories */}
              {rest.length > 0 && (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((a) => (
                    <Card
                      key={a.id}
                      className="group cursor-pointer overflow-hidden pt-0 transition hover:shadow-md"
                      onClick={() => navigate(`#/news/${a.slug}`)}
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={a.image}
                          alt={`Photo accompanying the article "${a.title}"`}
                          className="h-40 w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      </div>
                      <CardContent className="p-4">
                        <Badge variant="secondary" className="bg-secondary text-primary">
                          {a.category}
                        </Badge>
                        <h3 className="mt-2 line-clamp-3 font-display text-[16px] font-bold leading-snug text-primary group-hover:underline">
                          {a.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-foreground/75">
                          {a.excerpt}
                        </p>
                        <p className="mt-2 text-[11.5px] text-muted-foreground">{fmtDate(a.date)}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* ---------- Stay informed band ---------- */}
      <section className="bg-primary py-10 text-primary-foreground" aria-labelledby="stay-informed">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 lg:grid-cols-[auto_1fr_auto]">
          <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-gold text-primary">
            <Mail className="h-6 w-6" aria-hidden />
          </div>
          <div id="stay-informed">
            <p className="font-display text-xl font-bold text-white">Stay Informed</p>
            <p className="mt-1 max-w-2xl text-[14px] leading-relaxed text-white/80">
              Families can follow grades, assignments, and district messages year-round in the
              Family Portal, and subscribe to the monthly Eagle Newsletter for board recaps,
              building news, and event reminders delivered by email.
            </p>
          </div>
          <Button
            onClick={() => navigate("#/parents")}
            className="bg-gold text-primary hover:bg-gold/90"
          >
            Visit the Family Portal
          </Button>
        </div>
        <div className="mx-auto max-w-7xl px-4 pt-6">
          <GoldRule />
        </div>
      </section>
    </>
  );
}
