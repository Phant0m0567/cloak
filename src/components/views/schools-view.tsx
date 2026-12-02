"use client";

import { IMAGES } from "@/lib/images";
import { SCHOOLS, DISTRICT } from "@/lib/district";
import { PageHero, SectionHeading, GoldRule } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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
  ArrowRight,
  CalendarDays,
  MapPin,
  Phone,
  Users,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Schools directory — #/schools                                       */
/* ------------------------------------------------------------------ */

export default function SchoolsView({ navigate }: { navigate: (to: string) => void }) {
  return (
    <>
      <PageHero
        image={IMAGES.campusAerial}
        alt="Aerial view of the Cedar Grove Area School District campus and its four school buildings"
        title="Our Schools"
        subtitle="Four schools, one district — from the first day of kindergarten to graduation night"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Our Schools" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Intro ---------- */}
        <section aria-labelledby="schools-intro-heading" className="max-w-3xl">
          <SectionHeading
            kicker="Where Eagles Learn"
            title="One District, Four School Communities"
          />
          <div id="schools-intro-heading" className="space-y-4 text-[15px] leading-relaxed text-foreground/85">
            <p>
              The Cedar Grove Area School District organizes its four buildings around a simple,
              deliberate structure. Students begin together in kindergarten through fifth grade at
              one of our two neighborhood elementary schools &mdash; <strong className="text-primary">Willow Lane
              Elementary</strong> on the western side of the district or <strong className="text-primary">Fox Meadow
              Elementary</strong> on the eastern side &mdash; before reuniting for the middle years.
            </p>
            <p>
              All district students advance to <strong className="text-primary">Cedar Grove Middle School</strong> for
              grades 6&ndash;8, where grade-level houses and team-based instruction prepare them for the
              rigor and opportunity of <strong className="text-primary">Cedar Grove Area High School</strong>, our flagship
              9&ndash;12 campus. Along the way, every Eagle is known by name, challenged by design, and
              cared for by staff who serve the same families for years.
            </p>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- School cards (alternating) ---------- */}
        <section aria-label="School profiles" className="space-y-10">
          {SCHOOLS.map((s, i) => {
            const reversed = i % 2 === 1;
            return (
              <Card
                key={s.slug}
                className="overflow-hidden pt-0 transition hover:shadow-lg"
              >
                <div className="grid lg:grid-cols-2">
                  {/* Image panel */}
                  <div className={`relative overflow-hidden ${reversed ? "lg:order-2" : ""}`}>
                    <img
                      src={s.image}
                      alt={`${s.name} building exterior`}
                      className="h-56 w-full object-cover md:h-64"
                    />
                    <span className="absolute left-3 top-3 rounded-sm bg-primary px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                      {s.level}
                    </span>
                  </div>

                  {/* Content panel */}
                  <CardContent className="flex flex-col justify-center p-6 lg:p-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-gold text-primary hover:bg-gold/90">{s.grades}</Badge>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Home of the {s.mascotNote}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-primary sm:text-2xl">
                      {s.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-foreground/80">{s.blurb}</p>

                    <div className="mt-4 space-y-1.5 text-[13px] text-foreground/75">
                      <p className="font-semibold text-foreground/90">
                        {s.principal}, {s.principalTitle}
                      </p>
                      {s.assistant && <p className="text-muted-foreground">{s.assistant}</p>}
                      <p className="flex items-start gap-2 pt-1">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                        <span>{s.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                        <span>{s.phone}</span>
                      </p>
                    </div>

                    <Separator className="my-4" />

                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] font-medium text-foreground/70">
                      <span className="inline-flex items-center gap-2">
                        <Users className="h-3.5 w-3.5 text-gold" aria-hidden />
                        {s.enrollment.toLocaleString("en-US")} students
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays className="h-3.5 w-3.5 text-gold" aria-hidden />
                        Built {s.built}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <Button onClick={() => navigate(`#/schools/${s.slug}`)}>
                        Visit School Page <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => navigate(`#/schools/${s.slug}#bell`)}
                      >
                        Bell Schedule
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Attendance zones ---------- */}
        <section aria-labelledby="zones-heading">
          <SectionHeading
            kicker="Attendance Zones"
            title="Which School Serves Your Address?"
          />
          <Card className="border-border bg-secondary/50 p-0">
            <CardContent className="grid gap-6 p-6 lg:grid-cols-3">
              <div>
                <h3 className="font-display text-[15px] font-bold text-primary">
                  Willow Lane Elementary (K-5)
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">
                  Serves the <strong>western side of the Borough of Cedar Grove</strong> and all of{" "}
                  <strong>Willow Township</strong>, including Millhaven and the Willow Lake
                  neighborhoods.
                </p>
              </div>
              <div>
                <h3 className="font-display text-[15px] font-bold text-primary">
                  Fox Meadow Elementary (K-5)
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">
                  Serves the <strong>eastern side of the Borough of Cedar Grove</strong> and all of{" "}
                  <strong>Fox Township and Chestnut Township</strong>, including Chestnut Falls and
                  the Orchard Street corridor.
                </p>
              </div>
              <div>
                <h3 className="font-display text-[15px] font-bold text-primary">
                  Middle &amp; High School (6-12)
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">
                  All students districtwide attend <strong>Cedar Grove Middle School</strong> for
                  grades 6&ndash;8 and <strong>Cedar Grove Area High School</strong> for grades
                  9&ndash;12, regardless of elementary attendance zone.
                </p>
              </div>
            </CardContent>
            <div className="border-t border-border bg-card px-6 py-4">
              <p className="text-[13px] text-foreground/75">
                <span className="font-semibold text-primary">Not sure of your zone?</span> Contact
                the district registrar at{" "}
                <span className="font-semibold">(570) 555-0158</span> or the main office at{" "}
                {DISTRICT.phone}, or visit the{" "}
                <button
                  onClick={() => navigate("#/enrollment")}
                  className="font-semibold text-primary underline-offset-2 hover:underline"
                >
                  Enrollment page
                </button>{" "}
                for registration materials.
              </p>
            </div>
          </Card>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- At-a-glance table ---------- */}
        <section aria-labelledby="comparison-heading">
          <SectionHeading
            kicker="At a Glance"
            title="School Directory Comparison"
            action={
              <Button variant="outline" onClick={() => navigate("#/contact")}>
                Contact Directory <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            }
          />
          <div id="comparison-heading" className="overflow-hidden rounded-md border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/60 hover:bg-secondary/60">
                  <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">School</TableHead>
                  <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">Grades</TableHead>
                  <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">Enrollment</TableHead>
                  <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">Principal</TableHead>
                  <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">Built</TableHead>
                  <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">Phone</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {SCHOOLS.map((s) => (
                  <TableRow key={s.slug}>
                    <TableCell className="px-4 py-3">
                      <button
                        onClick={() => navigate(`#/schools/${s.slug}`)}
                        className="text-left font-semibold text-primary underline-offset-2 hover:underline"
                      >
                        {s.name}
                      </button>
                    </TableCell>
                    <TableCell className="px-4 py-3 font-medium">{s.grades}</TableCell>
                    <TableCell className="px-4 py-3 font-medium">{s.enrollment.toLocaleString("en-US")}</TableCell>
                    <TableCell className="px-4 py-3">{s.principal}</TableCell>
                    <TableCell className="px-4 py-3 text-muted-foreground">{s.built}</TableCell>
                    <TableCell className="px-4 py-3 text-muted-foreground">{s.phone}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="mt-6">
            <GoldRule />
            <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-muted-foreground">
              Enrollment figures reflect the October 2025 headcount reported to the Pennsylvania
              Department of Education. Building histories note the year of original construction
              and major renovation projects.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
