"use client";

import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { IMAGES } from "@/lib/images";
import { ATHLETICS, DISTRICT } from "@/lib/district";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Trophy,
  MapPin,
  User,
  Users,
  ShieldCheck,
  Ticket,
  Medal,
  Info,
  ArrowRight,
} from "lucide-react";

const SEASONS = ["Fall", "Winter", "Spring"] as const;

export default function AthleticsView({ navigate }: { navigate: (to: string) => void }) {
  const [headline, ...restResults] = ATHLETICS.recentResults;

  return (
    <>
      <PageHero
        image={IMAGES.stadium}
        alt="Eagle Stadium under the lights on a fall Friday night"
        title="Eagles Athletics"
        subtitle={`${DISTRICT.classification} — 26 varsity programs across three seasons`}
        crumbs={[
          { label: "Home", href: "#/" },
          { label: "Athletics" },
        ]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 lg:py-12">
        {/* ---------- Intro band ---------- */}
        <section
          aria-label="Athletics introduction"
          className="grid gap-6 lg:grid-cols-3"
        >
          <div className="lg:col-span-2">
            <p className="text-[15px] leading-relaxed text-foreground/85">{ATHLETICS.intro}</p>
            <p className="mt-4 flex items-center gap-2 text-[13.5px] font-medium text-foreground/75">
              <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden />
              Home venue: {ATHLETICS.homeVenue}
            </p>
          </div>
          <Card className="p-5">
            <CardContent className="p-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                Athletics Office
              </p>
              <p className="mt-3 flex items-start gap-2 text-[13.5px] font-semibold leading-relaxed text-primary">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                {ATHLETICS.director}
              </p>
            </CardContent>
          </Card>
        </section>

        {/* ---------- Recent Results ---------- */}
        <section id="results" className="mt-12 scroll-mt-24" aria-label="Recent results">
          <SectionHeading kicker="2025 Season" title="Recent Results" />
          {headline && (
            <Card className="border-gold bg-gold/5 p-5 shadow-none">
              <CardContent className="flex items-start gap-3 p-0">
                <Trophy className="mt-0.5 h-6 w-6 shrink-0 text-gold" aria-hidden />
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                    Headline Result
                  </p>
                  <p className="mt-1 font-display text-lg font-bold leading-snug text-primary sm:text-xl">
                    {headline.result}
                  </p>
                  <p className="mt-1 text-[12.5px] text-muted-foreground">{headline.date}</p>
                </div>
              </CardContent>
            </Card>
          )}
          <ul className="mt-4 divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
            {restResults.map((r) => (
              <li key={r.date} className="flex gap-4 px-4 py-3">
                <span className="w-24 shrink-0 text-[12px] font-semibold text-primary">
                  {r.date}
                </span>
                <span className="min-w-0 text-[13.5px] leading-snug text-foreground/80">
                  {r.result}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- Teams ---------- */}
        <section id="teams" className="mt-12 scroll-mt-24" aria-label="Eagles teams and coaches">
          <SectionHeading kicker="Three Seasons" title="Teams & Coaches" />
          <Tabs defaultValue="Fall">
            <TabsList aria-label="Select season">
              {SEASONS.map((season) => (
                <TabsTrigger key={season} value={season}>
                  {season}
                </TabsTrigger>
              ))}
            </TabsList>
            {SEASONS.map((season) => (
              <TabsContent key={season} value={season} className="mt-4">
                <div className="overflow-hidden rounded-md border border-border">
                  <Table>
                    <TableHeader className="bg-secondary/70">
                      <TableRow>
                        <TableHead className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                          Sport
                        </TableHead>
                        <TableHead className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                          Level
                        </TableHead>
                        <TableHead className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                          Head Coach
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {ATHLETICS.teams
                        .filter((t) => t.season === season)
                        .map((t) => (
                          <TableRow key={t.sport}>
                            <TableCell className="px-4 py-2.5 font-semibold text-primary">
                              {t.sport}
                            </TableCell>
                            <TableCell className="px-4 py-2.5 text-[13.5px] text-foreground/80">
                              {t.level}
                            </TableCell>
                            <TableCell className="px-4 py-2.5 text-[13.5px] text-foreground/80">
                              {t.coach}
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            ))}
          </Tabs>
          <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
            Middle school (MS) and club programs are marked accordingly in the tables above.
            Spectator admission at home contests: $5 adults, $3 seniors; district students are free
            with a school ID.
          </p>
        </section>

        {/* ---------- Upcoming Contests ---------- */}
        <section id="schedule" className="mt-12 scroll-mt-24" aria-label="Upcoming contests">
          <SectionHeading
            kicker="Winter 2026-27"
            title="Upcoming Contests (Dec 4-18)"
            action={
              <Button variant="outline" onClick={() => navigate("#/parents")}>
                Family Portal <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            }
          />
          <div className="overflow-hidden rounded-md border border-border">
            <Table>
              <TableHeader className="bg-secondary/70">
                <TableRow>
                  <TableHead className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                    Date
                  </TableHead>
                  <TableHead className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                    Time
                  </TableHead>
                  <TableHead className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                    Sport
                  </TableHead>
                  <TableHead className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                    Opponent
                  </TableHead>
                  <TableHead className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                    Venue
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ATHLETICS.scheduleUpcoming.map((g) => (
                  <TableRow key={`${g.date}-${g.sport}`}>
                    <TableCell className="px-4 py-2.5 font-semibold text-primary">
                      {g.date}
                    </TableCell>
                    <TableCell className="px-4 py-2.5 text-[13.5px] text-foreground/80">
                      {g.time}
                    </TableCell>
                    <TableCell className="px-4 py-2.5 text-[13.5px] text-foreground/80">
                      {g.sport}
                    </TableCell>
                    <TableCell className="px-4 py-2.5 text-[13.5px] text-foreground/80">
                      {g.opponent}
                    </TableCell>
                    <TableCell className="px-4 py-2.5 text-[13.5px] text-foreground/80">
                      {g.venue}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
            Full schedules are maintained on the Eagles athletics page in the Family Portal; times
            change with weather.
          </p>
        </section>
      </div>

      {/* ---------- Spectator band ---------- */}
      <section
        className="bg-primary py-12 text-primary-foreground"
        aria-labelledby="spectator-heading"
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-5">
          <figure className="overflow-hidden rounded-md border border-white/15 lg:col-span-2">
            <img
              src={IMAGES.gym}
              alt="Eagle fans packing the Cedar Grove Area High School gymnasium for a winter basketball game"
              className="h-64 w-full object-cover lg:h-full"
            />
          </figure>
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
              Spectator Information
            </p>
            <h2
              id="spectator-heading"
              className="mt-2 font-display text-2xl font-bold text-white sm:text-[28px]"
            >
              Cheer On the Eagles
            </h2>
            <ul className="mt-5 space-y-3.5 text-[13.5px] leading-relaxed text-white/85">
              <li className="flex gap-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>
                  Home contests are played at Eagle Stadium (capacity 3,400) on the Orchard Street
                  Campus, with indoor events in the high school main and auxiliary gyms.
                </span>
              </li>
              <li className="flex gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>
                  A clear-bag policy is in effect at Eagle Stadium for varsity football and all
                  postseason contests; small clutch bags are subject to inspection at the gate.
                </span>
              </li>
              <li className="flex gap-3">
                <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>
                  GoFan digital tickets are accepted for varsity football, playoff games, and
                  tournament events; cash and passes are honored at the gate for regular-season
                  contests.
                </span>
              </li>
              <li className="flex gap-3">
                <Medal className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span className="flex flex-wrap items-center gap-x-2 gap-y-2">
                  The Golden Eagle Pass gives district residents 65 and older free admission to all
                  home athletic events and concerts — apply at any school office.
                  <Button
                    onClick={() => navigate("#/community")}
                    className="bg-gold text-primary hover:bg-gold/90"
                  >
                    Community Programs <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </span>
              </li>
              <li className="flex gap-3">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                <span>
                  PIAA District 4 playoff reminder: seedings, brackets, and host sites are set by
                  the district committee and are not known until the week of the event — confirm
                  postseason dates and times with the athletics office before traveling.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
