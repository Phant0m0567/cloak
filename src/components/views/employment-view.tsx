"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { IMAGES } from "@/lib/images";
import { EMPLOYMENT, CLEARANCES, DISTRICT } from "@/lib/district";
import { PageHero, GoldRule } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Clock,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Mail,
  Phone,
  ScrollText,
  ShieldCheck,
  Trees,
  User,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* HR / Careers — #/employment                                         */
/* ------------------------------------------------------------------ */

type JobPosting = {
  id: string;
  title: string;
  building: string;
  type: string;
  category: string;
  posted: string;
  closes: string;
  salary: string;
  description: string;
};

const JOB_CATEGORIES = [
  "All",
  "Certificated",
  "Classified",
  "Coaching",
  "Substitute",
] as const;

const WHY_CEDAR_GROVE: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Landmark,
    title: "PSERS Retirement",
    body: "Every certificated employee is enrolled in the Pennsylvania School Employees Retirement System, one of the strongest public pension plans in the nation, with district contributions made at the state-mandated rate.",
  },
  {
    icon: GraduationCap,
    title: "Tuition Reimbursement",
    body: "Certificated staff receive tuition reimbursement for up to 30 credits of graduate coursework and certification advancement, along with paid in-service time and conference support.",
  },
  {
    icon: Users,
    title: "Small-School Mentorship",
    body: "A structured induction program pairs every new hire with a trained mentor, and building principals keep an open-door practice across our four schools and two hundred classrooms.",
  },
  {
    icon: Trees,
    title: "Rural Community",
    body: "Teach where families know your name. Our staff serve the same students for years in a district where community support for its schools runs deep and graduates come back to teach.",
  },
];

const FallbackSubstitute: JobPosting = {
  id: "substitute-info",
  title: "Substitute Teachers & Paraeducators",
  building: "All Buildings",
  type: "Per-diem",
  category: "Substitute",
  posted: "Ongoing",
  closes: "Open until filled",
  salary: "Teachers $130/day ($150 after 30 days); paras $105/day",
  description:
    "The district uses ESS Substitute Placement for all substitute staffing. Emergency permits are available for bachelor's degree holders, and PDE application assistance is provided. Apply directly with ESS or call the district personnel office.",
};

async function fetchJobs(): Promise<JobPosting[]> {
  try {
    const res = await fetch("/api/jobs");
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const json = (await res.json()) as { jobs: JobPosting[] };
    return json.jobs;
  } catch {
    /* Static-host fallback: Cloudflare Pages deploys have no API runtime. */
    const res = await fetch("/data/jobs.json");
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const json = (await res.json()) as { jobs: JobPosting[] };
    return json.jobs;
  }
}

/* Local heading that mirrors SectionHeading but supports an id on the
   <h2> so each <section aria-labelledby> points at a real heading. */
