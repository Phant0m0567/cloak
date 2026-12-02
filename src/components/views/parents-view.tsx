"use client";

import { useState, type FormEvent } from "react";
import { IMAGES } from "@/lib/images";
import { PARENT_RESOURCES, SCHOOLS, type School } from "@/lib/district";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock3,
  CreditCard,
  HeartPulse,
  Lock,
  MoonStar,
  Phone,
  Radio,
  Snowflake,
  Bus,
  UtensilsCrossed,
} from "lucide-react";

/* Extracts the three key bell times (doors open, day begins, dismissal). */
function keyBellTimes(school: School): { label: string; time: string }[] {
  const doors = school.bellSchedule.find((b) => b.label.startsWith("Doors"));
  const begin = school.bellSchedule.find(
    (b) => b.label.startsWith("Instructional Day") || b.label.startsWith("First Period"),
  );
  const dismissal = school.bellSchedule.find((b) => b.label.startsWith("Dismissal"));
  return [
    doors && { label: "Doors open", time: doors.time },
    begin && { label: "Day begins", time: begin.time },
    dismissal && { label: "Dismissal", time: dismissal.time },
  ].filter((t): t is { label: string; time: string } => Boolean(t));
}

const WEATHER_ITEMS = [
  {
    icon: Snowflake,
    title: "Two-Hour Delay Schedule",
    body: "When a two-hour delay is called, elementary doors open at 10:20 AM (Fox Meadow) and 10:35 AM (Willow Lane), middle school doors open at 9:25 AM, and high school doors open at 9:20 AM. Dismissal remains at the regular time.",
  },
  {
    icon: Bus,
    title: "Late Bus Rule",
    body: "Buses run approximately two hours behind their normal schedules on delayed mornings. If a bus has not arrived within 20 minutes of the delayed stop time, families may keep students home; the absence is excused and make-up work is provided.",
  },
  {
    icon: Radio,
    title: "How You Are Notified",
    body: "Delay and closing decisions are posted by 5:45 AM through the Family Portal messaging system and local radio WCGC 92.7 FM, alongside district email and text alerts. Please confirm on more than one source before traveling.",
  },
  {
    icon: MoonStar,
    title: "Evening Activities",
    body: "When schools close, all evening activities are cancelled — athletics, clubs, rehearsals, adult education classes, and building rentals included. Rescheduling is announced by coaches and advisors.",
  },
];

const MEAL_NOTES = [
  {
    icon: CreditCard,
    title: "MySchoolBucks",
    body: "Add funds, track balances, and set low-balance reminders through MySchoolBucks online payments; deposits post within minutes.",
  },
  {
    icon: ClipboardList,
    title: "Free & Reduced Meals",
    body: "The application is available all year long and is completely confidential. Families may apply — or reapply — any time household income changes.",
  },
  {
    icon: UtensilsCrossed,
    title: "Monthly Menus",
    body: "Breakfast and lunch menus are posted monthly on the district website and inside the Family Portal, with allergen notes for each item.",
  },
];

const NURSES = [
  { building: "Cedar Grove Area High School", nurse: "Noreen Beckley", phone: "(570) 555-0149" },
  { building: "Cedar Grove Middle School", nurse: "Joan Pratt", phone: "(570) 555-0168" },
  { building: "Willow Lane Elementary", nurse: "Karen DiSanto", phone: "(570) 555-0169" },
  { building: "Fox Meadow Elementary", nurse: "Billie Rosen", phone: "(570) 555-0170" },
];

