"use client";

import { SCHOOLS } from "@/lib/district";
import { useEvents } from "@/lib/api";
import { PageHero, SectionHeading, GoldRule } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Landmark,
  MapPin,
  Phone,
  Printer,
  Users,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* School profile — #/schools/[slug]                                   */
/* ------------------------------------------------------------------ */

export default function SchoolDetailView({
  slug,
  navigate,
}: {
  slug: string;
  navigate: (to: string) => void;
}) {
  const { data: eventsData, isLoading: eventsLoading } = useEvents();
  const school = SCHOOLS.find((s) => s.slug === slug);

  if (!school) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <p className="font-display text-4xl font-bold text-primary">School Not Found</p>
        <p className="mt-3 text-[15px] text-muted-foreground">
          We could not find a school profile at this address. Please browse our four schools from
          the district directory.
        </p>
        <Button onClick={() => navigate("#/schools")} className="mt-6">
          <ArrowLeft className="mr-1 h-4 w-4" /> Back to All Schools
        </Button>
      </div>
    );
  }

  const initials = school.principal
    .replace(/^Dr\.\s+/, "")
    .split(" ")
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const buildingEvents = (eventsData?.events ?? []).filter((e) => {
    const b = e.building;
    if (b === school.name || b === school.shortName) return true;
    // Building names like "Willow Lane Elementary" prefix the full school name
    if (school.name.startsWith(b) && b !== "District Office" && b !== "All Schools") return true;
    return false;
  });

  return (
    <>
      <PageHero
        image={school.image}
        alt={`${school.name} building exterior`}
        title={school.name}
        subtitle={`Grades ${school.grades} · Home of the ${school.mascotNote}`}
        crumbs={[
          { label: "Home", href: "#/" },
          { label: "Our Schools", href: "#/schools" },
          { label: school.shortName },
        ]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Stats strip ---------- */}
        <section aria-label={`${school.shortName} at a glance`} className="-mt-2">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Users, label: "Enrollment", value: school.enrollment.toLocaleString("en-US"), note: "2026-27 October headcount" },
              { icon: CalendarDays, label: "Grades", value: school.grades, note: school.level },
              { icon: Landmark, label: "Built", value: school.built.split(" (")[0], note: school.built.includes("(") ? school.built.slice(school.built.indexOf("(") + 1, -1) : "Original construction" },
              { icon: Clock3, label: "School Hours", value: school.hours, note: "Instructional day" },
            ].map((stat) => (
              <Card key={stat.label} className="border-border bg-secondary/50 p-0">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                    <stat.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                      {stat.label}
                    </p>
                    <p className="font-display text-lg font-bold leading-snug text-primary">
                      {stat.value}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{stat.note}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Welcome ---------- */}
        <section className="grid gap-8 lg:grid-cols-3" aria-labelledby="welcome-heading">
          <div className="lg:col-span-2">
            <SectionHeading
              kicker={`Welcome to ${school.shortName}`}
              title="About Our School"
            />
            <div className="space-y-4 text-[15px] leading-relaxed text-foreground/85">
              {school.description.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
          <div>
            <div className="rounded-md border border-border bg-card p-5 shadow-sm">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                School Leadership
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground"
                  aria-hidden
                >
                  {initials}
                </div>
                <div>
                  <p className="font-display text-[16px] font-bold leading-tight text-primary">
                    {school.principal}
                  </p>
                  <p className="text-[12.5px] text-muted-foreground">{school.principalTitle}</p>
                </div>
              </div>
              <Separator className="my-4" />
              {school.assistant && (
                <p className="text-[13px] leading-relaxed text-foreground/75">{school.assistant}</p>
              )}
              <p className="mt-3 flex items-center gap-2 text-[13px] font-medium text-foreground/80">
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden /> {school.phone}
              </p>
            </div>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Signature Programs ---------- */}
        <section id="programs" aria-labelledby="programs-heading">
          <SectionHeading
            kicker="Learning at This Building"
            title="Signature Programs"
          />
          <div id="programs-heading" className="grid gap-4 sm:grid-cols-2">
            {school.programs.map((p) => (
              <Card key={p.name} className="border-border p-0 transition hover:border-gold/60 hover:shadow-md">
                <CardContent className="p-5">
                  <h3 className="font-display text-[16px] font-bold text-primary">{p.name}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">{p.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Highlights ---------- */}
        <section aria-labelledby="highlights-heading">
          <SectionHeading kicker="Why Families Choose Us" title="School Highlights" />
          <div id="highlights-heading" className="grid gap-3 sm:grid-cols-2">
            {school.highlights.map((h) => (
              <div
                key={h}
                className="flex items-start gap-3 rounded-md border border-border bg-card p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <p className="text-[13.5px] leading-relaxed text-foreground/85">{h}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Bell Schedule ---------- */}
        <section id="bell" aria-labelledby="bell-heading">
          <SectionHeading kicker="Daily Rhythm" title="Bell Schedule" />
          <div className="grid gap-6 lg:grid-cols-3">
            <div id="bell-heading" className="lg:col-span-2">
              <div className="overflow-hidden rounded-md border border-border bg-card">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/60 hover:bg-secondary/60">
                      <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                        Part of the Day
                      </TableHead>
                      <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                        Time
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {school.bellSchedule.map((row) => (
                      <TableRow key={row.label}>
                        <TableCell className="px-4 py-2.5 font-medium">{row.label}</TableCell>
                        <TableCell className="px-4 py-2.5 text-muted-foreground">{row.time}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            <div className="rounded-md border border-border bg-secondary/50 p-5">
              <p className="font-display text-[15px] font-bold text-primary">Arrival Note</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">
                Doors open 15 minutes before the instructional day. Supervision is not provided
                earlier.
              </p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
                Students arriving by bus are released at the building&rsquo;s designated entrance.
                Parent drop-off uses the main loop; please follow posted signage and staff
                directions.
              </p>
            </div>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Contact & Directions ---------- */}
        <section id="contact" aria-labelledby="contact-heading">
          <SectionHeading kicker="Get In Touch" title="Contact & Directions" />
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="border-border p-0 lg:col-span-2">
              <CardContent className="grid gap-x-8 gap-y-4 p-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                      Address
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-foreground/85">{school.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                      Main Office
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-foreground/85">{school.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Printer className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                      Fax
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-foreground/85">{school.fax}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-wide text-muted-foreground">
                      Leadership
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-foreground/85">
                      {school.principal}, {school.principalTitle}
                    </p>
                    {school.assistant && (
                      <p className="text-[12.5px] text-muted-foreground">{school.assistant}</p>
                    )}
                  </div>
                </div>
                <div className="sm:col-span-2 flex flex-wrap gap-3">
                  <Button onClick={() => navigate("#/contact")}>Contact This School</Button>
                  <Button asChild variant="outline">
                    <a href={school.site}>Visit School Website</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
            <div className="rounded-md border border-border bg-secondary/50 p-5">
              <p className="font-display text-[15px] font-bold text-primary">Visiting the Building</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">
                All visitors must enter through the main entrance, present photo identification,
                and receive a visitor badge. Please call ahead to schedule classroom visits or
                meetings with staff.
              </p>
              <div className="mt-4">
                <GoldRule />
              </div>
            </div>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Upcoming events at this building ---------- */}
        <section aria-labelledby="events-heading">
          <SectionHeading
            kicker="Mark Your Calendar"
            title={`Upcoming Events at ${school.shortName}`}
          />
          {eventsLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : buildingEvents.length > 0 ? (
            <ul className="space-y-3">
              {buildingEvents.map((e) => {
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
                            <Clock3 className="h-3 w-3" aria-hidden /> {e.time}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" aria-hidden /> {e.location}
                          </span>
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="rounded-md border border-border bg-secondary/50 px-4 py-3 text-[13.5px] text-muted-foreground">
              No events currently scheduled for this building — see the district calendar.
            </p>
          )}
          <div className="mt-5">
            <Button variant="outline" onClick={() => navigate("#/calendar")}>
              View District Calendar
            </Button>
          </div>
        </section>
      </div>

      {/* ---------- Footer CTA ---------- */}
      <section className="bg-primary py-10 text-primary-foreground" aria-label="Back to all schools">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 text-center">
          <Badge className="bg-gold text-primary hover:bg-gold/90">{school.grades}</Badge>
          <p className="font-display text-xl font-bold">
            {school.name} is one of four schools in the Cedar Grove Area School District.
          </p>
          <Button
            onClick={() => navigate("#/schools")}
            variant="outline"
            className="border-white/60 bg-white/10 text-white hover:bg-white hover:text-primary"
          >
            <ArrowLeft className="mr-1 h-4 w-4" /> Back to All Schools
          </Button>
        </div>
      </section>
    </>
  );
}
