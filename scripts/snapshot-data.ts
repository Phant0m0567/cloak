/* Exports the current database content to public/data/*.json so the site
   keeps working on static hosts (Cloudflare Pages etc.) where the Next.js
   API routes are not available. Re-run whenever district content changes:
     bun run data:snapshot */
import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function write(name: string, data: unknown) {
  await Bun.write(`public/data/${name}.json`, JSON.stringify(data, null, 1));
  console.log(`public/data/${name}.json written`);
}

const news = await db.newsArticle.findMany({ orderBy: { date: "desc" } });
const events = await db.event.findMany({ orderBy: { date: "asc" } });
const staff = await db.staffMember.findMany({ orderBy: [{ building: "asc" }, { name: "asc" }] });
const announcements = await db.announcement.findMany({ where: { active: true } });
const jobs = await db.jobPosting.findMany();

await write("news", { articles: news });
await write("events", { events });
await write("staff", { staff });
await write("announcements", { announcements });
await write("jobs", { jobs });

console.log(`news: ${news.length}, events: ${events.length}, staff: ${staff.length}, announcements: ${announcements.length}, jobs: ${jobs.length}`);
await db.$disconnect();
