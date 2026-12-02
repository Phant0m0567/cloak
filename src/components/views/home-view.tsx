"use client";

import { IMAGES } from "@/lib/images";
import { DISTRICT, SCHOOLS, FAST_FACTS, MISSION } from "@/lib/district";
import { useNews, useEvents, fmtDate, fmtDateShort } from "@/lib/api";
import { SectionHeading } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  Bus,
  Building2,
  GraduationCap,
  Trophy,
  Menu as MenuIcon,
} from "lucide-react";

export function HomeView({ navigate }: { navigate: (to: string) => void }) {
  const { data: newsData, isLoading: newsLoading } = useNews({ limit: 7 });
  const { data: eventsData, isLoading: eventsLoading } = useEvents({ limit: 6 });

  const articles = newsData?.articles ?? [];
  const featured = articles[0];
  const secondary = articles.slice(1, 3);
  const headlines = articles.slice(3);

  const events = eventsData?.events ?? [];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative">
        <img
          src={IMAGES.heroDistrict}
          alt="The original 1956 Cedar Grove Area High School building framed by mature trees"
          className="h-[380px] w-full object-cover sm:h-[440px] lg:h-[500px]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/55 to-primary/20" aria-hidden />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-4">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-sm bg-gold px-3 py-1 text-[12px] font-bold uppercase tracking-[0.14em] text-primary">
                Serving Cedar Grove since {DISTRICT.established}
              </p>
              <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                {DISTRICT.name}
              </h1>
              <p className="mt-3 font-display text-lg italic text-gold">{DISTRICT.motto}</p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                {DISTRICT.websiteTagline} — educating 2,964 Eagles across four schools, every day.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  onClick={() => navigate("#/enrollment")}
                  className="bg-gold text-primary hover:bg-gold/90"
                >
                  Enroll a Student <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
                <Button
                  onClick={() => navigate("#/parents")}
                  variant="outline"
                  className="border-white/60 bg-white/10 text-white hover:bg-white hover:text-primary"
                >
                  Family Portal
                </Button>
                <Button
                  onClick={() => navigate("#/news")}
                  variant="outline"
                  className="border-white/60 bg-transparent text-white hover:bg-white/15 hover:text-white"
                >
                  District News
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Fast facts strip ---------- */}
      <section className="bg-primary text-primary-foreground" aria-label="District fast facts">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/15 px-4 sm:grid-cols-3 lg:grid-cols-6">
          {FAST_FACTS.map((f) => (
            <div key={f.label} className="px-3 py-5 text-center sm:px-4">
              <p className="font-display text-2xl font-bold text-gold sm:text-3xl">{f.value}</p>
              <p className="mt-0.5 text-[12px] font-semibold uppercase tracking-wide text-white">
                {f.label}
              </p>
              <p className="mt-0.5 text-[10.5px] text-white/60">{f.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Main content ---------- */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* Superintendent welcome */}
        <section className="grid gap-8 lg:grid-cols-5" aria-labelledby="welcome-heading">
          <div className="lg:col-span-3">
            <SectionHeading kicker="A Message From" title="Our Superintendent" />
            <div className="space-y-4 text-[15px] leading-relaxed text-foreground/85">
              <p>
                Dear Cedar Grove Families and Community Members,
              </p>
              <p>
                It is my privilege to welcome you to the Cedar Grove Area School District. For nearly
                seventy years, this community has held one belief above all others:{" "}
                <strong className="text-primary">every student should be known, challenged, and cared for</strong>.
                From the first day of kindergarten at Willow Lane or Fox Meadow, through the middle
                years at CGMS, and across the stage at Eagle Stadium each May, our teachers, coaches,
                and staff live that belief every single day.
              </p>
              <p>
                Whether you are a new family exploring enrollment, a resident following the work of
                our Board, or a longtime Eagle checking on Friday night&rsquo;s score, this website is
                built for you. If there is ever anything our district can do better, my door — and my
                inbox — are open.
              </p>
              <p className="font-display text-lg font-semibold text-primary">
                Dr. Alan Whitfield
              </p>
              <p className="text-sm text-muted-foreground">
                Superintendent of Schools · {DISTRICT.phone} · awhitfield@cgasd.org
              </p>
            </div>
          </div>
          <div className="lg:col-span-2">
            <figure className="overflow-hidden rounded-md border border-border shadow-sm">
              <img
                src={IMAGES.superintendent}
                alt="Portrait of Superintendent Dr. Alan Whitfield"
                className="aspect-[4/3] w-full object-cover object-top"
              />
              <figcaption className="bg-secondary px-4 py-3 text-xs text-muted-foreground">
                Dr. Whitfield, superintendent since 2020, will retire at the conclusion of the
                2026-27 school year.{" "}
                <button onClick={() => navigate("#/news/superintendent-announces-retirement")} className="font-semibold text-primary hover:underline">
                  Read the announcement
                </button>
              </figcaption>
            </figure>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* Our schools */}
        <section aria-labelledby="schools-heading">
          <SectionHeading
            kicker="Where Eagles Learn"
            title="Our Four Schools"
            action={
              <Button variant="outline" onClick={() => navigate("#/schools")}>
                All Schools <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SCHOOLS.map((s) => (
              <Card
                key={s.slug}
                className="group cursor-pointer overflow-hidden pt-0 transition hover:shadow-lg"
                onClick={() => navigate(`#/schools/${s.slug}`)}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={s.image}
                    alt={`${s.name} building`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-sm bg-primary px-2 py-1 text-[11px] font-bold text-white">
                    {s.grades}
                  </span>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-display text-[17px] font-bold leading-snug text-primary group-hover:underline">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{s.blurb}</p>
                  <p className="mt-3 flex items-center gap-2 text-[12px] font-medium text-foreground/70">
                    <MapPin className="h-3.5 w-3.5 text-gold" /> {s.address.split(",")[0]}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* News + Events two-column */}
        <section className="grid gap-10 lg:grid-cols-8" aria-labelledby="news-heading">
          <div className="min-w-0 lg:col-span-5">
            <SectionHeading
              kicker="Latest Headlines"
              title="District News"
              action={
                <Button variant="link" onClick={() => navigate("#/news")} className="text-primary">
                  View all news <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              }
            />
            {newsLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
            ) : (
              featured && (
                <div className="space-y-5">
                  {/* Lead story */}
                  <Card
                    className="group cursor-pointer overflow-hidden pt-0 hover:shadow-lg"
                    onClick={() => navigate(`#/news/${featured.slug}`)}
                  >
                    <img src={featured.image} alt="" className="h-56 w-full object-cover" />
                    <CardContent className="p-5">
                      <Badge className="bg-gold/90 text-primary hover:bg-gold">{featured.category}</Badge>
                      <h3 className="mt-2 font-display text-xl font-bold leading-snug text-primary group-hover:underline sm:text-2xl">
                        {featured.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {fmtDate(featured.date)} · {featured.author}
                      </p>
                      <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-foreground/80">
                        {featured.excerpt}
                      </p>
                    </CardContent>
                  </Card>
                  {/* Secondary stories */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {secondary.map((a) => (
                      <Card
                        key={a.id}
                        className="group cursor-pointer overflow-hidden pt-0 hover:shadow-md"
                        onClick={() => navigate(`#/news/${a.slug}`)}
                      >
                        <img src={a.image} alt="" className="h-32 w-full object-cover" />
                        <CardContent className="p-4">
                          <p className="text-[11px] font-bold uppercase tracking-wide text-gold">
                            {a.category}
                          </p>
                          <h4 className="mt-1 line-clamp-3 font-display text-[15px] font-bold leading-snug text-primary group-hover:underline">
                            {a.title}
                          </h4>
                          <p className="mt-1 text-[11px] text-muted-foreground">{fmtDate(a.date)}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  {/* Headline list */}
                  <ul className="divide-y divide-border rounded-md border border-border bg-card">
                    {headlines.map((a) => (
                      <li key={a.id}>
                        <button
                          onClick={() => navigate(`#/news/${a.slug}`)}
                          className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-secondary/60"
                        >
                          <span className="text-[12px] font-semibold text-primary">
                            {fmtDateShort(a.date)}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[13.5px] font-medium">
                            {a.title}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            )}
          </div>

          {/* Events sidebar */}
          <div className="lg:col-span-3">
            <SectionHeading
              kicker="Mark Your Calendar"
              title="Upcoming Events"
              action={
                <Button variant="link" onClick={() => navigate("#/calendar")} className="text-primary">
                  Full calendar
                </Button>
              }
            />
            {eventsLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-16 w-full" />
              </div>
            ) : (
              <ul className="space-y-3">
                {events.map((e) => {
                  const d = new Date(e.date);
                  return (
                    <li key={e.id}>
                      <div className="flex gap-3 rounded-md border border-border bg-card p-3 transition hover:border-gold/60 hover:shadow-sm">
                        <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-sm bg-primary text-primary-foreground">
                          <span className="text-[10px] font-bold uppercase tracking-wide text-gold">
                            {d.toLocaleDateString("en-US", { month: "short" })}
                          </span>
                          <span className="font-display text-xl font-bold leading-none">
                            {d.getDate()}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-semibold leading-snug text-primary">
                            {e.title}
                          </p>
                          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11.5px] text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <Clock3 className="h-3 w-3" /> {e.time}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3 w-3" /> {e.building}
                            </span>
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Quick access */}
            <div className="mt-8 rounded-md border border-border bg-secondary/50 p-4">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-primary">
                Quick Access
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  { icon: Bus, label: "Bus Routes", href: "#/parents" },
                  { icon: MenuIcon, label: "Menus", href: "#/parents" },
                  { icon: Users, label: "Staff Directory", href: "#/staff" },
                  { icon: GraduationCap, label: "Enrollment", href: "#/enrollment" },
                  { icon: Trophy, label: "Athletics", href: "#/athletics" },
                  { icon: Building2, label: "School Board", href: "#/board" },
                ].map(({ icon: Icon, label, href }) => (
                  <button
                    key={label}
                    onClick={() => navigate(href)}
                    className="flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-2.5 text-[12.5px] font-semibold text-foreground/80 transition hover:border-gold hover:text-primary"
                  >
                    <Icon className="h-4 w-4 text-gold" /> {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-md border border-border">
              <img
                src={IMAGES.buses}
                alt="District school buses lined up at the transportation center at dawn"
                className="h-32 w-full object-cover"
              />
              <div className="bg-card px-3 py-2 text-[11.5px] text-muted-foreground">
                48 daily routes serve 142 square miles.{" "}
                <button onClick={() => navigate("#/parents")} className="font-semibold text-primary hover:underline">
                  Transportation info
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ---------- Mission band ---------- */}
      <section className="bg-secondary/60 py-12">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <CalendarDays className="mx-auto h-6 w-6 text-gold" aria-hidden />
          <p className="mt-4 font-display text-xl italic leading-relaxed text-primary sm:text-2xl">
            &ldquo;{MISSION.mission}&rdquo;
          </p>
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Adopted by the Board of School Directors · June 2021
          </p>
          <Button onClick={() => navigate("#/about")} variant="outline" className="mt-6">
            About Our District <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
      </section>
    </>
  );
}
