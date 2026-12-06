"use client";

import { useState } from "react";
import { IMAGES } from "@/lib/images";
import { DISTRICT, SCHOOLS, FAST_FACTS, MISSION } from "@/lib/district";
import { useNews, useEvents, useLiveFeed, fmtDate, fmtDateShort } from "@/lib/api";
import { SectionHeading } from "@/components/site/page-hero";
import { HeroCarousel, type Slide } from "@/components/site/hero-carousel";
import { DistrictCrest } from "@/components/site/district-crest";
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
  Heart,
  MessageCircle,
  Share2,
  Smartphone,
  Apple,
  Play,
} from "lucide-react";

const SLIDES: Slide[] = [
  {
    image: IMAGES.heroDistrict,
    alt: "The original 1956 Cedar Grove Area High School building framed by mature trees",
    kicker: `Serving Cedar Grove since ${DISTRICT.established}`,
    title: DISTRICT.name,
    text: `${DISTRICT.websiteTagline} — educating 2,964 Eagles across four schools, every day.`,
    ctas: [
      { label: "Enroll a Student", href: "#/enrollment", style: "gold" },
      { label: "Family Portal", href: "#/parents", style: "outline" },
      { label: "District News", href: "#/news", style: "outline" },
    ],
  },
  {
    image: IMAGES.stadium,
    alt: "Eagle Stadium lit up for a Friday night football game",
    kicker: "Eagle Athletics",
    title: "Friday Nights at Eagle Stadium",
    text: "PIAA District 4 varsity action all year long — fall lights, winter gyms, and spring tracks. Tickets at the gate, season passes in the activities office.",
    ctas: [
      { label: "Athletics & Tickets", href: "#/athletics", style: "gold" },
      { label: "Team Schedules", href: "#/athletics#schedule", style: "outline" },
    ],
  },
  {
    image: IMAGES.graduation,
    alt: "Graduates in caps and gowns celebrating at commencement",
    kicker: "Class of 2026",
    title: "94.7% Graduation Rate",
    text: "Every Eagle, every path — college, career, military, or apprenticeship. Our counselors build a plan with each student starting in 8th grade.",
    ctas: [
      { label: "About Our District", href: "#/about", style: "gold" },
      { label: "Academics", href: "#/academics", style: "outline" },
    ],
  },
  {
    image: IMAGES.cteWorkshop,
    alt: "A student welding in the career and technical education workshop",
    kicker: "Career & Technical Education",
    title: "Learning That Works",
    text: "Welding, construction trades, health careers, robotics, and business — hands-on programs that end in certifications, not just credits.",
    ctas: [
      { label: "Explore Programs", href: "#/academics#programs", style: "gold" },
      { label: "Graduation Requirements", href: "#/academics#graduation", style: "outline" },
    ],
  },
  {
    image: IMAGES.kindergarten,
    alt: "A kindergarten classroom ready for the first day of school",
    kicker: "Now Enrolling",
    title: "K-5 Registration Opens January 12",
    text: "Willow Lane and Fox Meadow Elementary welcome the Class of 2039. Register early — building placement letters go out in March.",
    ctas: [
      { label: "Enroll a Student", href: "#/enrollment", style: "gold" },
      { label: "Our Schools", href: "#/schools", style: "outline" },
    ],
  },
];

const TESTIMONIALS = [
  {
    quote:
      "The teachers at Fox Meadow knew my daughter's name by the second day of kindergarten. Three years later, they still ask how her soccer season is going.",
    name: "Sarah Bedell",
    detail: "Parent of two · Fox Meadow & CGMS",
  },
  {
    quote:
      "The welding certifications I earned in the CTE shop paid for my associate degree. I came back to teach in the same bay where I started.",
    name: "Marcus Tate",
    detail: "CGAHS Class of 2017 · Construction Trades Instructor",
  },
  {
    quote:
      "From first reading flags to senior night on the gridiron, this district shows up for its kids. It is why our family moved here.",
    name: "The Ortiz Family",
    detail: "Willow Lane parents · Chestnut Township",
  },
];

const GALLERY_TILES = [
  { src: IMAGES.graduation, alt: "Graduates celebrating at commencement" },
  { src: IMAGES.science, alt: "Students working in the chemistry lab" },
  { src: IMAGES.music, alt: "Concert band performing on stage" },
  { src: IMAGES.stadium, alt: "Eagle Stadium under the Friday night lights" },
  { src: IMAGES.kindergarten, alt: "Kindergarten classroom during centers" },
  { src: IMAGES.cteWorkshop, alt: "Student welding in the CTE workshop" },
];

