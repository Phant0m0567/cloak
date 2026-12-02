"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { IMAGES } from "@/lib/images";
import {
  useEvents,
  useNews,
  useStaff,
  fmtDate,
  type EventItem,
  type NewsArticle,
  type StaffMember,
} from "@/lib/api";
import { PageHero } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CalendarDays,
  FileText,
  Mail,
  MapPin,
  Newspaper,
  Search,
  SearchX,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Site-wide search — #/search?q=...                                   */
/* ------------------------------------------------------------------ */

/* Static index of the site's hash-routed pages so navigation searches
   return results even when no news, event, or staff record matches. */
const PAGE_INDEX: { title: string; path: string; keywords: string }[] = [
  {
    title: "About Our District",
    path: "#/about",
    keywords: "superintendent leadership history mission budget taxes fast facts administration",
  },
  {
    title: "Our Schools",
    path: "#/schools",
    keywords: "schools buildings elementary middle high willow lane fox meadow principals bell schedule zones",
  },
  {
    title: "Academics",
    path: "#/academics",
    keywords: "curriculum academics assessment pssa keystone graduation requirements special education gifted honors",
  },
  {
    title: "Enrollment & Registration",
    path: "#/enrollment",
    keywords: "enrollment registration register kindergarten new student documents immunizations records",
  },
  {
    title: "Eagles Athletics",
    path: "#/athletics",
    keywords: "athletics sports teams schedules piaa coach basketball football soccer wrestling physicals tickets",
  },
  {
    title: "Family Resources",
    path: "#/parents",
    keywords: "parents family resources portal handbooks forms supplies lunch accounts policies links",
  },
  {
    title: "School Board",
    path: "#/board",
    keywords: "board directors policies meetings minutes agenda budget governance",
  },
  {
    title: "Employment Opportunities",
    path: "#/employment",
    keywords: "employment jobs careers openings hiring substitute teacher application clearances hr personnel benefits",
  },
  {
    title: "Food & Nutrition Services",
    path: "#/nutrition",
    keywords: "food nutrition lunch breakfast menu meals cafeteria prices free cep wellness dietitian",
  },
  {
    title: "Transportation",
    path: "#/transportation",
    keywords: "transportation bus routes stops delays safety driver schedule pickup transportation center",
  },
  {
    title: "Staff Directory",
    path: "#/staff",
    keywords: "staff directory teachers contact email phone departments buildings personnel",
  },
  {
    title: "Community",
    path: "#/community",
    keywords: "community volunteers facilities rental alumni partnerships newsletter eagle foundation",
  },
  {
    title: "Contact Us",
    path: "#/contact",
    keywords: "contact phone address email office hours directions inquiry form",
  },
  {
    title: "District Calendar",
    path: "#/calendar",
    keywords: "calendar events dates holidays vacation board meetings concerts athletics schedule",
  },
  {
    title: "District News",
    path: "#/news",
    keywords: "news announcements stories press releases recognitions updates articles",
  },
];

const POPULAR_PAGES = [
  { label: "About Our District", path: "#/about" },
  { label: "District Calendar", path: "#/calendar" },
  { label: "Enrollment & Registration", path: "#/enrollment" },
  { label: "Eagles Athletics", path: "#/athletics" },
  { label: "Staff Directory", path: "#/staff" },
];

/* Every lowercase token must appear somewhere across the provided fields. */
function tokenize(q: string): string[] {
  return q.toLowerCase().split(/\s+/).filter(Boolean);
}

function makeMatcher(tokens: string[]) {
  if (tokens.length === 0) {
    return () => false;
  }
  return (...fields: (string | undefined)[]) =>
    tokens.every((t) => fields.some((f) => f?.toLowerCase().includes(t)));
}

