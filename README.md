# cloak — Cedar Grove Area School District Website

A full-stack website for a fictional rural public school district: the **Cedar Grove
Area School District** of Bradford County, Pennsylvania — home of the Eagles, serving
the Borough of Cedar Grove and Chestnut, Fox, and Willow Townships since 1956.

> All district names, people, places, and contact details are fictional and created
> for demonstration purposes only. Photographs are real, publicly sourced images.

## Stack

- **Next.js (App Router)** + TypeScript
- **Tailwind CSS 4** + shadcn/ui components
- **Prisma** ORM with SQLite
- **TanStack Query** for data fetching
- Hash-based client routing (`#/about`, `#/schools/...`) so the whole site runs
  from a single Next.js route — every page works on any static host, including
  Cloudflare Pages

## Pages

Home · About · Schools (4 school profiles) · Academics · Enrollment · Athletics ·
School Board · News + article pages · Calendar · Family Resources · Community ·
Food & Nutrition · Transportation · Employment · Staff Directory (80 records,
searchable) · Site Search · Contact (with working form)

## API routes

`/api/news` (+ `/api/news/[slug]`) · `/api/events` · `/api/staff` ·
`/api/announcements` · `/api/jobs` · `/api/contact` (POST)

## Getting started

```bash
bun install

# 1. point Prisma at the SQLite file
cp .env.example .env

# 2. create the database schema
bun run db:push

# 3. load district content (news, events, staff, jobs, announcements)
bun run db:seed

# 4. start the dev server
bun run dev
```

The site is served at `http://localhost:3000`.

## Project structure

```
src/
  app/page.tsx          # single route + hash router (all pages render here)
  app/api/              # REST endpoints
  components/views/     # one component per page
  components/site/      # header, footer, crest, hero, announcement ticker
  lib/district.ts       # district identity & content (single source of truth)
  lib/images.ts         # photo registry (self-hosted in public/images)
prisma/
  schema.prisma         # NewsArticle, Event, StaffMember, Announcement, JobPosting, ContactMessage
  seed.ts               # district content seed
public/images/          # real photographs, self-hosted
```

## Notes

- **Images** are real photographs sourced from the public web and re-hosted locally
  so the site has zero external asset dependencies.
- The contact form writes to the `ContactMessage` table via `/api/contact`.
- To reset all content, delete `db/custom.db` and re-run `db:push` + `db:seed`.
