"use client";

import { IMAGES } from "@/lib/images";
import { ENROLLMENT } from "@/lib/district";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, CalendarDays, CheckCircle2, MapPin, Phone } from "lucide-react";

const KINDERGARTEN_DATE = "February 2, 2027";

function EmphasizeDate({ text, date }: { text: string; date: string }) {
  const idx = text.indexOf(date);
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <strong className="font-bold text-primary">{date}</strong>
      {text.slice(idx + date.length)}
    </>
  );
}

export function EnrollmentView({ navigate }: { navigate: (to: string) => void }) {
  const kInfo = ENROLLMENT.kindergartenInfo;

  return (
    <>
      <PageHero
        title="Enrollment & Registration"
        subtitle="Welcome to Cedar Grove — enrolling new students for the 2026-27 and 2027-28 school years"
        image={IMAGES.classroom}
        alt="Cedar Grove elementary students raising their hands during a classroom lesson"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Enrollment" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Kindergarten highlight banner ---------- */}
        <section aria-label="Kindergarten registration">
          <div className="grid gap-6 rounded-md border border-gold bg-gold/15 p-5 sm:p-6 lg:grid-cols-[1fr_280px]">
            <div className="flex items-start gap-4">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-gold sm:flex">
                <CalendarDays className="h-5 w-5 text-primary" aria-hidden />
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-primary">
                  2027-28 Kindergarten Registration
                </h2>
                <div className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-foreground/85">
                  <p>
                    <span className="font-semibold text-primary">Age requirement: </span>
                    {kInfo.cutoff}
                  </p>
                  <p>
                    <span className="font-semibold text-primary">Registration opens: </span>
                    <EmphasizeDate text={kInfo.opens} date={KINDERGARTEN_DATE} />
                  </p>
                  <p>
                    <span className="font-semibold text-primary">Screening: </span>
                    {kInfo.screening}
                  </p>
                </div>
              </div>
            </div>
            <img
              src={IMAGES.elementaryClassroom}
              alt="Kindergarten students practicing handwriting together in an elementary classroom"
              className="h-44 w-full rounded-sm border border-gold/40 object-cover lg:h-full"
              loading="lazy"
            />
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- How to enroll + required documents ---------- */}
        <section className="grid gap-10 lg:grid-cols-5" aria-label="How to enroll and required documents">
          <div className="lg:col-span-3">
            <SectionHeading kicker="Step by Step" title="How to Enroll" />
            <ol>
              {ENROLLMENT.steps.map((s, i) => (
                <li key={s.title} className="relative flex gap-4 pb-8 last:pb-0 sm:gap-5">
                  {i < ENROLLMENT.steps.length - 1 && (
                    <span
                      className="absolute left-[19px] top-11 h-[calc(100%-4.75rem)] w-0.5 bg-gold/60 sm:left-5"
                      aria-hidden
                    />
                  )}
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-display text-[15px] font-bold text-white">
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-display text-[16px] font-bold text-primary">{s.title}</h3>
                    <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-foreground/80">
                      {s.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-2">
            <SectionHeading kicker="Before You Begin" title="Required Documents" />
            <Card>
              <CardContent className="p-5">
                <ul className="space-y-3">
                  {ENROLLMENT.documents.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                      <span className="text-[14px] leading-relaxed text-foreground/85">{d}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
              Originals are verified at your placement appointment and returned the same day.
            </p>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- FAQs ---------- */}
        <section aria-label="Frequently asked questions">
          <SectionHeading kicker="Common Questions" title="Frequently Asked Questions" />
          <Accordion
            type="single"
            collapsible
            className="rounded-md border border-border bg-card px-5"
          >
            {ENROLLMENT.faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left font-display text-[15px] font-semibold text-primary hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-[14px] leading-relaxed text-foreground/80">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Attendance zones ---------- */}
        <section aria-label="Attendance zones">
          <SectionHeading kicker="Which School?" title="Attendance Zones" />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-md border border-border bg-secondary/40 p-5">
              <h3 className="font-display text-[16px] font-bold text-primary">
                Willow Lane Elementary School
              </h3>
              <p className="mt-2 flex items-start gap-2 text-[14px] leading-relaxed text-foreground/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                Serves the western side of the Borough of Cedar Grove and Willow Township (grades
                K-5).
              </p>
            </div>
            <div className="rounded-md border border-border bg-secondary/40 p-5">
              <h3 className="font-display text-[16px] font-bold text-primary">
                Fox Meadow Elementary School
              </h3>
              <p className="mt-2 flex items-start gap-2 text-[14px] leading-relaxed text-foreground/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                Serves the eastern side of the Borough of Cedar Grove, Fox Township, and Chestnut
                Township (grades K-5).
              </p>
            </div>
          </div>
          <p className="mt-4 flex items-start gap-2 text-[14px] leading-relaxed text-foreground/80">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
            All middle and high school students attend Cedar Grove Middle School and Cedar Grove
            Area High School. Unsure of your zone? Call the district registrar at{" "}
            <strong className="whitespace-nowrap text-primary">(570) 555-0158</strong>.
          </p>
        </section>

        {/* ---------- Contact CTA ---------- */}
        <section className="mt-12 rounded-md border border-border bg-secondary/50 p-6 sm:p-8" aria-label="Contact the registrar">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-xl font-bold text-primary">Questions?</h2>
              <p className="mt-1.5 flex items-start gap-2 text-[14.5px] leading-relaxed text-foreground/85">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
                District Registrar — <strong className="whitespace-nowrap text-primary">(570) 555-0158</strong>,
                weekdays 8:00 AM - 4:00 PM, Administration Center, 401 Orchard Street.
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

export default EnrollmentView;
