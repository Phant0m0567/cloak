"use client";

import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { IMAGES } from "@/lib/images";
import { BOARD_MEMBERS, BOARD_MEETING_INFO } from "@/lib/district";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CalendarDays,
  MapPin,
  MessageSquareText,
  FileText,
  User,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";

/* Circular initials avatar, e.g. "EV" for Ellen Vozza */
function initials(name: string): string {
  const clean = name.replace(/^Dr\.\s+/, "");
  const parts = clean.split(" ");
  const first = parts[0]?.[0] ?? "";
  const last = parts[parts.length - 1]?.[0] ?? "";
  return (first + last).toUpperCase();
}

const MEETING_ROWS = [
  { icon: CalendarDays, label: "Meeting Schedule", text: BOARD_MEETING_INFO.schedule },
  { icon: MapPin, label: "Location", text: BOARD_MEETING_INFO.location },
  { icon: MessageSquareText, label: "Public Comment", text: BOARD_MEETING_INFO.publicComment },
  { icon: FileText, label: "Agendas & Minutes", text: BOARD_MEETING_INFO.agenda },
];

export default function BoardView({ navigate }: { navigate: (to: string) => void }) {
  return (
    <>
      <PageHero
        image={IMAGES.boardRoom}
        alt="School board members seated at the dais in the Administration Board Room"
        title="School Board"
        subtitle="Nine residents elected to represent Regions I, II, and III"
        crumbs={[
          { label: "Home", href: "#/" },
          { label: "School Board" },
        ]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 lg:py-12">
        {/* ---------- Intro ---------- */}
        <section aria-label="About the school board" className="max-w-3xl">
          <SectionHeading kicker="Governance" title="Your Board of School Directors" />
          <div className="space-y-4 text-[14.5px] leading-relaxed text-foreground/85">
            <p>
              The Cedar Grove Area School District Board of School Directors sets district policy,
              adopts the annual budget, and hires and evaluates the superintendent on behalf of the
              residents of the Borough of Cedar Grove and Chestnut, Fox, and Willow Townships.
              Directors are elected from three regions to staggered terms.
            </p>
            <p>
              The Board meets in public session on the second Tuesday of each month, with work
              sessions on the fourth Tuesday. Residents are welcome to attend and to address the
              Board during the public comment period.
            </p>
          </div>
        </section>

        <div className="mt-10 grid gap-10 lg:grid-cols-3">
          {/* ---------- Main column ---------- */}
          <div className="space-y-12 lg:col-span-2">
            {/* Members */}
            <section id="members" className="scroll-mt-24" aria-label="Board members">
              <SectionHeading
                kicker="Nine Directors"
                title="Board Members"
                action={
                  <span className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                    Regions I · II · III
                  </span>
                }
              />
              <div className="grid gap-5 sm:grid-cols-2">
                {BOARD_MEMBERS.map((m) => {
                  const officer = m.role === "Board President" || m.role === "Vice President";
                  return (
                    <Card key={m.name} className="p-5">
                      <CardContent className="flex items-start gap-4 p-0">
                        <div
                          aria-hidden
                          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-bold text-gold"
                        >
                          {initials(m.name)}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-[16px] font-bold leading-snug text-primary">
                            {m.name}
                          </h3>
                          <p
                            className={
                              officer
                                ? "mt-0.5 text-[13px] font-bold text-gold"
                                : "mt-0.5 text-[13px] text-muted-foreground"
                            }
                          >
                            {m.role}
                          </p>
                          <p className="mt-1.5 text-[12.5px] text-foreground/70">
                            {m.region} · Term expires {m.termEnd}
                          </p>
                          <p className="text-[12.5px] text-foreground/70">
                            {m.yearsOfService} years of service
                          </p>
                          <p className="mt-1.5 break-all text-[12px] text-muted-foreground">
                            {m.email}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>

            {/* Meetings */}
            <section id="meetings" className="scroll-mt-24" aria-label="Board meetings">
              <SectionHeading kicker="Open to the Public" title="Meetings & Agendas" />
              <Card className="p-6">
                <CardContent className="p-0">
                  <ul className="space-y-5">
                    {MEETING_ROWS.map(({ icon: Icon, label, text }) => (
                      <li key={label} className="flex gap-3">
                        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                            {label}
                          </p>
                          <p className="mt-1 text-[13.5px] leading-relaxed text-foreground/80">
                            {text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </section>

            {/* Recent Minutes */}
            <section id="minutes" className="scroll-mt-24" aria-label="Recent board minutes">
              <SectionHeading kicker="Records" title="Recent Minutes" />
              <ul className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
                {BOARD_MEETING_INFO.minutes2025.map((m) => (
                  <li key={m.date} className="flex gap-3 px-4 py-3.5">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    <div>
                      <p className="text-[13.5px] font-bold text-primary">{m.date}</p>
                      <p className="mt-0.5 text-[13px] leading-snug text-foreground/75">{m.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[12px] italic text-muted-foreground">
                Approved minutes are posted here following Board acceptance.
              </p>
            </section>
          </div>

          {/* ---------- Sidebar ---------- */}
          <aside className="space-y-6" aria-label="Board contact information">
            <Card className="p-6">
              <CardContent className="p-0">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                  Board Administration
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-primary">
                  Contact the Board
                </h3>
                <ul className="mt-4 space-y-3 text-[13.5px] text-foreground/80">
                  <li className="flex items-start gap-2.5">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    Robert Hollis, Board Secretary
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    (570) 555-0103
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                    board@cgasd.org
                  </li>
                </ul>
              </CardContent>
            </Card>

            <div className="rounded-md border border-border bg-secondary/50 p-5">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-primary">
                Public Comment
              </p>
              <p className="mt-2 text-[13px] leading-relaxed text-foreground/80">
                Residents wishing to address the Board sign in before 6:55 PM on regular meeting
                nights; comments are limited to three minutes. The full public comment procedure
                appears on each posted agenda.
              </p>
            </div>

            <div className="rounded-md border border-border bg-secondary/50 p-5 text-center">
              <p className="text-[13px] leading-relaxed text-foreground/80">
                Questions for a specific director, department, or school office?
              </p>
              <Button onClick={() => navigate("#/contact")} className="mt-3 w-full">
                District Contact Form <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
