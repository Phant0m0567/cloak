"use client";

import { useQuery } from "@tanstack/react-query";

/* ---------------- Types ---------------- */

export type NewsArticle = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  image: string;
  author: string;
  date: string;
  featured: boolean;
};

export type EventItem = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  building: string;
};

export type StaffMember = {
  id: string;
  name: string;
  title: string;
  department: string;
  building: string;
  email: string;
  phone: string;
};

export type Announcement = {
  id: string;
  text: string;
  href: string | null;
  active: boolean;
};

/* ---------------- Fetchers ---------------- */

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export function useAnnouncements() {
  return useQuery({
    queryKey: ["announcements"],
    queryFn: () => getJSON<{ announcements: Announcement[] }>("/api/announcements"),
    staleTime: 5 * 60 * 1000,
  });
}

export function useNews(opts?: { featured?: boolean; limit?: number }) {
  const params = new URLSearchParams();
  if (opts?.featured) params.set("featured", "1");
  if (opts?.limit) params.set("limit", String(opts.limit));
  const qs = params.toString();
  return useQuery({
    queryKey: ["news", qs],
    queryFn: () => getJSON<{ articles: NewsArticle[] }>(`/api/news${qs ? `?${qs}` : ""}`),
    staleTime: 5 * 60 * 1000,
  });
}

export function useArticle(slug: string) {
  return useQuery({
    queryKey: ["article", slug],
    queryFn: () => getJSON<{ article: NewsArticle }>(`/api/news/${slug}`),
    enabled: Boolean(slug),
  });
}

export function useEvents(opts?: { category?: string; limit?: number }) {
  const params = new URLSearchParams();
  if (opts?.category && opts.category !== "All") params.set("category", opts.category);
  if (opts?.limit) params.set("limit", String(opts.limit));
  const qs = params.toString();
  return useQuery({
    queryKey: ["events", qs],
    queryFn: () => getJSON<{ events: EventItem[] }>(`/api/events${qs ? `?${qs}` : ""}`),
    staleTime: 5 * 60 * 1000,
  });
}

export function useStaff(opts?: { q?: string; building?: string; department?: string }) {
  const params = new URLSearchParams();
  if (opts?.q) params.set("q", opts.q);
  if (opts?.building && opts.building !== "All") params.set("building", opts.building);
  if (opts?.department && opts.department !== "All") params.set("department", opts.department);
  const qs = params.toString();
  return useQuery({
    queryKey: ["staff", qs],
    queryFn: () => getJSON<{ staff: StaffMember[] }>(`/api/staff${qs ? `?${qs}` : ""}`),
    staleTime: 5 * 60 * 1000,
  });
}

/* ---------------- Date formatting ---------------- */

export function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function fmtDateShort(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}
