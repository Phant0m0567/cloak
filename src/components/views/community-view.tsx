"use client";

import { IMAGES } from "@/lib/images";
import { COMMUNITY } from "@/lib/district";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import {
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Dumbbell,
  FileCheck2,
  Fingerprint,
  GraduationCap,
  HandHeart,
  Landmark,
  Leaf,
  Ticket,
} from "lucide-react";

const PARTNERS = [
  {
    icon: BookOpen,
    name: "Cedar Grove Public Library",
    note: "Co-hosts monthly story walks at Fox Meadow and opens its research room for district history projects.",
  },
  {
    icon: Dumbbell,
    name: "Cedar Grove YMCA",
    note: "Operates CHAMPS before- and after-school care at both elementary schools.",
  },
  {
    icon: HandHeart,
    name: "Cedar Grove Rotary Club",
    note: "Sponsors the district spelling bee and awards eight senior scholarships each spring.",
  },
  {
    icon: Leaf,
    name: "Cedar Grove Conservation Society",
    note: "Maintains the Willow Lane nature trail and leads the annual fall tree planting.",
  },
  {
    icon: GraduationCap,
    name: "Susquehanna Valley Community College",
    note: "Hosts dual-enrollment courses and the district's annual college transition night.",
  },
  {
    icon: Landmark,
    name: "Cedar Grove Historical Society",
    note: "Leads the third-grade local history unit and archives district photographs.",
  },
];

const CLEARANCES = [
  {
    icon: FileCheck2,
    name: "PA Criminal History Record Check",
    act: "Act 34",
    detail: "Pennsylvania State Police background check. The fee is waived for volunteer positions.",
  },
  {
    icon: FileCheck2,
    name: "PA Child Abuse History Certification",
    act: "Act 151",
    detail: "Department of Human Services certification. The fee is waived for volunteer positions.",
  },
  {
    icon: Fingerprint,
    name: "FBI Federal Criminal History (Fingerprinting)",
    act: "Act 114",
    detail: "Fingerprint registration through the approved state vendor. The fee is waived for volunteers.",
  },
];

const VOLUNTEER_NOTES = [
  "Clearances are valid for five years from the date of issue.",
  "Submit original or copied certificates to the building office where you volunteer; the office logs them and reminds you at renewal.",
  "There is no cost to volunteers for any of the three clearances.",
];

