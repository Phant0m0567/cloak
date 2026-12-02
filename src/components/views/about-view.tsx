"use client";

import { IMAGES } from "@/lib/images";
import {
  DISTRICT,
  DISTRICT_HISTORY,
  EMPLOYMENT,
  FAST_FACTS,
  LEADERSHIP,
  MISSION,
} from "@/lib/district";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Handshake,
  HeartHandshake,
  PiggyBank,
  Target,
  Users,
} from "lucide-react";

const VALUE_ICONS = [HeartHandshake, Target, PiggyBank, Handshake] as const;

const HIGHLIGHT_STATS = [
  { icon: Users, value: "2,964", label: "Enrollment", note: "2026-27 October headcount" },
  { icon: Building2, value: "4", label: "Schools", note: "Two elementary, one middle, one high" },
  { icon: GraduationCap, value: "94.7%", label: "Graduation rate", note: "Class of 2026" },
];

function initials(name: string): string {
  const clean = name.replace(/^Dr\.\s+/, "");
  const parts = clean.split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

export function AboutView({ navigate }: { navigate: (to: string) => void }) {
  const superintendent = LEADERSHIP[0];
  const cabinet = LEADERSHIP.slice(1);

  return (
    <>
      <PageHero
        title="About Our District"
        subtitle="Serving the Borough of Cedar Grove and the Townships of Chestnut, Fox, and Willow since 1956"
        image={IMAGES.adminBuilding}
        alt="The stone-columned administration building at 401 Orchard Street, Cedar Grove"
        crumbs={[{ label: "Home", href: "#/" }, { label: "About Our District" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Introduction ---------- */}
        <section aria-label="About the district">
          <SectionHeading kicker="Who We Are" title="A Rural District With Big-City Opportunity" />
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-4 text-[15px] leading-relaxed text-foreground/85 lg:col-span-2">
              <p>
                Cedar Grove Area School District spans 142 square miles of rolling Susquehanna
                valley in north-central Pennsylvania, making it the largest district by area in its
                county. Four communities share its borders — the Borough of Cedar Grove and the
                rural Townships of Chestnut, Fox, and Willow — home to roughly 11,200 residents,
                many of whose families have attended Cedar Grove schools for three or four
                generations. Where the district&rsquo;s boundaries end, cornfields and state game
                lands begin; the nearest commercial center is a thirty-minute drive along the
                county&rsquo;s two-lane roads.
              </p>
              <p>
                Today the district educates <strong className="text-primary">2,964 students</strong>{" "}
                across four schools with the support of approximately{" "}
                <strong className="text-primary">312 employees</strong>. Class sizes remain
                deliberately modest — an average of 21 students per elementary section, 23 at the
                middle school, and 24 in core high school courses — because knowing every child by
                name is a point of institutional pride, not a slogan. Each morning, 48 bus routes
                thread the district&rsquo;s country roads, collecting Eagles from farm driveways,
                village sidewalks, and the Borough&rsquo;s historic grid.
              </p>
              <p>
                Cedar Grove&rsquo;s schools anchor community life. Friday night football at Eagle
                Stadium, the high school&rsquo;s nationally recognized marching band, and Fox
                Meadow&rsquo;s annual Harvest Day draw generations of alumni back through classroom
                doors. Our motto — <em>{DISTRICT.motto}</em> — reflects both the district&rsquo;s
                agricultural heritage and its steady investment in the future, from the 1:1
                Chromebook initiative to the STEM wing now rising at the middle school.
              </p>
            </div>
            <figure className="overflow-hidden rounded-md border border-border shadow-sm">
              <img
                src={IMAGES.townAerial}
                alt="Aerial view of the Borough of Cedar Grove surrounded by township farmland"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="bg-secondary px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                The Borough of Cedar Grove and surrounding townships — 142 square miles, one
                community.
              </figcaption>
            </figure>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {HIGHLIGHT_STATS.map(({ icon: Icon, value, label, note }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-md border border-border bg-card p-5"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-primary">
                  <Icon className="h-6 w-6 text-gold" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-2xl font-bold leading-none text-primary">
                    {value}
                  </p>
                  <p className="mt-1.5 text-[12px] font-bold uppercase tracking-wide text-foreground/80">
                    {label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">{note}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Mission & Vision ---------- */}
        <section id="mission" aria-label="District mission, vision, and core values">
          <SectionHeading kicker="What Guides Us" title="Mission, Vision & Values" />
          <div className="grid gap-5 md:grid-cols-2">
            <Card className="border-t-4 border-t-gold">
              <CardContent>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Our Mission</p>
                <p className="mt-3 font-display text-[17px] leading-relaxed text-primary">
                  &ldquo;{MISSION.mission}&rdquo;
                </p>
              </CardContent>
            </Card>
            <Card className="border-t-4 border-t-gold">
              <CardContent>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Our Vision</p>
                <p className="mt-3 font-display text-[17px] leading-relaxed text-primary">
                  &ldquo;{MISSION.vision}&rdquo;
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MISSION.values.map((v, i) => {
              const Icon = VALUE_ICONS[i] ?? HeartHandshake;
              return (
                <div
                  key={v.name}
                  className="rounded-md border border-border bg-secondary/40 p-5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary">
                    <Icon className="h-5 w-5 text-gold" aria-hidden />
                  </span>
                  <h3 className="mt-3 font-display text-[15px] font-bold text-primary">{v.name}</h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/80">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Leadership ---------- */}
        <section id="leadership" aria-label="District leadership">
          <SectionHeading kicker="Who We Are" title="District Leadership" />
          {superintendent && (
            <Card className="overflow-hidden pt-0 md:grid md:grid-cols-5 md:gap-0">
              <div className="relative md:col-span-2">
                {superintendent.photo ? (
                  <img
                    src={superintendent.photo}
                    alt={`Portrait of ${superintendent.name}, ${superintendent.title}`}
                    className="aspect-[4/3] w-full object-cover object-top md:absolute md:inset-0 md:h-full"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center bg-secondary/60 md:absolute md:inset-0 md:aspect-auto">
                    <span
                      className="flex h-24 w-24 items-center justify-center rounded-full bg-primary font-display text-3xl font-bold text-gold"
                      aria-label={`Initials of ${superintendent.name}`}
                    >
                      {initials(superintendent.name)}
                    </span>
                  </div>
                )}
              </div>
              <CardContent className="p-6 md:col-span-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                  {superintendent.title}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-primary">
                  {superintendent.name}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-foreground/85">
                  {superintendent.bio}
                </p>
              </CardContent>
            </Card>
          )}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cabinet.map((l) => (
              <Card key={l.name} className="overflow-hidden pt-0">
                {l.photo ? (
                  <img
                    src={l.photo}
                    alt={`Portrait of ${l.name}, ${l.title}`}
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center bg-secondary/60">
                    <span
                      className="flex h-24 w-24 items-center justify-center rounded-full bg-primary font-display text-3xl font-bold text-gold"
                      aria-label={`Initials of ${l.name}`}
                    >
                      {initials(l.name)}
                    </span>
                  </div>
                )}
                <CardContent className="p-4">
                  <h3 className="font-display text-[16px] font-bold leading-snug text-primary">
                    {l.name}
                  </h3>
                  <p className="mt-0.5 text-[12px] font-semibold text-gold">{l.title}</p>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-foreground/80">{l.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- History ---------- */}
        <section id="history" className="grid gap-10 lg:grid-cols-3" aria-label="District history">
          <div className="lg:col-span-2">
            <SectionHeading kicker="Our Story" title="District History" />
            <ol className="relative space-y-8 border-l-2 border-gold/50 pl-8">
              {DISTRICT_HISTORY.map((h) => (
                <li key={h.year} className="relative">
                  <span
                    className="absolute -left-[38px] top-1 h-3.5 w-3.5 rounded-full border-2 border-gold bg-primary"
                    aria-hidden
                  />
                  <span className="inline-block rounded-sm bg-gold px-2.5 py-1 font-display text-[13px] font-bold text-primary">
                    {h.year}
                  </span>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-foreground/85">{h.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <figure className="overflow-hidden rounded-md border border-border shadow-sm lg:self-start">
            <img
              src={IMAGES.buses}
              alt="District school buses lined up at the transportation center at dawn"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="bg-secondary px-4 py-3 text-xs leading-relaxed text-muted-foreground">
              Six decades of consolidation, construction, and renovation have kept four schools
              within a ten-minute bus ride of every doorstep.
            </figcaption>
          </figure>
        </section>
      </div>

      {/* ---------- Fast facts ---------- */}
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

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Employment ---------- */}
        <section id="employment" aria-label="Employment opportunities">
          <SectionHeading
            kicker="Join Our Team"
            title="Employment Opportunities"
            action={
              <Button onClick={() => navigate("#/contact")}>
                Contact HR <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            }
          />
          <p className="max-w-3xl text-[15px] leading-relaxed text-foreground/85">
            {EMPLOYMENT.apply}
          </p>
          <div className="mt-6 overflow-hidden rounded-md border border-border">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/70 hover:bg-secondary/70">
                  <TableHead className="text-primary">Position</TableHead>
                  <TableHead className="text-primary">Location</TableHead>
                  <TableHead className="text-primary">Type</TableHead>
                  <TableHead className="text-primary">Posted</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {EMPLOYMENT.openings.map((o) => (
                  <TableRow key={o.title}>
                    <TableCell className="font-semibold text-primary">{o.title}</TableCell>
                    <TableCell>{o.building}</TableCell>
                    <TableCell>{o.type}</TableCell>
                    <TableCell className="whitespace-nowrap text-muted-foreground">
                      {o.posted}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="mt-5 max-w-3xl text-[14px] leading-relaxed text-foreground/80">
            <span className="font-semibold text-primary">Benefits:</span> {EMPLOYMENT.benefits}
          </p>
        </section>
      </div>

      {/* ---------- Closing CTA band ---------- */}
      <section className="bg-primary text-primary-foreground" aria-label="Explore Cedar Grove schools">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center">
          <p className="font-display text-2xl font-bold sm:text-[28px]">{DISTRICT.motto}</p>
          <p className="mx-auto mt-3 max-w-2xl text-[14.5px] leading-relaxed text-primary-foreground/85">
            Founded in 1956, Cedar Grove Area School District is proud to serve the Borough of
            Cedar Grove and the Townships of Chestnut, Fox, and Willow.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Button
              onClick={() => navigate("#/schools")}
              className="bg-gold text-primary hover:bg-gold/90"
            >
              Meet Our Schools <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              onClick={() => navigate("#/board")}
              variant="outline"
              className="border-white/60 bg-transparent text-white hover:bg-white/15 hover:text-white"
            >
              School Board
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutView;
