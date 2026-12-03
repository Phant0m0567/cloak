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

export type LiveFeedPost = {
  id: string;
  account: string;
  author: string;
  time: string;
  text: string;
  image: string | null;
  likes: number;
  comments: number;
};

export type GalleryPhoto = { src: string; alt: string; caption: string };

export type GalleryAlbum = {
  id: string;
  title: string;
  date: string;
  photographer: string;
  cover: string;
  photos: GalleryPhoto[];
};

/* ---------------- Fetchers ---------------- */

/* All content is served from JSON documents in /public/data. */

async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

type QueryParams = { q?: string; featured?: boolean; category?: string; building?: string; department?: string; limit?: number };

async function fetchNews(opts: QueryParams = {}): Promise<{ articles: NewsArticle[] }> {
  const { articles } = await getJSON<{ articles: NewsArticle[] }>("/data/news.json");
  let list = articles;
  if (opts.featured) list = list.filter((a) => a.featured);
  if (opts.category && opts.category !== "All") list = list.filter((a) => a.category === opts.category);
  list = [...list].sort((a, b) => b.date.localeCompare(a.date));
  if (opts.limit) list = list.slice(0, opts.limit);
  return { articles: list };
}

async function fetchEvents(opts: QueryParams = {}): Promise<{ events: EventItem[] }> {
  const { events } = await getJSON<{ events: EventItem[] }>("/data/events.json");
  let list = events;
  if (opts.category && opts.category !== "All") list = list.filter((e) => e.category === opts.category);
  list = [...list].sort((a, b) => a.date.localeCompare(b.date));
  if (opts.limit) list = list.slice(0, opts.limit);
  return { events: list };
}

async function fetchStaff(opts: QueryParams = {}): Promise<{ staff: StaffMember[] }> {
  const { staff } = await getJSON<{ staff: StaffMember[] }>("/data/staff.json");
  let list = staff;
  if (opts.building && opts.building !== "All") list = list.filter((m) => m.building === opts.building);
  if (opts.department && opts.department !== "All") list = list.filter((m) => m.department === opts.department);
  if (opts.q) {
    const needle = opts.q.toLowerCase();
    list = list.filter((m) =>
      [m.name, m.title, m.department, m.building].some((f) => f.toLowerCase().includes(needle)),
    );
  }
  list = [...list].sort((a, b) => a.building.localeCompare(b.building) || a.name.localeCompare(b.name));
  return { staff: list };
}

async function fetchArticle(slug: string): Promise<{ article: NewsArticle }> {
  const { articles } = await getJSON<{ articles: NewsArticle[] }>("/data/news.json");
  const article = articles.find((a) => a.slug === slug);
  if (!article) throw new Error(`Article not found: ${slug}`);
  return { article };
}

async function fetchAnnouncements(): Promise<{ announcements: Announcement[] }> {
  return getJSON("/data/announcements.json");
}

async function fetchLiveFeed(): Promise<{ posts: LiveFeedPost[] }> {
  return getJSON("/data/livefeed.json");
}

async function fetchGallery(): Promise<{ albums: GalleryAlbum[] }> {
  return getJSON("/data/gallery.json");
}

export function useLiveFeed() {
  return useQuery({
    queryKey: ["livefeed"],
    queryFn: fetchLiveFeed,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGallery() {
  return useQuery({
    queryKey: ["gallery"],
    queryFn: fetchGallery,
    staleTime: 5 * 60 * 1000,
  });
}

export function useAnnouncements() {
  return useQuery({
    queryKey: ["announcements"],
    queryFn: fetchAnnouncements,
    staleTime: 5 * 60 * 1000,
  });
}

export function useNews(opts?: { featured?: boolean; limit?: number }) {
  return useQuery({
    queryKey: ["news", JSON.stringify(opts ?? {})],
    queryFn: () => fetchNews(opts ?? {}),
    staleTime: 5 * 60 * 1000,
  });
}

export function useArticle(slug: string) {
  return useQuery({
    queryKey: ["article", slug],
    queryFn: () => fetchArticle(slug),
    enabled: Boolean(slug),
  });
}

export function useEvents(opts?: { category?: string; limit?: number }) {
  return useQuery({
    queryKey: ["events", JSON.stringify(opts ?? {})],
    queryFn: () => fetchEvents(opts ?? {}),
    staleTime: 5 * 60 * 1000,
  });
}

export function useStaff(opts?: { q?: string; building?: string; department?: string }) {
  return useQuery({
    queryKey: ["staff", JSON.stringify(opts ?? {})],
    queryFn: () => fetchStaff(opts ?? {}),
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