export function CommunityView({ navigate }: { navigate: (to: string) => void }) {
  const townRows = [
    { label: "Population", value: COMMUNITY.town.population },
    { label: "Median Age", value: COMMUNITY.town.medianAge },
    { label: "Schools", value: COMMUNITY.town.schoolsInTown },
    { label: "Economy", value: COMMUNITY.town.economy },
  ];

  return (
    <>
      <PageHero
        title="Our Community"
        subtitle="Eleven thousand neighbors, one Eagle family"
        image={IMAGES.townAerial}
        alt="Aerial view of the Borough of Cedar Grove and the surrounding Susquehanna valley"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Community" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-12">
        {/* ---------- About ---------- */}
        <section aria-label="About the Cedar Grove area">
          <SectionHeading kicker="The Cedar Grove Area" title="One Eagle Family" />
          <p className="max-w-3xl text-[15px] leading-relaxed text-foreground/85">
            {COMMUNITY.about}
          </p>
        </section>

        <hr className="border-border" aria-hidden />

        {/* ---------- Programs ---------- */}
        <section id="programs" aria-labelledby="programs-heading" className="scroll-mt-24">
          <SectionHeading kicker="Get Involved" title="Community Programs" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMMUNITY.programs.map((p) => (
              <Card key={p.name} className="transition hover:border-gold/70 hover:shadow-md">
                <CardContent className="flex h-full flex-col gap-2 p-5">
                  <h3 className="font-display text-[16.5px] font-bold leading-snug text-primary">
                    {p.name}
                  </h3>
                  <div className="h-1 w-10 rounded-full bg-gold" aria-hidden />
                  <p className="text-[13px] leading-relaxed text-muted-foreground">{p.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <hr className="border-border" aria-hidden />

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          {/* ---------- Town snapshot ---------- */}
          <section id="town" aria-labelledby="town-heading" className="scroll-mt-24">
            <SectionHeading kicker="By The Numbers" title="Town Snapshot" />
            <Card className="p-6">
              <CardContent className="p-0">
                <dl className="divide-y divide-border">
                  {townRows.map((row) => (
                    <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-[150px_1fr] sm:gap-4">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground sm:pt-0.5">
                        {row.label}
                      </dt>
                      <dd className="text-[14px] leading-relaxed text-foreground/85">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </section>

          {/* ---------- Golden Eagle Pass ---------- */}
          <section aria-labelledby="gep-heading">
            <SectionHeading kicker="Seniors 65+" title="Golden Eagle Pass" />
            <div className="rounded-md border border-gold bg-gold/15 p-6">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-gold"
                >
                  <Ticket className="h-6 w-6" />
                </span>
                <div>
                  <h3 id="gep-heading" className="font-display text-xl font-bold text-primary">
                    Free Admission For Residents 65+
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-foreground/85">
                    District residents age 65 and older are admitted free to every home athletic
                    event, concert, and drama production. Apply at any school office with a photo ID
                    — passes are issued on the spot and never expire.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <hr className="border-border" aria-hidden />

        {/* ---------- Volunteer ---------- */}
        <section id="volunteer" aria-labelledby="volunteer-heading" className="scroll-mt-24">
          <SectionHeading kicker="PA Act 153 Clearances" title="Volunteer With Us" />
          <div className="grid gap-4 lg:grid-cols-[1fr_320px] lg:items-start">
            <Card className="p-6">
              <CardContent className="p-0">
                <p className="text-[13.5px] leading-relaxed text-foreground/85">
                  Every volunteer who works directly with students completes Pennsylvania&rsquo;s Act
                  153 clearance package — free of charge for volunteers. The three required
                  clearances are:
                </p>
                <ul className="mt-4 space-y-4">
                  {CLEARANCES.map((c) => (
                    <li key={c.act} className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary text-gold"
                      >
                        <c.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-[14.5px] font-semibold text-primary">
                          {c.name}{" "}
                          <span className="ml-1 rounded-sm bg-gold/90 px-1.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-primary">
                            {c.act}
                          </span>
                        </p>
                        <p className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">
                          {c.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 space-y-2 border-t border-border pt-4">
                  {VOLUNTEER_NOTES.map((n) => (
                    <li key={n} className="flex items-start gap-2 text-[13px] leading-relaxed text-foreground/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                      {n}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <div className="rounded-md border border-border bg-secondary/50 p-5">
              <CalendarCheck className="h-6 w-6 text-gold" aria-hidden />
              <h3 className="mt-3 font-display text-[15.5px] font-bold text-primary">
                Field-Trip Chaperones
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-foreground/80">
                Chaperones must have all clearances on file at least two weeks before the trip.
                Building offices process submissions in the order received, so plan ahead for
                popular fall and spring outings.
              </p>
              <p className="mt-3 text-[13px] leading-relaxed text-foreground/80">
                Ready to volunteer? Call the main office of any school and ask for the volunteer
                coordinator.
              </p>
            </div>
          </div>
        </section>

        <hr className="border-border" aria-hidden />

        {/* ---------- Partners ---------- */}
        <section id="partners" aria-labelledby="partners-heading" className="scroll-mt-24">
          <SectionHeading kicker="Thank You" title="Community Partners" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERS.map((p) => (
              <Card key={p.name} className="transition hover:border-gold/70 hover:shadow-sm">
                <CardContent className="flex h-full items-start gap-3 p-4">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary text-gold"
                  >
                    <p.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-semibold text-primary">{p.name}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{p.note}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default CommunityView;
