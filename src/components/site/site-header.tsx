"use client";

import { useState } from "react";
import { DistrictCrest } from "./district-crest";
import { Menu, X, Search, Home, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type NavChild = { label: string; href: string; note?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  {
    label: "About",
    href: "#/about",
    children: [
      { label: "Our District", href: "#/about" },
      { label: "Mission & Vision", href: "#/about#mission" },
      { label: "District Leadership", href: "#/about#leadership" },
      { label: "History", href: "#/about#history" },
      { label: "Documents & Forms", href: "#/documents" },
      { label: "Employment", href: "#/about#employment" },
    ],
  },
  {
    label: "Schools",
    href: "#/schools",
    children: [
      { label: "Willow Lane Elementary (K-5)", href: "https://wles.aurelium-on.top" },
      { label: "Fox Meadow Elementary (K-5)", href: "https://fmes.aurelium-on.top" },
      { label: "Cedar Grove Middle (6-8)", href: "https://cgms.aurelium-on.top" },
      { label: "Cedar Grove Area High (9-12)", href: "https://cgahs.aurelium-on.top" },
    ],
  },
  {
    label: "Academics",
    href: "#/academics",
    children: [
      { label: "Departments & Curriculum", href: "#/academics#departments" },
      { label: "Graduation Requirements", href: "#/academics#graduation" },
      { label: "Advanced Placement & Dual Enrollment", href: "#/academics#advanced" },
      { label: "Special Programs", href: "#/academics#programs" },
      { label: "Testing Calendar", href: "#/academics#testing" },
    ],
  },
  { label: "Enrollment", href: "#/enrollment" },
  {
    label: "Athletics",
    href: "#/athletics",
    children: [
      { label: "Teams & Coaches", href: "#/athletics#teams" },
      { label: "Schedules & Tickets", href: "#/athletics#schedule" },
      { label: "Recent Results", href: "#/athletics#results" },
    ],
  },
  {
    label: "Families",
    href: "#/parents",
    children: [
      { label: "Parent Resources", href: "#/parents" },
      { label: "Staff Directory", href: "#/staff" },
      { label: "Community", href: "#/community" },
      { label: "Contact Us", href: "#/contact" },
    ],
  },
  { label: "School Board", href: "#/board" },
  {
    label: "News",
    href: "#/news",
    children: [
      { label: "Live Feed", href: "#/#live-feed" },
      { label: "District News", href: "#/news" },
      { label: "Photo Gallery", href: "#/gallery" },
    ],
  },
  { label: "Calendar", href: "#/calendar" },
  { label: "Contact", href: "#/contact" },
];

const UTILITY_LINKS = [
  { label: "Family Portal", href: "#/parents" },
  { label: "Cafeteria Menus", href: "#/nutrition" },
  { label: "Bus Routes", href: "#/transportation" },
  { label: "Employment", href: "#/employment" },
  { label: "Staff Directory", href: "#/staff" },
];

export function SiteHeader({
  path,
  navigate,
}: {
  path: string;
  navigate: (to: string) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  const isActive = (href: string) => {
    const clean = href.replace(/^#/, "");
    if (clean === "/") return path === "/";
    return path === clean || path.startsWith(clean + "/");
  };

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = search.trim();
    setSearch("");
    setMobileOpen(false);
    navigate(q ? `#/search?q=${encodeURIComponent(q)}` : "#/search");
  };

  return (
    <header className="sticky top-0 z-50 shadow-sm">
      {/* Utility bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-4">
          <nav aria-label="Utility" className="hidden items-center gap-4 text-[12.5px] md:flex">
            {UTILITY_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => navigate(l.href)}
                className="text-primary-foreground/85 transition hover:text-gold hover:underline"
              >
                {l.label}
              </button>
            ))}
          </nav>
          <span className="text-[12.5px] md:hidden">Cedar Grove Area SD</span>
          <form onSubmit={submitSearch} className="flex items-center" role="search">
            <label htmlFor="site-search" className="sr-only">
              Search the district website
            </label>
            <input
              id="site-search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search site…"
              className="h-7 w-28 rounded-l-sm border-none bg-white/95 px-2 text-[12.5px] text-foreground placeholder:text-muted-foreground focus:w-40 focus:outline-none sm:w-36"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-7 w-7 items-center justify-center rounded-r-sm bg-gold text-primary transition hover:bg-gold/90"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b-4 border-gold bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          {/* Brand */}
          <button
            onClick={() => navigate("#/")}
            className="flex items-center gap-3 text-left"
            aria-label="Cedar Grove Area School District home"
          >
            <DistrictCrest className="h-12 w-12 shrink-0 md:h-14 md:w-14" />
            <span>
              <span className="block font-display text-lg font-bold leading-tight text-primary md:text-xl">
                Cedar Grove Area
              </span>
              <span className="block font-display text-sm font-semibold uppercase tracking-[0.14em] text-gold md:text-[15px]">
                School District
              </span>
              <span className="mt-0.5 hidden text-[11px] font-medium text-muted-foreground sm:block">
                Home of the Eagles · Est. 1956
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-stretch xl:flex">
            {NAV.map((item) => (
              <div key={item.label} className="group relative">
                <button
                  onClick={() => navigate(item.href)}
                  aria-haspopup={!!item.children}
                  className={cn(
                    "flex items-center gap-0.5 px-2.5 py-3 text-[13.5px] font-semibold transition-colors lg:px-3",
                    isActive(item.href)
                      ? "text-primary underline decoration-gold decoration-[3px] underline-offset-[6px]"
                      : "text-foreground/80 hover:text-primary"
                  )}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown className="h-3 w-3 opacity-60 transition group-hover:rotate-180" aria-hidden />
                  )}
                </button>
                {item.children && (
                  <div className="invisible absolute right-0 top-full z-50 min-w-64 rounded-md border border-border bg-white opacity-0 shadow-lg transition-all duration-100 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {item.children.map((c) =>
                      c.href.startsWith("http") ? (
                        <a
                          key={c.label}
                          href={c.href}
                          className="block w-full border-b border-border/60 px-4 py-2.5 text-left text-[13px] font-medium text-foreground/85 last:border-none hover:bg-secondary hover:text-primary"
                        >
                          {c.label}
                        </a>
                      ) : (
                        <button
                          key={c.label}
                          onClick={() => navigate(c.href)}
                          className="block w-full border-b border-border/60 px-4 py-2.5 text-left text-[13px] font-medium text-foreground/85 last:border-none hover:bg-secondary hover:text-primary"
                        >
                          {c.label}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}
            <button
              onClick={() => navigate("#/")}
              aria-label="Home"
              className={cn(
                "flex items-center px-3 py-3",
                path === "/" ? "text-primary" : "text-foreground/70 hover:text-primary"
              )}
            >
              <Home className="h-4 w-4" />
            </button>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-1.5 rounded-sm bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground xl:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-4 w-4" /> Menu
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-black/50" onClick={() => setMobileOpen(false)}>
          <div
            className="scroll-thin h-full w-80 max-w-[85vw] overflow-y-auto bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border bg-primary px-4 py-3 text-primary-foreground">
              <span className="flex items-center gap-2 font-semibold">
                <DistrictCrest className="h-8 w-8" /> CGASD
              </span>
              <button onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="py-2" aria-label="Mobile">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  navigate("#/");
                }}
                className="block w-full px-4 py-3 text-left text-sm font-semibold hover:bg-secondary"
              >
                Home
              </button>
              {NAV.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  navigate={(href) => {
                    setMobileOpen(false);
                    navigate(href);
                  }}
                />
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

function MobileNavItem({
  item,
  navigate,
}: {
  item: NavItem;
  navigate: (href: string) => void;
}) {
  const [open, setOpen] = useState(false);
  if (!item.children) {
    return (
      <button
        onClick={() => navigate(item.href)}
        className="block w-full border-t border-border/60 px-4 py-3 text-left text-sm font-semibold hover:bg-secondary"
      >
        {item.label}
      </button>
    );
  }
  return (
    <div className="border-t border-border/60">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-semibold hover:bg-secondary"
      >
        {item.label}
        <ChevronDown className={cn("h-4 w-4 transition", open && "rotate-180")} />
      </button>
      {open && (
        <div className="bg-secondary/60 pb-2">
          <button
            onClick={() => navigate(item.href)}
            className="block w-full px-6 py-2 text-left text-[13px] font-medium text-primary"
          >
            {item.label} — Overview
          </button>
          {item.children.map((c) =>
            c.href.startsWith("http") ? (
              <a
                key={c.label}
                href={c.href}
                onClick={() => setMobileOpen(false)}
                className="block w-full px-6 py-2 text-left text-[13px] text-foreground/80 hover:text-primary"
              >
                {c.label}
              </a>
            ) : (
              <button
                key={c.label}
                onClick={() => {
                  setMobileOpen(false);
                  navigate(c.href);
                }}
                className="block w-full px-6 py-2 text-left text-[13px] text-foreground/80 hover:text-primary"
              >
                {c.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}
