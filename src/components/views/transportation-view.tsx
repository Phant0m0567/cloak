"use client";

import { IMAGES } from "@/lib/images";
import { TRANSPORTATION } from "@/lib/district";
import { PageHero, GoldRule } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  BusFront,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
  School,
  User,
} from "lucide-react";
import type { ReactNode } from "react";

/* ------------------------------------------------------------------ */
/* Transportation — #/transportation                                   */
/* ------------------------------------------------------------------ */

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

/* Route stops are stored as "Stop name — 7:38 AM"; split on the final
   em dash so the pickup time can be emphasized. Stops without a time
   render as a single line. */
function splitStop(stop: string): { name: string; time: string } {
  const idx = stop.lastIndexOf(" — ");
  if (idx === -1) return { name: stop, time: "" };
  return { name: stop.slice(0, idx), time: stop.slice(idx + 3) };
}

export default function TransportationView({ navigate }: { navigate: (to: string) => void }) {
  const contactParts = TRANSPORTATION.contact.split(" — ");
  const contactName = contactParts[0] ?? TRANSPORTATION.contact;
  const contactPhone =
    contactParts.find((p) => p.trim().startsWith("("))?.trim() ?? "(570) 555-0108";
  const contactEmail = contactParts.find((p) => p.includes("@"))?.trim() ?? "bussing@cgasd.org";
  const contactTitle = contactName.includes(",")
    ? contactName.slice(contactName.indexOf(",") + 1).trim()
    : "";
  const contactWho = contactName.includes(",") ? contactName.slice(0, contactName.indexOf(",")) : contactName;

  return (
    <>
      <PageHero
        image={IMAGES.busFleet}
        alt="Cedar Grove Area School District buses parked in rows at the Transportation Center"
        title="Transportation"
        subtitle="48 buses and 6 vans covering 142 square miles — the largest district by area in Bradford County"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Transportation" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Intro ---------- */}
        <section aria-labelledby="transportation-intro-heading" className="max-w-3xl">
          <SectionHeader
            id="transportation-intro-heading"
            kicker="Getting Eagles to School"
            title="Safe Routes, Every School Day"
          />
          <div className="space-y-4 text-[15px] leading-relaxed text-foreground/85">
            <p>
              Transportation for the Cedar Grove Area School District is provided by{" "}
              <strong className="text-primary">{TRANSPORTATION.provider}</strong>. Our drivers
              cover borough streets and township roads each morning and afternoon, delivering
              students to two neighborhood elementary schools, the middle school, the high
              school, and the Northern Tier Career Center.
            </p>
            <p>
              Families are asked to review stop times before the first day of school and to
              check this page for seasonal updates. Working together — drivers, families, and
              students — keeps every ride safe from the first pick-up to the last drop-off.
            </p>
          </div>
          <GoldRule className="mt-6" />
        </section>

        {/* ---------- Provider & contact ---------- */}
        <section aria-labelledby="provider-heading" className="mt-10 scroll-mt-24">
          <h2 id="provider-heading" className="sr-only">
            Transportation provider, office, and contact information
          </h2>
          <div className="grid gap-5 lg:grid-cols-3">
            <Card className="gap-0 pb-0">
              <CardContent className="p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold">
                  <BusFront className="h-5 w-5 text-primary" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-bold text-primary">
                  Our Fleet
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">
                  {TRANSPORTATION.provider}
                </p>
              </CardContent>
            </Card>
            <Card className="gap-0 pb-0">
              <CardContent className="p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold">
                  <MapPin className="h-5 w-5 text-primary" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-bold text-primary">
                  Transportation Center
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">
                  {TRANSPORTATION.office}
                </p>
              </CardContent>
            </Card>
            <Card className="gap-0 pb-0">
              <CardContent className="p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-sm bg-gold">
                  <User className="h-5 w-5 text-primary" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-[15px] font-bold text-primary">
                  {contactWho}
                </h3>
                {contactTitle && (
                  <p className="mt-2 text-[13.5px] leading-relaxed text-foreground/80">
                    {contactTitle}
                  </p>
                )}
                <div className="mt-3 space-y-2 text-[13px] font-medium">
                  <a
                    href={`tel:${contactPhone.replace(/[^0-9]/g, "")}`}
                    className="flex items-center gap-2 text-primary hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    {contactPhone}
                  </a>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="flex items-center gap-2 text-primary hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                    {contactEmail}
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- 2-hour delay procedure ---------- */}
        <section aria-labelledby="delay-heading" className="scroll-mt-24">
          <div className="rounded-md border border-gold bg-gold/15 p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-gold sm:flex">
                <Clock className="h-5 w-5 text-primary" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                  Weather &amp; Emergencies
                </p>
                <h2
                  id="delay-heading"
                  className="mt-1 font-display text-lg font-bold text-primary sm:text-xl"
                >
                  Two-Hour Delay Procedure
                </h2>
                <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-foreground/85">
                  {TRANSPORTATION.delayProcedure}
                </p>
                <p className="mt-3 flex items-start gap-2 text-[13px] font-medium text-foreground/75">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                  Quick math for families: add two hours to your printed pick-up time and plan to
                  be at the stop — the bus runs the delay schedule, not the regular one.
                </p>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Bus safety rules ---------- */}
        <section aria-labelledby="safety-heading">
          <SectionHeader id="safety-heading" kicker="Ride Safe" title="Bus Safety Rules" />
          <p className="mb-6 max-w-3xl text-[14px] leading-relaxed text-foreground/80">
            These rules are reviewed with students during the first week of school and posted in
            every bus. Riding the bus is a privilege, and the driver is in full charge of the
            vehicle at all times.
          </p>
          <ol className="grid gap-3 md:grid-cols-2">
            {TRANSPORTATION.rules.map((rule, i) => (
              <li
                key={rule}
                className="flex items-start gap-3 rounded-md border border-border bg-card p-4"
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-white"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <span className="text-[13.5px] leading-relaxed text-foreground/85">{rule}</span>
              </li>
            ))}
          </ol>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Route schedules ---------- */}
        <section id="routes" aria-labelledby="routes-heading" className="scroll-mt-24">
          <SectionHeader
            id="routes-heading"
            kicker="Schedules"
            title="Bus Routes & Stop Times"
            action={
              <Button variant="outline" onClick={() => navigate("#/contact")}>
                Contact the Transportation Center <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            }
          />
          <p className="mb-6 max-w-3xl text-[14px] leading-relaxed text-foreground/80">
            Morning pick-up times are listed for each stop. All routes converge on the borough
            campus for the middle and high school start; elementary transfer points are noted in
            the school line. Select a route to see its full stop list.
          </p>
          <Accordion
            type="single"
            collapsible
            defaultValue="route-0"
            className="rounded-md border border-border bg-card px-5"
          >
            {TRANSPORTATION.routes.map((route, i) => (
              <AccordionItem key={route.number} value={`route-${i}`}>
                <AccordionTrigger className="text-left hover:no-underline">
                  <span className="flex flex-wrap items-center gap-2.5 py-1">
                    <Badge className="bg-primary text-white hover:bg-primary">{route.number}</Badge>
                    <span className="font-display text-[15px] font-semibold text-primary">
                      {route.area}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-[14px] leading-relaxed text-foreground/80">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <p className="flex items-start gap-2">
                      <BusFront className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                      <span>
                        <span className="font-semibold text-foreground/90">Driver &amp; bus: </span>
                        {route.driver}
                      </span>
                    </p>
                    <p className="flex items-start gap-2">
                      <School className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                      <span>
                        <span className="font-semibold text-foreground/90">Serves: </span>
                        {route.school}
                      </span>
                    </p>
                  </div>
                  <ul className="mt-4 divide-y divide-border overflow-hidden rounded-md border border-border bg-secondary/40">
                    {route.stops.map((stop) => {
                      const { name, time } = splitStop(stop);
                      return (
                        <li
                          key={stop}
                          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2.5 text-[13px]"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                              aria-hidden
                            />
                            <span className="text-foreground/85">{name}</span>
                          </span>
                          {time && (
                            <span className="whitespace-nowrap font-semibold text-primary">
                              {time}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-5 flex items-start gap-2 text-[13px] leading-relaxed text-foreground/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
            {TRANSPORTATION.note}
          </p>
        </section>

        {/* ---------- Contact CTA ---------- */}
        <section
          className="mt-12 rounded-md border border-border bg-secondary/50 p-6 sm:p-8"
          aria-labelledby="transportation-cta-heading"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 id="transportation-cta-heading" className="font-display text-xl font-bold text-primary">
                Questions About Your Stop?
              </h2>
              <p className="mt-1.5 flex items-start gap-2 text-[14.5px] leading-relaxed text-foreground/85">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
                Requests for alternate stops, day-care transportation, or stop-time reviews go
                through Transportation Coordinator Doug Ellsworth at{" "}
                <span className="whitespace-nowrap font-semibold text-primary">
                  (570) 555-0108
                </span>
                .
              </p>
            </div>
            <Button onClick={() => navigate("#/contact")}>
              Contact Us <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
