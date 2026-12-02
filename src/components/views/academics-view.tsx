"use client";

import { IMAGES } from "@/lib/images";
import { ACADEMICS } from "@/lib/district";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowRight, Award, GraduationCap, Wrench } from "lucide-react";

const OVERVIEW_STATS = [
  { value: "13", label: "Advanced Placement courses", note: "College Board authorized" },
  { value: "4", label: "Dual-enrollment offerings", note: "Susquehanna Valley Community College" },
  { value: "94.7%", label: "Graduation rate", note: "Class of 2026" },
  { value: "218", label: "Certified teachers", note: "Average of 14.6 years of experience" },
];

const TOTAL_CREDITS = ACADEMICS.gradRequirements.reduce((sum, r) => sum + r.credits, 0);

export function AcademicsView({ navigate }: { navigate: (to: string) => void }) {
  const dualEnrollment = ACADEMICS.specialPrograms.find((p) => p.name === "Dual Enrollment");
  const cedarRidge = ACADEMICS.specialPrograms.find((p) => p.name === "Cedar Ridge Technical Academy");

  return (
    <>
      <PageHero
        title="Academics & Curriculum"
        subtitle="A rigorous, well-rounded education from kindergarten through graduation"
        image={IMAGES.science}
        alt="Cedar Grove Area High School students working in a chemistry laboratory"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Academics" }]}
        navigate={navigate}
      />

      {/* ---------- Overview stats ---------- */}
      <section className="border-b border-border bg-secondary/50" aria-label="Academic highlights">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {OVERVIEW_STATS.map((s) => (
            <div key={s.label} className="rounded-md border border-border bg-card p-5 text-center">
              <p className="font-display text-3xl font-bold leading-none text-primary">{s.value}</p>
              <p className="mt-2 text-[12px] font-bold uppercase tracking-wide text-foreground/80">
                {s.label}
              </p>
              <p className="mt-1 text-[11px] text-muted-foreground">{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Departments ---------- */}
        <section id="departments" aria-label="Departments and curriculum">
          <SectionHeading kicker="Curriculum by Subject" title="Departments & Curriculum" />
          <p className="max-w-3xl text-[15px] leading-relaxed text-foreground/85">
            Curriculum in Cedar Grove is developed and reviewed by department chairs under the
            direction of the assistant superintendent, with a six-year adoption cycle that keeps
            instructional materials current. Every department aligns its courses to Pennsylvania
            academic standards.
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ACADEMICS.departments.map((d) => (
              <Card key={d.name}>
                <CardContent>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-[16px] font-bold leading-snug text-primary">
                      {d.name}
                    </h3>
                    <span className="shrink-0 rounded-sm bg-secondary px-2 py-0.5 text-[11px] font-bold text-foreground/70">
                      {d.grades}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12.5px] font-semibold text-foreground/70">
                    Department Chair: {d.chair}
                  </p>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-foreground/80">{d.note}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Graduation requirements ---------- */}
        <section id="graduation" className="grid gap-10 lg:grid-cols-2" aria-label="Graduation requirements">
          <div>
            <SectionHeading kicker="Class of 2026 and Beyond" title="Graduation Requirements" />
            <div className="space-y-4 text-[15px] leading-relaxed text-foreground/85">
              <p>
                To earn a diploma from Cedar Grove Area High School, students must complete{" "}
                <strong className="text-primary">25.5 credits</strong> across the subject areas
                listed here, including Algebra I and II, Geometry, Biology, and a Chemistry or
                Physics course. Students also complete a career-readiness portfolio beginning in
                grade 9, documenting coursework, service, and work-based learning experiences.
              </p>
              <p>
                Under Pennsylvania graduation requirements, students must also demonstrate
                proficiency on the <strong className="text-primary">Keystone Exams</strong> in
                Algebra I, Biology, and Literature — typically taken at the end of the associated
                course. Students who do not reach proficiency work with their school counselor on
                an alternate pathway approved by the Pennsylvania Department of Education, such as
                a project-based assessment or an approved equivalent course.
              </p>
            </div>
            <div className="mt-6 flex gap-3 rounded-md border border-gold/60 bg-gold/10 p-4">
              <Award className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
              <p className="text-[14px] leading-relaxed text-foreground/85">
                <strong className="text-primary">Honors diploma:</strong> Students may earn an
                Honors diploma designation through the{" "}
                <strong className="text-primary">Eagle Scholars</strong> pathway — six or more AP
                or dual-enrollment credits, 40 documented service hours, and a senior capstone
                portfolio defense.
              </p>
            </div>
          </div>
          <div>
            <div className="overflow-hidden rounded-md border border-border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-secondary/70 hover:bg-secondary/70">
                    <TableHead className="text-primary">Subject</TableHead>
                    <TableHead className="text-right text-primary">Credits</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ACADEMICS.gradRequirements.map((r) => (
                    <TableRow key={r.subject}>
                      <TableCell className="font-medium">{r.subject}</TableCell>
                      <TableCell className="text-right">{r.credits.toFixed(1)}</TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-secondary/50 hover:bg-secondary/50">
                    <TableCell className="font-display font-bold text-primary">
                      Total Required for Graduation
                    </TableCell>
                    <TableCell className="text-right font-display font-bold text-primary">
                      {TOTAL_CREDITS.toFixed(1)}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
            <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
              Credits are earned on a 0.5-credit per semester course basis; a full-year course
              earns 1.0 credit. Transfer credits are evaluated by the high school counseling office.
            </p>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- AP & Dual Enrollment ---------- */}
        <section id="advanced" aria-label="Advanced Placement and dual enrollment">
          <SectionHeading kicker="College & Career Acceleration" title="Advanced Placement & Dual Enrollment" />
          <p className="max-w-3xl text-[15px] leading-relaxed text-foreground/85">
            Cedar Grove Area High School currently offers thirteen College Board Advanced Placement
            courses taught by College Board-trained instructors, with AP examinations administered
            on campus each May. In 2025, 62% of AP exam scores earned a 3 or higher.
          </p>
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Advanced Placement course list">
            {ACADEMICS.apCourses.map((c) => (
              <Badge
                key={c}
                variant="outline"
                className="border-primary/30 bg-secondary/50 px-3 py-1.5 text-[12.5px] font-medium text-primary"
              >
                {c}
              </Badge>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Card>
              <CardContent>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary">
                    <GraduationCap className="h-5 w-5 text-gold" aria-hidden />
                  </span>
                  <h3 className="font-display text-[16px] font-bold leading-snug text-primary">
                    Dual Enrollment — Susquehanna Valley Community College
                  </h3>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-foreground/85">
                  {dualEnrollment?.desc} Four courses — English Composition I, College Algebra,
                  General Biology, and Introduction to Psychology — carry both high school and
                  transferable college credit. Tuition is reduced through a state dual-enrollment
                  grant, and credits transfer to Pennsylvania state universities and most private
                  colleges.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary">
                    <Wrench className="h-5 w-5 text-gold" aria-hidden />
                  </span>
                  <h3 className="font-display text-[16px] font-bold leading-snug text-primary">
                    Cedar Ridge Technical Academy
                  </h3>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-foreground/85">
                  {cedarRidge?.desc} Students split their day between CGAHS and the academy,
                  graduating with industry certifications in their field and hands-on hours that
                  count toward registered apprenticeship credit. Transportation between buildings
                  is provided within the school day.
                </p>
              </CardContent>
            </Card>
          </div>
          <figure className="mt-8 overflow-hidden rounded-md border border-border bg-card">
            <img
              src={IMAGES.cteConstruction}
              alt="A Cedar Ridge Technical Academy student practicing saw work on a lumber project under the supervision of an instructor"
              className="h-64 w-full object-cover sm:h-80"
              loading="lazy"
            />
            <figcaption className="border-t border-border bg-secondary/50 px-4 py-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
              Construction trades coursework at the Cedar Ridge Technical Academy — students earn
              industry certifications and registered apprenticeship hours before graduation.
            </figcaption>
          </figure>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Special programs ---------- */}
        <section id="programs" aria-label="Special programs and supports">
          <SectionHeading kicker="For Every Learner" title="Special Programs & Supports" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACADEMICS.specialPrograms.map((p) => (
              <div key={p.name} className="rounded-md border border-border bg-secondary/40 p-5">
                <h3 className="font-display text-[15px] font-bold leading-snug text-primary">
                  {p.name}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-foreground/80">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Testing calendar ---------- */}
        <section id="testing" className="grid gap-10 lg:grid-cols-3" aria-label="Assessment and testing calendar">
          <div className="lg:col-span-2">
            <SectionHeading kicker="State & National Assessments" title="Assessment & Testing Calendar" />
            <div className="overflow-hidden rounded-md border border-border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-secondary/70 hover:bg-secondary/70">
                    <TableHead className="w-32 text-primary">Window</TableHead>
                    <TableHead className="text-primary">Assessment</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ACADEMICS.testingCalendar.map((t) => (
                    <TableRow key={`${t.window}-${t.assessment}`}>
                      <TableCell className="whitespace-nowrap font-semibold text-primary">
                        {t.window}
                      </TableCell>
                      <TableCell>{t.assessment}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
          <div className="rounded-md border border-border bg-card p-5 lg:self-start">
            <h3 className="font-display text-[15px] font-bold text-primary">Testing Notes</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-foreground/80">
              Exact testing dates and building-level schedules are posted in the{" "}
              <strong className="text-primary">Family Portal</strong> at the start of each school
              year and communicated by building principals. Individual student score reports are
              mailed home following each testing cycle.
            </p>
            <Button variant="outline" onClick={() => navigate("#/parents")} className="mt-4">
              Open Family Portal
            </Button>
          </div>
        </section>

        {/* ---------- Curriculum contact CTA ---------- */}
        <section className="mt-12 rounded-md border border-border bg-secondary/50 p-6 text-center sm:p-8" aria-label="Contact the curriculum office">
          <h2 className="font-display text-xl font-bold text-primary sm:text-2xl">
            Questions about curriculum?
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-[14.5px] leading-relaxed text-foreground/85">
            Contact Dr. Marlene Kowalski, Assistant Superintendent for Curriculum & Instruction,
            through the Administration Center at (570) 555-0100, or browse the staff directory to
            reach a department chair directly.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Button
              onClick={() => navigate("#/staff")}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Staff Directory <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
            <Button
              onClick={() => navigate("#/contact")}
              variant="outline"
              className="border-primary/40 bg-transparent text-primary hover:bg-secondary"
            >
              Contact the District
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}

export default AcademicsView;
