"use client";

import { DistrictCrest } from "./district-crest";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, GraduationCap } from "lucide-react";
import { DISTRICT, SCHOOLS } from "@/lib/district";

const QUICK = [
  { label: "Enrollment & Registration", href: "#/enrollment" },
  { label: "Family Portal", href: "#/parents" },
  { label: "Staff Directory", href: "#/staff" },
  { label: "Employment Opportunities", href: "#/about#employment" },
  { label: "School Board", href: "#/board" },
  { label: "Golden Eagle Pass (65+)", href: "#/community" },
];

const DISTRICT_LINKS = [
  { label: "About Our District", href: "#/about" },
  { label: "Academics & Curriculum", href: "#/academics" },
  { label: "District News", href: "#/news" },
  { label: "Photo Gallery", href: "#/gallery" },
  { label: "Documents & Forms", href: "#/documents" },
  { label: "District Calendar", href: "#/calendar" },
  { label: "Athletics", href: "#/athletics" },
  { label: "Contact Us", href: "#/contact" },
];

export function SiteFooter({ navigate }: { navigate: (to: string) => void }) {
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(href);
  };
  return (
    <footer className="mt-auto bg-primary text-primary-foreground/90">
      {/* Main footer */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-2 lg:grid-cols-4">
        {/* About column */}
        <div>
          <div className="flex items-center gap-3">
            <DistrictCrest className="h-14 w-14" />
            <div>
              <p className="font-display text-lg font-bold leading-tight text-white">
                Cedar Grove Area
              </p>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                School District
              </p>
            </div>
          </div>
          <address className="mt-5 space-y-2 text-[13px] not-italic leading-relaxed">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
              <span>
                {DISTRICT.address}
                <br />
                {DISTRICT.city}, {DISTRICT.state} {DISTRICT.zip}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-gold" />
              <a href={`tel:${DISTRICT.phone}`} className="hover:text-gold hover:underline">
                {DISTRICT.phone}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-gold" />
              <a href={`mailto:${DISTRICT.email}`} className="hover:text-gold hover:underline">
                {DISTRICT.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-gold" />
              <span>{DISTRICT.hours}</span>
            </p>
          </address>
          <div className="mt-5 flex gap-2">
            {[
              { icon: Facebook, label: "Facebook" },
              { icon: Instagram, label: "Instagram" },
              { icon: Youtube, label: "YouTube" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#/"
                onClick={(e) => e.preventDefault()}
                aria-label={`${label} (opens in new tab on the live site)`}
                className="flex h-9 w-9 items-center justify-center rounded-sm border border-primary-foreground/25 transition hover:border-gold hover:bg-gold hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Schools column */}
        <nav aria-label="Schools">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
            Our Schools
          </h3>
          <ul className="mt-4 space-y-3 text-[13px]">
            {SCHOOLS.map((s) => (
              <li key={s.slug}>
                <button onClick={() => navigate(`#/schools/${s.slug}`)} className="text-left hover:text-gold hover:underline">
                  {s.name}
                </button>
                <span className="block text-[11px] text-primary-foreground/60">
                  {s.grades} · {s.enrollment.toLocaleString()} students
                </span>
              </li>
            ))}
          </ul>
        </nav>

        {/* Quick links column */}
        <nav aria-label="Quick links">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-[13px]">
            {QUICK.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={go(l.href)} className="hover:text-gold hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* District links column */}
        <nav aria-label="District">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold">
            District
          </h3>
          <ul className="mt-4 space-y-2.5 text-[13px]">
            {DISTRICT_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={go(l.href)} className="hover:text-gold hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-sm border border-primary-foreground/20 bg-primary-foreground/5 p-3 text-[12px] leading-relaxed">
            <p className="flex items-center gap-1.5 font-semibold text-gold">
              <GraduationCap className="h-3.5 w-3.5" /> Safe School Helpline
            </p>
            <p className="mt-1 text-primary-foreground/75">
              Report safety concerns anonymously 24/7: <span className="font-semibold text-white">1-800-555-0199</span>
            </p>
          </div>
        </nav>
      </div>

      {/* Legal strip */}
      <div className="border-t border-primary-foreground/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-[11.5px] text-primary-foreground/60 md:flex-row">
          <p>© 2025 {DISTRICT.name}. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {[
              "Accessibility Statement",
              "Non-Discrimination Policy",
              "Title IX",
              "Privacy Policy",
              "Website Feedback",
            ].map((t) => (
              <a key={t} href="#/" onClick={(e) => e.preventDefault()} className="hover:text-gold hover:underline">
                {t}
              </a>
            ))}
          </nav>
          <p>The Cedar Grove Area School District is an Equal Opportunity Employer.</p>
        </div>
      </div>
    </footer>
  );
}