export function HomeView({ navigate }: { navigate: (to: string) => void }) {
  const { data: newsData, isLoading: newsLoading } = useNews({ limit: 7 });
  const { data: eventsData, isLoading: eventsLoading } = useEvents({ limit: 6 });
  const { data: feedData, isLoading: feedLoading } = useLiveFeed();
  const [feedCount, setFeedCount] = useState(8);

  const articles = newsData?.articles ?? [];
  const featured = articles[0];
  const secondary = articles.slice(1, 3);
  const headlines = articles.slice(3);

  const events = eventsData?.events ?? [];
  const posts = feedData?.posts ?? [];
  const visiblePosts = posts.slice(0, feedCount);

  return (
    <>
      {/* ---------- Hero carousel ---------- */}
      <HeroCarousel slides={SLIDES} navigate={navigate} />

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
              <a
                key={s.slug}
                href={s.site}
                className="group block h-full"
                aria-label={`Visit the ${s.name} website`}
              >
              <Card
                className="group h-full overflow-hidden pt-0 transition hover:shadow-lg"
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
              </a>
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
                  { icon: Bus, label: "Bus Routes", href: "#/transportation" },
                  { icon: MenuIcon, label: "Cafeteria Menus", href: "#/nutrition" },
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
                <button onClick={() => navigate("#/transportation")} className="font-semibold text-primary hover:underline">
                  Transportation info
                </button>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Live Feed ---------- */}
        <section id="live-feed" aria-labelledby="feed-heading" className="scroll-mt-32">
          <SectionHeading
            kicker="What&rsquo;s Happening Around the District"
            title="Live Feed"
            action={
              <Button variant="link" onClick={() => navigate("#/news")} className="text-primary">
                More stories <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            }
          />
          {feedLoading ? (
            <div className="grid gap-5 sm:grid-cols-2">
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                {visiblePosts.map((p) => (
                  <article
                    key={p.id}
                    className="flex flex-col rounded-md border border-border bg-card shadow-sm transition hover:shadow-md"
                  >
                    <header className="flex items-center gap-3 border-b border-border/60 px-4 py-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary">
                        <DistrictCrest className="h-7 w-7" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[13.5px] font-bold text-primary">{p.author}</p>
                        <p className="text-[11.5px] text-muted-foreground">{p.time}</p>
                      </div>
                    </header>
                    <div className="flex-1 px-4 py-3">
                      <p className="text-[13.5px] leading-relaxed text-foreground/85">{p.text}</p>
                    </div>
                    {p.image && (
                      <img src={p.image} alt="" className="h-52 w-full border-y border-border/60 object-cover" />
                    )}
                    <footer className="flex items-center gap-5 px-4 py-2.5 text-[12px] font-medium text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Heart className="h-3.5 w-3.5 text-gold" /> {p.likes}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MessageCircle className="h-3.5 w-3.5" /> {p.comments}
                      </span>
                      <span className="ml-auto inline-flex items-center gap-1.5">
                        <Share2 className="h-3.5 w-3.5" /> Share
                      </span>
                    </footer>
                  </article>
                ))}
              </div>
              {feedCount < posts.length && (
                <div className="mt-6 text-center">
                  <Button variant="outline" onClick={() => setFeedCount(posts.length)}>
                    Load More Posts <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Around the District gallery strip ---------- */}
        <section aria-labelledby="gallery-heading">
          <SectionHeading
            kicker="Photo Gallery"
            title="Around the District"
            action={
              <Button variant="outline" onClick={() => navigate("#/gallery")}>
                View Full Gallery <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            }
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {GALLERY_TILES.map((t) => (
              <button
                key={t.src}
                onClick={() => navigate("#/gallery")}
                className="group relative h-32 overflow-hidden rounded-md border border-border sm:h-40"
                aria-label={`Open the photo gallery — ${t.alt}`}
              >
                <img
                  src={t.src}
                  alt={t.alt}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-primary/0 transition group-hover:bg-primary/25" aria-hidden />
              </button>
            ))}
          </div>
        </section>

        {/* ---------- Voices of Cedar Grove ---------- */}
        <section className="mt-14" aria-labelledby="voices-heading">
          <SectionHeading kicker="Voices of Cedar Grove" title="What Our Community Says" />
          <div className="grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                className="flex flex-col rounded-md border border-border bg-card p-5 shadow-sm"
              >
                <blockquote className="flex-1 text-[13.5px] leading-relaxed text-foreground/85">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 border-t border-border pt-3">
                  <p className="text-[13px] font-bold text-primary">{t.name}</p>
                  <p className="text-[11.5px] text-muted-foreground">{t.detail}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>

      {/* ---------- Mobile app band ---------- */}
      <section className="bg-primary text-primary-foreground" aria-label="District mobile app">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-8 md:flex-row md:justify-between">
          <div className="flex items-center gap-4 text-center md:text-left">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white/10 sm:flex">
              <Smartphone className="h-7 w-7 text-gold" aria-hidden />
            </span>
            <div>
              <p className="font-display text-lg font-bold sm:text-xl">
                Take Cedar Grove with you — the CGASD mobile app
              </p>
              <p className="mt-1 text-[13px] text-primary-foreground/75">
                Push alerts for delays and closings, live cafeteria menus, grade updates, and every
                athletic schedule in one place.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <span className="flex items-center gap-2 rounded-md border border-white/30 bg-white px-4 py-2 text-primary shadow-sm">
              <Apple className="h-5 w-5" aria-hidden />
              <span className="text-left leading-tight">
                <span className="block text-[9px] font-medium uppercase tracking-wide">Download on the</span>
                <span className="block text-[13px] font-bold">App Store</span>
              </span>
            </span>
            <span className="flex items-center gap-2 rounded-md border border-white/30 bg-black px-4 py-2 text-white shadow-sm">
              <Play className="h-5 w-5 text-gold" aria-hidden />
              <span className="text-left leading-tight">
                <span className="block text-[9px] font-medium uppercase tracking-wide">Get it on</span>
                <span className="block text-[13px] font-bold">Google Play</span>
              </span>
            </span>
          </div>
        </div>
      </section>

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