function SectionHeader({
  id,
  kicker,
  title,
  action,
}: {
  id: string;
  kicker?: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        {kicker && (
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{kicker}</p>
        )}
        <h2 id={id} className="font-display text-2xl font-bold text-primary sm:text-[28px]">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

export default function EmploymentView({ navigate }: { navigate: (to: string) => void }) {
  const [category, setCategory] = useState<string>("All");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
    staleTime: 5 * 60 * 1000,
  });

  const jobs = useMemo(() => data ?? [], [data]);
  const filtered = useMemo(
    () => (category === "All" ? jobs : jobs.filter((j) => j.category === category)),
    [jobs, category],
  );
  const substituteJob = useMemo(
    () => jobs.find((j) => j.category === "Substitute") ?? FallbackSubstitute,
    [jobs],
  );

  return (
    <>
      <PageHero
        image={IMAGES.staffHelpingStudent}
        alt="A Cedar Grove staff member helping a student at a computer"
        title="Employment Opportunities"
        subtitle="Join the team that makes it possible for nearly 3,000 Eagles to learn and grow every day"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Employment" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Intro ---------- */}
        <section aria-labelledby="employment-intro-heading" className="max-w-3xl">
          <SectionHeader
            id="employment-intro-heading"
            kicker="Join Our Team"
            title="Build Your Career at Cedar Grove"
          />
          <div className="space-y-4 text-[15px] leading-relaxed text-foreground/85">
            <p>
              Thank you for your interest in the Cedar Grove Area School District. From our
              classrooms and counseling offices to our cafeterias, transportation fleet, and
              business office, CGASD employees make it possible for more than 2,960 students
              across the Borough of Cedar Grove and three townships to learn, grow, and graduate
              ready for what comes next.
            </p>
            <p>
              We hire people who believe, as we do, that small schools and strong relationships
              change lives. Whether you are beginning your teaching career, returning to the
              workforce, or looking for a meaningful role that keeps you close to home, we hope
              you will consider the Eagles.
            </p>
          </div>
          <GoldRule className="mt-6" />
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Why Cedar Grove ---------- */}
        <section aria-labelledby="why-heading">
          <SectionHeader id="why-heading" kicker="Why Cedar Grove" title="What CGASD Offers Its Staff" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CEDAR_GROVE.map((item) => (
              <Card key={item.title} className="gap-0 pb-0">
                <CardContent className="p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold">
                    <item.icon className="h-5 w-5 text-primary" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-[16px] font-bold text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">{item.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Open positions ---------- */}
        <section id="open-positions" aria-labelledby="open-positions-heading" className="scroll-mt-24">
          <SectionHeader
            id="open-positions-heading"
            kicker="Current Openings"
            title="Open Positions"
            action={
              <Button variant="outline" onClick={() => navigate("#/employment#apply")}>
                How to Apply <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            }
          />

          <Tabs value={category} onValueChange={setCategory}>
            <TabsList
              className="h-auto max-w-full flex-wrap justify-start"
              aria-label="Filter positions by category"
            >
              {JOB_CATEGORIES.map((c) => (
                <TabsTrigger key={c} value={c}>
                  {c}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {!isLoading && !isError && (
            <p className="mt-4 text-[13px] text-muted-foreground">
              Showing <span className="font-semibold text-primary">{filtered.length}</span> of{" "}
              {jobs.length} posting{jobs.length === 1 ? "" : "s"}
              {category !== "All" ? ` — ${category}` : ""}. Position descriptions appear beneath
              each title; postings remain listed until the closing date passes.
            </p>
          )}

          <div className="mt-4">
            {isLoading ? (
              <div className="space-y-3" aria-hidden>
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-20 w-full rounded-md" />
                ))}
              </div>
            ) : isError ? (
              <div className="rounded-md border border-dashed border-border bg-card p-10 text-center">
                <AlertCircle className="mx-auto h-8 w-8 text-gold" aria-hidden />
                <p className="mt-3 font-display text-lg font-bold text-primary">
                  Position postings are temporarily unavailable
                </p>
                <p className="mt-1 text-[14px] text-muted-foreground">
                  Please try again shortly, or call the personnel office at{" "}
                  <span className="font-semibold text-primary">(570) 555-0198</span> for the
                  current vacancy list.
                </p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-md border border-dashed border-border bg-card p-10 text-center">
                <Briefcase className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
                <p className="mt-3 font-display text-lg font-bold text-primary">
                  {category === "All"
                    ? "No openings posted right now"
                    : `No ${category.toLowerCase()} openings right now`}
                </p>
                <p className="mt-1 text-[14px] text-muted-foreground">
                  Check another category or check back soon — postings are added as vacancies are
                  approved by the School Board.
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-md border border-border bg-card">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/60 hover:bg-secondary/60">
                      <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                        Position
                      </TableHead>
                      <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                        Building
                      </TableHead>
                      <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                        Type
                      </TableHead>
                      <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                        Posted
                      </TableHead>
                      <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                        Closes
                      </TableHead>
                      <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                        Salary / Rate
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((job) => (
                      <TableRow key={job.id} className="align-top">
                        <TableCell className="max-w-md px-4 py-3 align-top">
                          <p className="font-semibold text-primary">{job.title}</p>
                          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                            {job.description}
                          </p>
                        </TableCell>
                        <TableCell className="px-4 py-3 align-top text-[13px]">{job.building}</TableCell>
                        <TableCell className="px-4 py-3 align-top text-[13px]">{job.type}</TableCell>
                        <TableCell className="px-4 py-3 align-top text-[13px] text-muted-foreground">
                          {job.posted}
                        </TableCell>
                        <TableCell className="px-4 py-3 align-top text-[13px] text-muted-foreground">
                          {job.closes}
                        </TableCell>
                        <TableCell className="px-4 py-3 align-top text-[13px] font-medium">
                          {job.salary}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Substitute information ---------- */}
        <section id="substitutes" aria-labelledby="substitutes-heading" className="scroll-mt-24">
          {isLoading ? (
            <Skeleton className="h-40 w-full rounded-md" aria-hidden />
          ) : (
            <div className="rounded-md border border-gold bg-gold/15 p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-gold sm:flex">
                  <Users className="h-5 w-5 text-primary" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                    Substitute Information
                  </p>
                  <h2
                    id="substitutes-heading"
                    className="mt-1 font-display text-lg font-bold text-primary sm:text-xl"
                  >
                    {substituteJob.title}
                  </h2>
                  <p className="mt-2 text-[14.5px] font-semibold text-primary">
                    {substituteJob.salary}
                  </p>
                  <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-foreground/85">
                    {substituteJob.description}
                  </p>
                  <p className="mt-3 text-[13px] text-foreground/75">
                    Questions about substitute placements? Call the district personnel office at{" "}
                    <span className="whitespace-nowrap font-semibold text-primary">
                      (570) 555-0198
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- PA clearances ---------- */}
        <section id="clearances" aria-labelledby="clearances-heading" className="scroll-mt-24">
          <SectionHeader
            id="clearances-heading"
            kicker="Required Paperwork"
            title="Pennsylvania Clearance Requirements"
          />
          <p className="mb-6 max-w-3xl text-[14.5px] leading-relaxed text-foreground/85">
            Pennsylvania law requires all school employees — and most volunteers with direct
            student contact — to hold current clearances before their first day. Original
            documents are verified by the personnel office and kept on file for the term of
            employment.
          </p>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CLEARANCES.map((c) => (
              <Card key={c.name} className="gap-0 pb-0">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                    <h3 className="font-display text-[15px] font-bold leading-snug text-primary">
                      {c.name}
                    </h3>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-foreground/80">{c.detail}</p>
                  <p className="mt-3 flex items-center gap-2 border-t border-border pt-3 text-[12.5px] font-medium text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    {c.time}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Benefits ---------- */}
        <section aria-labelledby="benefits-heading">
          <SectionHeader id="benefits-heading" kicker="Compensation" title="Benefits & Working Conditions" />
          <Card className="border-border bg-secondary/50 shadow-none">
            <CardContent className="flex items-start gap-4 p-6">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-primary sm:flex">
                <HeartHandshake className="h-5 w-5 text-gold" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-[16px] font-bold text-primary">
                  What Certificated & Classified Staff Receive
                </h3>
                <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-foreground/85">
                  {EMPLOYMENT.benefits} Additional provisions — including salary guides, coaching
                  stipends, and hourly rates for support staff — are set by the collective
                  bargaining agreements and Act 93 plan, each of which is available for review in
                  the personnel office.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- How to apply + contact ---------- */}
        <section
          id="apply"
          aria-labelledby="apply-heading"
          className="scroll-mt-24 grid gap-10 lg:grid-cols-5"
        >
          <div className="lg:col-span-3">
            <SectionHeader id="apply-heading" kicker="Application Process" title="How to Apply" />
            <p className="max-w-2xl text-[14.5px] leading-relaxed text-foreground/85">
              {EMPLOYMENT.apply}
            </p>
            <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-foreground/80">
              Certificated applicants are asked to include a copy of Pennsylvania certification
              or the pending application. Candidate files are reviewed as they arrive, and
              interviews are scheduled at the discretion of the building principal and the
              Superintendent&rsquo;s office. Clearance requirements apply to every hire — review
              them on the{" "}
              <button
                onClick={() => navigate("#/employment#clearances")}
                className="font-semibold text-primary underline-offset-2 hover:underline"
              >
                clearances checklist
              </button>{" "}
              above.
            </p>
            <div className="mt-6 rounded-md border border-border bg-card p-5">
              <div className="flex items-start gap-3">
                <ScrollText className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <div>
                  <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-primary">
                    Equal Opportunity Employer
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    The Cedar Grove Area School District is an equal opportunity employer and does
                    not discriminate on the basis of race, color, religion, national origin, age,
                    sex, genetic information, or disability in admission, access, treatment, or
                    employment in its programs and activities, in accordance with Title IX,
                    Section 504 of the Rehabilitation Act, and applicable Pennsylvania law.
                    Inquiries may be directed to the Assistant to the Superintendent for Human
                    Resources at (570) 555-0198.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <Card className="gap-0 pb-0">
              <CardContent className="p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-gold">
                  <User className="h-5 w-5 text-primary" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-[16px] font-bold text-primary">
                  Walt Bennett
                </h3>
                <p className="text-[13.5px] text-muted-foreground">
                  Assistant to the Superintendent for Human Resources
                </p>
                <div className="mt-4 space-y-2.5 text-[13.5px]">
                  <a
                    href="tel:+15705550198"
                    className="flex items-center gap-2 font-medium text-primary hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    (570) 555-0198
                  </a>
                  <a
                    href="mailto:employment@cgasd.org"
                    className="flex items-center gap-2 font-medium text-primary hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    employment@cgasd.org
                  </a>
                  <p className="flex items-start gap-2 text-muted-foreground">
                    <Briefcase className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    Personnel Office, Administration Center, 401 Orchard Street — {DISTRICT.hours}
                  </p>
                </div>
              </CardContent>
            </Card>
            <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
              Materials submitted for employment are kept on active file for one school year.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
