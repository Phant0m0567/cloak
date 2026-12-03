"use client";

import { IMAGES } from "@/lib/images";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { FileText, Download, Landmark, BookOpen, ClipboardList, Utensils, BarChart3 } from "lucide-react";

type DocItem = {
  file: string;
  title: string;
  description: string;
  meta: string;
  size: string;
};

type DocGroup = { id: string; title: string; icon: typeof FileText; items: DocItem[] };

const GROUPS: DocGroup[] = [
  {
    id: "board",
    title: "Board & Governance",
    icon: Landmark,
    items: [
      {
        file: "board-agenda-december-2026.pdf",
        title: "Board Meeting Agenda — December 2026",
        description:
          "Regular meeting of the Board of School Directors, Monday, December 14, 2026, 7:00 PM in the District Board Room. Public comment is taken under item 8.",
        meta: "Posted December 4, 2026",
        size: "2 KB",
      },
      {
        file: "annual-report-2025-26.pdf",
        title: "Annual Report to the Community 2025-26",
        description:
          "Enrollment, staffing, academic results, facilities projects, and the general fund summary, prepared each fall for district residents.",
        meta: "Posted November 2026",
        size: "2 KB",
      },
    ],
  },
  {
    id: "handbooks",
    title: "Handbooks & Policies",
    icon: BookOpen,
    items: [
      {
        file: "student-handbook-2026-27.pdf",
        title: "Student & Family Handbook 2026-27 (Excerpt)",
        description:
          "Table of contents and key policy summaries: attendance, academics, student services, and the code of conduct. Full handbooks are issued at registration.",
        meta: "Updated August 2026",
        size: "2 KB",
      },
      {
        file: "acceptable-use-policy.pdf",
        title: "Policy 815 — Acceptable Use of Technology",
        description:
          "Plain-language summary of the district's technology policy for students and families, including prohibited uses and the appeals process.",
        meta: "Adopted August 2026",
        size: "2 KB",
      },
    ],
  },
  {
    id: "forms",
    title: "Forms",
    icon: ClipboardList,
    items: [
      {
        file: "transportation-stop-request.pdf",
        title: "Alternate Transportation Stop Request (Form T-4)",
        description:
          "Request a permanent stop change or care-provider transportation. Submit at least ten operating days in advance to the Transportation Office.",
        meta: "Revised August 2026",
        size: "2 KB",
      },
      {
        file: "volunteer-clearance-packet.pdf",
        title: "Volunteer Clearance Packet",
        description:
          "Pennsylvania clearances and district forms required before volunteering with students — chaperones, coaches' helpers, and event volunteers.",
        meta: "Revised September 2026",
        size: "2 KB",
      },
    ],
  },
  {
    id: "food-service",
    title: "Food Service",
    icon: Utensils,
    items: [
      {
        file: "free-reduced-meals-application.pdf",
        title: "Free & Reduced-Price Meals Application",
        description:
          "One application covers every student in a household. Approved families also receive fee waivers for testing and activities. Apply any time during the year.",
        meta: "School Year 2026-27",
        size: "2 KB",
      },
    ],
  },
  {
    id: "calendars",
    title: "Calendars",
    icon: BarChart3,
    items: [
      {
        file: "district-calendar-2026-27.pdf",
        title: "2026-27 District Calendar (One-Page Summary)",
        description:
          "Board-adopted key dates: first and last days, recesses, Act 80 early dismissals, and the order of snow make-up days.",
        meta: "Adopted March 9, 2026",
        size: "2 KB",
      },
    ],
  },
];

export function DocumentsView({ navigate }: { navigate: (to: string) => void }) {
  return (
    <>
      <PageHero
        title="Documents & Forms"
        subtitle="Public records, handouts, and forms families ask for most. Printed copies are available at any building office — just ask."
        image={IMAGES.library}
        alt="Shelves and study tables in the high school library media center"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Documents & Forms" }]}
        navigate={navigate}
      />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <SectionHeading
          kicker="Public Library"
          title="Download Center"
        />
        <div className="space-y-10">
          {GROUPS.map((group) => (
            <section key={group.id} aria-labelledby={`docs-${group.id}`}>
              <h2
                id={`docs-${group.id}`}
                className="flex items-center gap-2 border-b border-border pb-2 font-display text-lg font-bold text-primary"
              >
                <group.icon className="h-5 w-5 text-gold" aria-hidden />
                {group.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item.file}
                    className="flex flex-col gap-3 rounded-md border border-border bg-card p-4 shadow-sm transition hover:border-gold/60 sm:flex-row sm:items-center"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-secondary">
                      <FileText className="h-5 w-5 text-primary" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[14.5px] font-bold text-primary">{item.title}</p>
                      <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                      <p className="mt-1.5 text-[11.5px] font-medium text-muted-foreground/80">
                        PDF · {item.size} · {item.meta}
                      </p>
                    </div>
                    <a
                      href={`/documents/${item.file}`}
                      download
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-primary px-3.5 py-2 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
                    >
                      <Download className="h-3.5 w-3.5" /> Download
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-10 rounded-md border border-border bg-secondary/50 p-4 text-[13px] leading-relaxed text-muted-foreground">
          Board minutes, budget documents, and the district policy manual are available for public
          inspection at the District Office during regular hours, Monday-Friday, 7:30 AM - 4:30 PM,
          or by request to <span className="font-semibold text-primary">info@cgasd.org</span>.
          Right-to-know requests are handled under Pennsylvania&rsquo;s Right-to-Know Law (Policy 901).
        </p>
      </div>
    </>
  );
}
