"use client";

import { useEffect, useMemo, useState } from "react";
import { IMAGES } from "@/lib/images";
import { useStaff, type StaffMember } from "@/lib/api";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Building2, Info, Mail, Phone, RotateCcw, Search, Users } from "lucide-react";

/* Display order for building groups, matching the district's org chart. */
const BUILDING_ORDER = [
  "District Office",
  "Cedar Grove Area High School",
  "Cedar Grove Middle School",
  "Willow Lane Elementary",
  "Fox Meadow Elementary",
  "Transportation Center",
];

function initialsOf(name: string): string {
  const parts = name.split(" ").filter((p) => p.length > 1 && !p.endsWith("."));
  const first = parts[0]?.[0] ?? name[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function StaffRow({ member }: { member: StaffMember }) {
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 transition hover:bg-secondary/60">
      <span
        aria-hidden
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-gold"
      >
        {initialsOf(member.name)}
      </span>
      <div className="min-w-0 basis-52 flex-1">
        <p className="text-[14.5px] font-semibold text-foreground">{member.name}</p>
        <p className="text-[13px] text-muted-foreground">{member.title}</p>
      </div>
      <Badge variant="secondary" className="whitespace-nowrap">
        {member.department}
      </Badge>
      <a
        href={`mailto:${member.email}`}
        className="inline-flex min-w-0 items-center gap-1.5 text-[13px] font-medium text-primary hover:underline"
      >
        <Mail className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
        <span className="truncate">{member.email}</span>
      </a>
      <span className="inline-flex items-center gap-1.5 text-[13px] text-muted-foreground">
        <Phone className="h-3.5 w-3.5" aria-hidden /> {member.phone}
      </span>
    </li>
  );
}

export function StaffView({ search, navigate }: { search?: string; navigate: (to: string) => void }) {
  /* Debounced search text (300ms) seeded from the ?q= route query.
     The view remounts on route change, so state is initialized from props directly. */
  const [input, setInput] = useState(search ?? "");
  const [q, setQ] = useState(search ?? "");
  const [building, setBuilding] = useState("All");
  const [department, setDepartment] = useState("All");

  useEffect(() => {
    const t = setTimeout(() => setQ(input.trim()), 300);
    return () => clearTimeout(t);
  }, [input]);

  const { data, isLoading } = useStaff({ q, building, department });

  /* Unfiltered lookup used to build the distinct department list. */
  const allLookup = useStaff({});
  const departments = useMemo(
    () =>
      Array.from(new Set((allLookup.data?.staff ?? []).map((m) => m.department))).sort((a, b) =>
        a.localeCompare(b),
      ),
    [allLookup.data],
  );

  const staff = useMemo(() => data?.staff ?? [], [data]);

  const groups = useMemo(() => {
    const byBuilding = new Map<string, StaffMember[]>();
    for (const m of staff) {
      const list = byBuilding.get(m.building) ?? [];
      list.push(m);
      byBuilding.set(m.building, list);
    }
    const ordered = BUILDING_ORDER.filter((b) => byBuilding.has(b)).map((b) => ({
      building: b,
      rows: byBuilding.get(b)!,
    }));
    const extras = Array.from(byBuilding.keys())
      .filter((b) => !BUILDING_ORDER.includes(b))
      .sort((a, b) => a.localeCompare(b))
      .map((b) => ({ building: b, rows: byBuilding.get(b)! }));
    return [...ordered, ...extras];
  }, [staff]);

  const filtersActive = Boolean(q) || building !== "All" || department !== "All";

  function resetFilters() {
    setInput("");
    setQ("");
    setBuilding("All");
    setDepartment("All");
  }

  return (
    <>
      <PageHero
        title="Staff Directory"
        subtitle="Reach the right person the first time — administration, counseling, athletics, and building offices"
        image={IMAGES.teacher}
        alt="A Cedar Grove teacher working one-on-one with a student at a classroom desk"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Staff Directory" }]}
        navigate={navigate}
      />

      <div className="mx-auto max-w-7xl px-4 py-12">
        <SectionHeading kicker="Who To Contact" title="Search the Directory" />

        {/* Filter bar */}
        <Card className="p-4">
          <CardContent className="grid gap-4 p-0 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
            <div className="space-y-1.5">
              <Label htmlFor="staff-search">Search by name or title</Label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <Input
                  id="staff-search"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="e.g. Okafor, nurse, athletic director"
                  className="pl-9"
                  aria-label="Search staff by name or title"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Building</Label>
              <Select value={building} onValueChange={setBuilding}>
                <SelectTrigger className="w-full" aria-label="Filter by building">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Buildings</SelectItem>
                  {BUILDING_ORDER.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Department</Label>
              <Select value={department} onValueChange={setDepartment}>
                <SelectTrigger className="w-full" aria-label="Filter by department">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Departments</SelectItem>
                  {departments.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Result count + reset */}
        <div className="mt-5 flex items-center justify-between gap-3">
          {isLoading ? (
            <Skeleton className="h-4 w-44" />
          ) : (
            <p className="text-[13px] text-muted-foreground">
              <span className="font-semibold text-primary">{staff.length}</span> staff
              member{staff.length === 1 ? "" : "s"} found
            </p>
          )}
          {filtersActive && !isLoading ? (
            <Button
              variant="link"
              className="h-auto p-0 text-primary"
              onClick={resetFilters}
            >
              <RotateCcw className="mr-1 h-3.5 w-3.5" /> Reset filters
            </Button>
          ) : null}
        </div>

        {/* Results */}
        <div className="mt-4">
          {isLoading ? (
            <div className="space-y-3" aria-hidden>
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-[72px] w-full rounded-md" />
              ))}
            </div>
          ) : staff.length === 0 ? (
            <div className="rounded-md border border-dashed border-border bg-card p-10 text-center">
              <Users className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
              <p className="mt-3 font-display text-lg font-bold text-primary">No staff found</p>
              <p className="mt-1 text-[14px] text-muted-foreground">
                No staff match your filters — try the main office at (570) 555-0100.
              </p>
              {filtersActive ? (
                <Button variant="outline" className="mt-5" onClick={resetFilters}>
                  <RotateCcw className="mr-1 h-4 w-4" /> Clear filters
                </Button>
              ) : null}
            </div>
          ) : (
            <div className="space-y-8">
              {groups.map((g) => (
                <section key={g.building} aria-label={`Staff at ${g.building}`}>
                  <h3 className="mb-2 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.14em] text-primary">
                    <Building2 className="h-4 w-4 text-gold" aria-hidden />
                    {g.building}
                    <span className="font-medium normal-case tracking-normal text-muted-foreground">
                      ({g.rows.length})
                    </span>
                  </h3>
                  <ul className="divide-y divide-border overflow-hidden rounded-md border border-border bg-card">
                    {g.rows.map((m) => (
                      <StaffRow key={m.id} member={m} />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>

        {/* Response-time note */}
        <div className="mt-10 flex items-start gap-3 rounded-md border border-border bg-secondary/50 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
          <p className="text-[13px] leading-relaxed text-foreground/80">
            Certificated staff respond to email within two school days. For student-specific
            concerns, contact your child&rsquo;s school office directly.
          </p>
        </div>
      </div>
    </>
  );
}

export default StaffView;