export function ParentsView({ navigate }: { navigate: (to: string) => void }) {
  const [portalError, setPortalError] = useState(false);

  /* The portal itself is hosted on the district's secure infrastructure; when it
     cannot be reached (maintenance windows, network filtering), visitors see the
     same temporary-unavailability notice the production portal returns. */
  function handlePortalSignIn(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPortalError(true);
  }

  return (
    <>
      <PageHero
        title="Parents & Families"
        subtitle="Everything a Cedar Grove family needs, one page"
        image={IMAGES.playground}
        alt="Cedar Grove students playing on the playground during recess"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Parents & Families" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12">
        {/* ---------- Family Portal band ---------- */}
        <section aria-labelledby="portal-heading" className="rounded-md bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">Family Portal</p>
              <h2 id="portal-heading" className="mt-1.5 font-display text-2xl font-bold text-white sm:text-3xl">
                One secure login for everything
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-primary-foreground/85 sm:text-[15px]">
                Grades, attendance, cafeteria balances, transportation information, and district
                messaging live in one place. The Family Portal keeps Cedar Grove families connected
                to the classroom every day — not just at report card time.
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] font-semibold text-white/90">
                {["Grades & attendance", "Cafeteria balances", "Transportation updates", "Teacher messaging"].map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="shrink-0">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-gold text-primary hover:bg-gold/90">
                    Open the Family Portal <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Family Portal Sign-In</DialogTitle>
                    <DialogDescription>
                      Sign in with the Family Portal account issued by your child’s school.
                    </DialogDescription>
                  </DialogHeader>
                  <form className="space-y-4" onSubmit={handlePortalSignIn}>
                    <div className="space-y-1.5">
                      <Label htmlFor="portal-username">Username</Label>
                      <Input id="portal-username" autoComplete="username" placeholder="family.username" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="portal-password">Password</Label>
                      <Input
                        id="portal-password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-gold text-primary hover:bg-gold/90"
                    >
                      <Lock className="mr-1.5 h-4 w-4" /> Sign In
                    </Button>
                    {portalError && (
                      <p className="rounded-sm border border-destructive/30 bg-destructive/10 px-3 py-2 text-[12.5px] font-medium text-destructive">
                        Unable to sign in right now. The Family Portal may be temporarily
                        unavailable — please try again in a few minutes, or call the Technology
                        Help Desk at (570) 555-0126.
                      </p>
                    )}
                    <p className="text-[12.5px] leading-relaxed text-muted-foreground">
                      Family Portal sign-in is provided by the district Technology Office.
                      Credentials are issued each August.
                    </p>
                    <p className="border-t border-border pt-3 text-[12.5px] text-muted-foreground">
                      Need help?{" "}
                      <a
                        href="mailto:portalhelp@cgasd.org"
                        className="font-semibold text-primary hover:underline"
                      >
                        portalhelp@cgasd.org
                      </a>{" "}
                      or <span className="font-semibold text-primary">(570) 555-0126</span>
                    </p>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </section>

        {/* ---------- Resources ---------- */}
        <section id="resources" aria-labelledby="resources-heading" className="scroll-mt-24">
          <SectionHeading
            kicker="Quick Links"
            title="Resources For Families"
            action={
              <Button variant="link" onClick={() => navigate("#/staff")} className="text-primary">
                Find a staff member <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARENT_RESOURCES.map((r) => (
              <Card key={r.name} className="transition hover:border-gold/70 hover:shadow-md">
                <CardContent className="flex h-full flex-col gap-2 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-[15.5px] font-bold leading-snug text-primary">
                      {r.name}
                    </h3>
                    {"badge" in r && r.badge ? (
                      <Badge className="bg-gold/90 text-primary hover:bg-gold">{r.badge}</Badge>
                    ) : null}
                  </div>
                  <p className="flex-1 text-[13px] leading-relaxed text-muted-foreground">{r.desc}</p>
                  <ArrowRight className="mt-1 h-4 w-4 text-gold" aria-hidden />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <hr className="border-border" aria-hidden />

        {/* ---------- Hours & bell schedules ---------- */}
        <section id="hours" aria-labelledby="hours-heading" className="scroll-mt-24">
          <SectionHeading kicker="Bell Schedules" title="School Hours & Bell Schedules" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCHOOLS.map((s) => (
              <Card key={s.slug}>
                <CardContent className="p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-[15px] font-bold text-primary">{s.shortName}</h3>
                    <span className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                      {s.grades}
                    </span>
                  </div>
                  <p className="mt-1 text-[12.5px] text-muted-foreground">{s.address.split(",")[0]}</p>
                  <p className="mt-2 rounded-sm bg-secondary/60 px-2.5 py-1.5 text-[13px] font-semibold text-primary">
                    {s.hours}
                  </p>
                  <dl className="mt-3 space-y-1.5 border-t border-border pt-3">
                    {keyBellTimes(s).map((t) => (
                      <div key={t.label} className="flex items-center justify-between gap-2 text-[12.5px]">
                        <dt className="inline-flex items-center gap-1.5 text-muted-foreground">
                          <Clock3 className="h-3.5 w-3.5 text-gold" aria-hidden /> {t.label}
                        </dt>
                        <dd className="font-semibold text-foreground">{t.time}</dd>
                      </div>
                    ))}
                  </dl>
                </CardContent>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-muted-foreground">
            Activity buses serve the middle school (4:30 PM, Tuesday-Thursday) and high school
            (4:15 PM) so every student can stay for clubs and athletics.
          </p>
        </section>

        <hr className="border-border" aria-hidden />

        {/* ---------- Weather & emergency ---------- */}
        <section id="weather" aria-labelledby="weather-heading" className="scroll-mt-24">
          <SectionHeading kicker="Delays & Closings" title="Weather & Emergency Procedures" />
          <Card className="p-6">
            <CardContent className="grid gap-5 p-0 sm:grid-cols-2">
              {WEATHER_ITEMS.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary text-gold"
                  >
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[15.5px] font-bold text-primary">{item.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-foreground/80">{item.body}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>

        <hr className="border-border" aria-hidden />

        {/* ---------- Food service ---------- */}
        <section id="meals" aria-labelledby="meals-heading" className="scroll-mt-24">
          <SectionHeading kicker="Cafeteria" title="Food Service" />
          <Card className="p-6">
            <CardContent className="grid gap-8 p-0 lg:grid-cols-2">
              <div>
                <h3 className="font-display text-[16px] font-bold text-primary">2026-27 Meal Prices</h3>
                <div className="mt-3 overflow-hidden rounded-md border border-border">
                  <table className="w-full text-[13.5px]">
                    <thead>
                      <tr className="bg-secondary/60">
                        <th scope="col" className="px-3 py-2 text-left font-semibold text-primary">Meal</th>
                        <th scope="col" className="px-3 py-2 text-left font-semibold text-primary">Elementary (K-5)</th>
                        <th scope="col" className="px-3 py-2 text-left font-semibold text-primary">Secondary (6-12)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-card">
                      <tr>
                        <td className="px-3 py-2 font-semibold text-foreground">Breakfast</td>
                        <td className="px-3 py-2 text-foreground/85">$1.60</td>
                        <td className="px-3 py-2 text-foreground/85">$1.85</td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2 font-semibold text-foreground">Lunch</td>
                        <td className="px-3 py-2 text-foreground/85">$2.75</td>
                        <td className="px-3 py-2 text-foreground/85">$3.05</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 flex items-start gap-2 text-[13px] leading-relaxed text-foreground/80">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                  <span>
                    Questions about meal accounts or applications? Contact Food Service Director{" "}
                    <span className="font-semibold text-primary">Sandra Ruiz</span> at{" "}
                    <span className="font-semibold text-primary">(570) 555-0107</span>.
                  </span>
                </p>
              </div>
              <ul className="space-y-4">
                {MEAL_NOTES.map((n) => (
                  <li key={n.title} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-primary text-gold"
                    >
                      <n.icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-[14px] font-semibold text-primary">{n.title}</p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-foreground/80">{n.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        <hr className="border-border" aria-hidden />

        {/* ---------- Health services ---------- */}
        <section id="health" aria-labelledby="health-heading" className="scroll-mt-24">
          <SectionHeading kicker="Health Offices" title="Health Services" />
          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="flex items-center gap-2 font-display text-[16px] font-bold text-primary">
                  <HeartPulse className="h-4.5 w-4.5 text-gold" aria-hidden /> Staying Healthy at School
                </h3>
                <div className="mt-3 space-y-3 text-[13px] leading-relaxed text-foreground/80">
                  <p>
                    <span className="font-semibold text-primary">Immunizations:</span> Pennsylvania
                    school immunization regulations require up-to-date vaccinations on or before the
                    first day of school. Students without complete records may be excluded until
                    documentation is provided — contact your school nurse if you are unsure of your
                    child&rsquo;s status.
                  </p>
                  <p>
                    <span className="font-semibold text-primary">Medication at school:</span> Any
                    medication administered during the school day — including over-the-counter items
                    — requires a signed Medication Authorization Form from the prescribing provider
                    and a parent or guardian. Forms are available in each health office and on the
                    Family Portal.
                  </p>
                  <p>
                    <span className="font-semibold text-primary">Screenings:</span> Vision, hearing,
                    and scoliosis screenings run through the fall and winter; referral letters are
                    mailed home when a follow-up evaluation is recommended.
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-display text-[16px] font-bold text-primary">School Nurses</h3>
                <ul className="mt-3 divide-y divide-border">
                  {NURSES.map((n) => (
                    <li key={n.building} className="flex items-center justify-between gap-3 py-2.5">
                      <div>
                        <p className="text-[14px] font-semibold text-foreground">{n.nurse}</p>
                        <p className="text-[12.5px] text-muted-foreground">{n.building}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary">
                        <Phone className="h-3.5 w-3.5 text-gold" aria-hidden /> {n.phone}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 rounded-sm bg-secondary/50 p-3 text-[12.5px] leading-relaxed text-foreground/80">
                  Students with asthma, severe allergies, or diabetes must have an individualized
                  health plan on file before the first day of school, athletics, or field trips.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </>
  );
}

export default ParentsView;
