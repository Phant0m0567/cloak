"use client";

import { IMAGES } from "@/lib/images";
import { NUTRITION } from "@/lib/district";
import { PageHero, GoldRule } from "@/components/site/page-hero";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Apple,
  CalendarDays,
  Clock,
  Croissant,
  Info,
  Leaf,
  Mail,
  Phone,
  UtensilsCrossed,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Food & Nutrition Services — #/nutrition                             */
/* ------------------------------------------------------------------ */

function SectionHeader({
  id,
  kicker,
  title,
}: {
  id: string;
  kicker?: string;
  title: string;
}) {
  return (
    <div className="mb-5">
      {kicker && (
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{kicker}</p>
      )}
      <h2 id={id} className="font-display text-2xl font-bold text-primary sm:text-[28px]">
        {title}
      </h2>
    </div>
  );
}

export default function NutritionView({ navigate }: { navigate: (to: string) => void }) {
  return (
    <>
      <PageHero
        image={IMAGES.cafeteriaLine}
        alt="Students going through the cafeteria serving line with their lunch trays"
        title="Food & Nutrition Services"
        subtitle="Balanced meals, welcoming cafeterias, and universal free breakfast in every school"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Food & Nutrition" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Intro ---------- */}
        <section aria-labelledby="nutrition-intro-heading" className="max-w-3xl">
          <SectionHeader
            id="nutrition-intro-heading"
            kicker="Fueling Learning"
            title="Well-Fed Students Are Ready to Learn"
          />
          <div className="space-y-4 text-[15px] leading-relaxed text-foreground/85">
            <p>
              The Food &amp; Nutrition Services team prepares roughly 1,600 breakfasts and lunches
              every school day across our four buildings. Menus are planned by a registered
              dietitian to meet or exceed the USDA nutrition standards for the National School
              Lunch and School Breakfast Programs, and every meal includes a fruit or vegetable
              and low-fat or fat-free milk.
            </p>
            <p>
              Families are always welcome — adult lunches are available in every cafeteria, and
              our managers are glad to talk through ingredients, dietary accommodations, and the
              daily offerings posted in each building.
            </p>
          </div>
          <GoldRule className="mt-6" />
        </section>

        {/* ---------- CEP highlight callout ---------- */}
        <section aria-labelledby="cep-heading" className="mt-10 scroll-mt-24">
          <div className="rounded-md border border-gold bg-gold/15 p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-gold sm:flex">
                <Croissant className="h-5 w-5 text-primary" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">
                  Community Eligibility Provision
                </p>
                <h2
                  id="cep-heading"
                  className="mt-1 font-display text-lg font-bold text-primary sm:text-xl"
                >
                  Universal Free Breakfast for ALL Students
                </h2>
                <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-foreground/85">
                  Beginning November 2, 2026, a complete breakfast is free for every student in
                  every Cedar Grove Area School District building — no household application
                  required. Because the district qualifies for the Community Eligibility
                  Provision (CEP), students simply report to the cafeteria before school, take a
                  full meal, and head to class. No forms, no fees, no stigma.
                </p>
                <p className="mt-3 flex items-start gap-2 text-[13.5px] font-medium text-foreground/80">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {NUTRITION.breakfastNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Meal prices ---------- */}
        <section aria-labelledby="prices-heading">
          <SectionHeader id="prices-heading" kicker="2026-27 School Year" title="Meal Prices" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {NUTRITION.prices.map((p) => {
              const isCEP = p.value.includes("CEP") || (p.note?.includes("CEP") ?? false);
              return (
                <Card
                  key={p.label}
                  className={`gap-0 pb-0 ${isCEP ? "border-gold bg-gold/5" : ""}`}
                >
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[14px] font-semibold text-foreground/85">{p.label}</h3>
                      {isCEP && (
                        <span className="rounded-sm bg-gold px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide text-primary">
                          CEP
                        </span>
                      )}
                    </div>
                    <p className="mt-3 font-display text-2xl font-bold text-primary">{p.value}</p>
                    {p.note && (
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                        {p.note}
                      </p>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Monthly lunch menu ---------- */}
        <section aria-labelledby="menus-heading">
          <SectionHeader id="menus-heading" kicker="This Month" title="December Lunch Menu" />
          <p className="mb-8 max-w-3xl text-[14px] leading-relaxed text-foreground/80">
            Menus below cover all four buildings; the alternate line lists the daily second
            choice. Milk, fresh fruit, and the salad bar at the middle and high school are
            offered with every lunch. Menu items are subject to change based on supply
            availability — the date-mounted menu in each cafeteria is always the final word.
          </p>
          <div className="space-y-10">
            {NUTRITION.menus.map((menu) => (
              <div key={menu.week}>
                <h3 className="flex items-center gap-2 font-display text-[17px] font-bold text-primary">
                  <CalendarDays className="h-5 w-5 shrink-0 text-gold" aria-hidden />
                  Week of {menu.week}
                </h3>
                <div className="mt-3 overflow-hidden rounded-md border border-border bg-card">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-secondary/60 hover:bg-secondary/60">
                        <TableHead className="w-24 px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                          Day
                        </TableHead>
                        <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                          Lunch
                        </TableHead>
                        <TableHead className="px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-primary">
                          Alternate
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {menu.days.map((d) => (
                        <TableRow key={`${menu.week}-${d.day}`}>
                          <TableCell className="px-4 py-3 font-semibold text-primary">{d.day}</TableCell>
                          <TableCell className="px-4 py-3 text-[13.5px] leading-relaxed">
                            {d.lunch}
                          </TableCell>
                          <TableCell className="px-4 py-3 text-[13.5px] text-muted-foreground">
                            {d.alt || "—"}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 flex items-start gap-2 rounded-md border border-border bg-secondary/50 p-4 text-[13px] leading-relaxed text-foreground/80">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
            <span>
              <span className="font-semibold text-primary">Breakfast service: </span>
              {NUTRITION.breakfastNote}
            </span>
          </p>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Program details ---------- */}
        <section aria-labelledby="program-heading">
          <SectionHeader
            id="program-heading"
            kicker="How the Program Works"
            title="National School Lunch & Breakfast Programs"
          />
          <Card className="gap-0 pb-0">
            <CardContent className="flex items-start gap-4 p-6">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-primary sm:flex">
                <UtensilsCrossed className="h-5 w-5 text-gold" aria-hidden />
              </span>
              <p className="max-w-3xl text-[14.5px] leading-relaxed text-foreground/85">
                {NUTRITION.note}
              </p>
            </CardContent>
          </Card>
          <p className="mt-4 flex items-start gap-2 text-[13.5px] leading-relaxed text-foreground/80">
            <Apple className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
            A la carte items — bottled water, extra milk, and snack sides — meet the federal
            Smart Snacks standards. Students may pay with cash or through the{" "}
            <button
              onClick={() => navigate("#/parents")}
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              Family Portal
            </button>{" "}
            meal-account system; balances carry over from year to year.
          </p>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Wellness policy ---------- */}
        <section aria-labelledby="wellness-heading">
          <SectionHeader id="wellness-heading" kicker="Policy 246" title="Student Wellness" />
          <Card className="gap-0 pb-0">
            <CardContent className="flex items-start gap-4 p-6">
              <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-gold sm:flex">
                <Leaf className="h-5 w-5 text-primary" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-[16px] font-bold text-primary">
                  Student Wellness Policy (Policy 246)
                </h3>
                <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-foreground/85">
                  {NUTRITION.wellness}
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <hr className="my-12 border-border" aria-hidden />

        {/* ---------- Contact ---------- */}
        <section aria-labelledby="nutrition-contact-heading">
          <SectionHeader
            id="nutrition-contact-heading"
            kicker="We're Here to Help"
            title="Contact Food & Nutrition Services"
          />
          <Card className="border-border bg-secondary/50 shadow-none">
            <CardContent className="grid items-start gap-6 p-6 lg:grid-cols-[auto_1fr_auto] lg:items-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-sm bg-primary">
                <UtensilsCrossed className="h-6 w-6 text-gold" aria-hidden />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-primary">
                  {NUTRITION.contacts.director}
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-foreground/80">
                  Questions about menus, special dietary needs, a la carte accounts, or catering
                  for school events? The Food Service Office in the Administration Center is open
                  weekdays during district hours.
                </p>
              </div>
              <div className="space-y-2 text-[13.5px] font-medium lg:text-right">
                <a
                  href={`tel:${NUTRITION.contacts.phone.replace(/[^0-9]/g, "")}`}
                  className="flex items-center gap-2 text-primary hover:underline lg:justify-end"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {NUTRITION.contacts.phone}
                </a>
                <a
                  href={`mailto:${NUTRITION.contacts.email}`}
                  className="flex items-center gap-2 text-primary hover:underline lg:justify-end"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden />
                  {NUTRITION.contacts.email}
                </a>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </>
  );
}