function initialsOf(name: string): string {
  const parts = name.split(" ").filter((p) => p.length > 1 && !p.endsWith("."));
  const first = parts[0]?.[0] ?? name[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function ResultGroup({
  id,
  icon: Icon,
  title,
  count,
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  count: number;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <h3
        id={`${id}-heading`}
        className="mb-2 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-primary"
      >
        <Icon className="h-4 w-4 text-gold" aria-hidden />
        {title}
        <span className="font-medium normal-case tracking-normal text-muted-foreground">
          ({count})
        </span>
      </h3>
      <ul className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
        {children}
      </ul>
    </section>
  );
}

function RowButton({
  onClick,
  children,
}: {
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <li className="m-0 p-0">
      <button
        onClick={onClick}
        className="flex w-full flex-col gap-1 px-4 py-3.5 text-left transition hover:bg-secondary/60 focus-visible:bg-secondary/60 focus-visible:outline-none"
      >
        {children}
      </button>
    </li>
  );
}

export default function SearchView({
  query,
  navigate,
}: {
  query: string;
  navigate: (to: string) => void;
}) {
  /* The view can re-render with a new ?q= without remounting, so the
     input follows the query prop while allowing free typing. */
  const [input, setInput] = useState(query);
  useEffect(() => {
    setInput(query);
  }, [query]);

  const trimmed = query.trim();
  const tokens = useMemo(() => tokenize(trimmed), [trimmed]);
  const matches = useMemo(() => makeMatcher(tokens), [tokens]);

  /* Parallel data fetching — news (all), events (all), and staff via
     server-side ?q= filtering. */
  const { data: newsData, isLoading: newsLoading } = useNews();
  const { data: eventsData, isLoading: eventsLoading } = useEvents();
  const { data: staffData, isLoading: staffLoading } = useStaff({ q: trimmed });

  const pageResults = useMemo(
    () =>
      tokens.length > 0
        ? PAGE_INDEX.filter((p) => matches(p.title, p.path, p.keywords))
        : [],
    [tokens, matches],
  );

  const newsResults = useMemo(
    () =>
      tokens.length > 0
        ? (newsData?.articles ?? []).filter((a: NewsArticle) =>
            matches(a.title, a.excerpt, a.body, a.category, a.author),
          )
        : [],
    [newsData, tokens, matches],
  );

  const eventResults = useMemo(
    () =>
      tokens.length > 0
        ? (eventsData?.events ?? []).filter((e: EventItem) =>
            matches(e.title, e.description, e.location, e.category, e.building),
          )
        : [],
    [eventsData, tokens, matches],
  );

  const staffResults: StaffMember[] = useMemo(() => staffData?.staff ?? [], [staffData]);

  const loading = tokens.length > 0 && (newsLoading || eventsLoading || staffLoading);
  const total =
    pageResults.length + newsResults.length + eventResults.length + staffResults.length;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const term = input.trim();
    navigate(term ? `#/search?q=${encodeURIComponent(term)}` : "#/search");
  }

  return (
    <>
      <PageHero
        image={IMAGES.library}
        alt="The library media center at Cedar Grove Area High School"
        title="Search"
        subtitle="Find pages, news, events, and staff across the CGASD website"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Search" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* ---------- Search form ---------- */}
        <section aria-labelledby="search-form-heading" className="scroll-mt-24">
          <h2 id="search-form-heading" className="sr-only">
            Search the district website
          </h2>
          <form
            onSubmit={handleSubmit}
            role="search"
            className="flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                type="search"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Try "kindergarten", "budget", or "bus routes"'
                className="pl-9"
                aria-label="Search the district website"
              />
            </div>
            <Button type="submit" className="sm:w-36">
              <Search className="mr-1 h-4 w-4" /> Search
            </Button>
          </form>
        </section>

        {/* ---------- Empty query ---------- */}
        {trimmed === "" ? (
          <section aria-labelledby="search-empty-heading" className="mt-10 scroll-mt-24">
            <Card className="border-dashed shadow-none">
              <CardContent className="px-6 py-12 text-center">
                <Search className="mx-auto h-8 w-8 text-gold" aria-hidden />
                <p
                  id="search-empty-heading"
                  className="mt-3 font-display text-lg font-bold text-primary"
                >
                  Enter a search term
                </p>
                <p className="mx-auto mt-1 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
                  Search across district pages, news articles, events, and the staff directory.
                  Try a phrase like &ldquo;kindergarten registration&rdquo;,
                  &ldquo;school board&rdquo;, or &ldquo;bus routes&rdquo;, or start from one of
                  the popular pages below.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {POPULAR_PAGES.map((p) => (
                    <Button
                      key={p.path}
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(p.path)}
                    >
                      {p.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        ) : loading ? (
          /* ---------- Loading skeletons ---------- */
          <div className="mt-10 space-y-8" aria-hidden>
            <Skeleton className="h-4 w-44" />
            <div className="space-y-3">
              {Array.from({ length: 7 }).map((_, i) => (
                <Skeleton key={i} className="h-[72px] w-full rounded-md" />
              ))}
            </div>
          </div>
        ) : total === 0 ? (
          /* ---------- No results ---------- */
          <section aria-labelledby="search-none-heading" className="mt-10 scroll-mt-24">
            <Card className="border-dashed shadow-none">
              <CardContent className="px-6 py-12 text-center">
                <SearchX className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
                <p
                  id="search-none-heading"
                  className="mt-3 font-display text-lg font-bold text-primary"
                >
                  No results found for &ldquo;{trimmed}&rdquo;
                </p>
                <p className="mx-auto mt-1 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
                  Check your spelling, try a shorter or more general term, or browse one of the
                  popular pages below. Still stuck? Call the district office at{" "}
                  <span className="font-semibold text-primary">(570) 555-0100</span> and we will
                  point you in the right direction.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {POPULAR_PAGES.map((p) => (
                    <Button
                      key={p.path}
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(p.path)}
                    >
                      {p.label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>
        ) : (
          /* ---------- Grouped results ---------- */
          <div className="mt-10 space-y-8">
            <p aria-live="polite" className="text-[13px] text-muted-foreground">
              <span className="font-semibold text-primary">{total}</span> result
              {total === 1 ? "" : "s"} for &ldquo;{trimmed}&rdquo;
            </p>

            {pageResults.length > 0 && (
              <ResultGroup id="results-pages" icon={FileText} title="Pages" count={pageResults.length}>
                {pageResults.map((p) => (
                  <RowButton key={p.path} onClick={() => navigate(p.path)}>
                    <span className="text-[14.5px] font-semibold text-primary">{p.title}</span>
                    <span className="text-[12px] font-medium text-muted-foreground">{p.path}</span>
                  </RowButton>
                ))}
              </ResultGroup>
            )}

            {newsResults.length > 0 && (
              <ResultGroup id="results-news" icon={Newspaper} title="News" count={newsResults.length}>
                {newsResults.map((a) => (
                  <RowButton key={a.id} onClick={() => navigate(`#/news/${a.slug}`)}>
                    <span className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="bg-secondary text-primary">
                        {a.category}
                      </Badge>
                      <span className="text-[14.5px] font-semibold text-primary">{a.title}</span>
                    </span>
                    <span className="text-[12px] text-muted-foreground">
                      {fmtDate(a.date)} &middot; {a.author}
                    </span>
                    <span className="line-clamp-2 text-[13px] leading-relaxed text-foreground/75">
                      {a.excerpt}
                    </span>
                  </RowButton>
                ))}
              </ResultGroup>
            )}

            {eventResults.length > 0 && (
              <ResultGroup
                id="results-events"
                icon={CalendarDays}
                title="Events"
                count={eventResults.length}
              >
                {eventResults.map((ev) => (
                  <RowButton key={ev.id} onClick={() => navigate("#/calendar")}>
                    <span className="text-[14.5px] font-semibold text-primary">{ev.title}</span>
                    <span className="text-[12.5px] text-muted-foreground">
                      {fmtDate(ev.date)} &middot; {ev.time}
                    </span>
                    <span className="flex items-center gap-1.5 text-[12.5px] text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
                      {ev.location}
                      {ev.building ? ` — ${ev.building}` : ""}
                    </span>
                  </RowButton>
                ))}
              </ResultGroup>
            )}

            {staffResults.length > 0 && (
              <ResultGroup id="results-staff" icon={Users} title="Staff" count={staffResults.length}>
                {staffResults.map((m) => (
                  <RowButton
                    key={m.id}
                    onClick={() => navigate(`#/staff?q=${encodeURIComponent(m.name)}`)}
                  >
                    <span className="flex flex-wrap items-center gap-3">
                      <span
                        aria-hidden
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-[12px] font-bold text-gold"
                      >
                        {initialsOf(m.name)}
                      </span>
                      <span>
                        <span className="block text-[14.5px] font-semibold text-primary">
                          {m.name}
                        </span>
                        <span className="block text-[13px] text-muted-foreground">
                          {m.title} — {m.department}
                        </span>
                      </span>
                    </span>
                    <span className="pl-12 text-[12.5px] text-muted-foreground">
                      {m.building} &middot;{" "}
                      <span className="inline-flex items-center gap-1.5 font-medium text-primary">
                        <Mail className="h-3 w-3 shrink-0 text-gold" aria-hidden />
                        {m.email}
                      </span>
                    </span>
                  </RowButton>
                ))}
              </ResultGroup>
            )}
          </div>
        )}
      </div>
    </>
  );
}
