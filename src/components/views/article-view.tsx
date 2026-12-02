"use client";

import { useArticle, useNews, fmtDate, fmtDateShort } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Newspaper,
  Trophy,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* News article — #/news/[slug]                                        */
/* ------------------------------------------------------------------ */

export default function ArticleView({
  slug,
  navigate,
}: {
  slug: string;
  navigate: (to: string) => void;
}) {
  const { data, isLoading, isError } = useArticle(slug);
  const { data: moreData, isLoading: moreLoading } = useNews({ limit: 4 });

  const article = data?.article;
  const moreArticles = (moreData?.articles ?? []).filter((a) => a.slug !== slug);

  /* ---------- Loading skeleton ---------- */
  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-4 w-56" />
            <Skeleton className="h-72 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-8 w-40" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        </div>
      </div>
    );
  }

  /* ---------- Error / missing ---------- */
  if (isError || !article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <Newspaper className="mx-auto h-10 w-10 text-gold" aria-hidden />
        <p className="mt-4 font-display text-4xl font-bold text-primary">Article Not Found</p>
        <p className="mt-3 text-[15px] text-muted-foreground">
          The article you are looking for may have been moved or removed from the district news
          archive. Browse the latest headlines instead.
        </p>
        <Button onClick={() => navigate("#/news")} className="mt-6">
          <ArrowLeft className="mr-1 h-4 w-4" /> Back to District News
        </Button>
      </div>
    );
  }

  const paragraphs = article.body.split("\n\n").filter((p) => p.trim().length > 0);

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-10">
        {/* ---------- Breadcrumb ---------- */}
        <div className="mb-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("#/news")}
            className="border-border bg-card text-foreground/80 hover:border-gold hover:text-primary"
          >
            <ArrowLeft className="mr-1 h-4 w-4" /> District News
          </Button>
        </div>

        <div className="grid gap-10 lg:grid-cols-3">
          {/* ---------- Main article ---------- */}
          <article className="lg:col-span-2">
            <Badge className="bg-gold/90 text-primary hover:bg-gold">{article.category}</Badge>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-primary">
              {article.title}
            </h1>
            <p className="mt-3 text-[13px] font-medium text-muted-foreground">
              {fmtDate(article.date)} · {article.author}
            </p>

            <figure className="mt-6 overflow-hidden rounded-md border border-border">
              <img
                src={article.image}
                alt={`Photo accompanying the article "${article.title}"`}
                className="h-72 w-full object-cover"
              />
            </figure>

            <div className="mt-8 space-y-4">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-base leading-relaxed text-foreground/85 sm:text-[17px]"
                      : "text-[15px] leading-relaxed text-foreground/85"
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            <Separator className="my-8" />
            <p className="text-[12.5px] text-muted-foreground">
              Questions or a story tip for the district communications office? Visit the{" "}
              <button
                onClick={() => navigate("#/contact")}
                className="font-semibold text-primary underline-offset-2 hover:underline"
              >
                Contact page
              </button>{" "}
              to reach the district office at 401 Orchard Street.
            </p>
          </article>

          {/* ---------- Sidebar ---------- */}
          <aside className="lg:col-span-1">
            <div className="rounded-md border border-border bg-card p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold">
                More District News
              </p>
              {moreLoading ? (
                <div className="mt-3 space-y-3">
                  <Skeleton className="h-14 w-full" />
                  <Skeleton className="h-14 w-full" />
                  <Skeleton className="h-14 w-full" />
                </div>
              ) : moreArticles.length > 0 ? (
                <ul className="mt-3 max-h-96 space-y-2 overflow-y-auto scroll-thin pr-1">
                  {moreArticles.map((a) => (
                    <li key={a.id}>
                      <button
                        onClick={() => navigate(`#/news/${a.slug}`)}
                        className="group flex w-full items-start gap-3 rounded-sm px-2 py-2.5 text-left transition hover:bg-secondary/60"
                      >
                        <span className="shrink-0 rounded-sm bg-secondary px-2 py-1 text-[11px] font-bold text-primary">
                          {fmtDateShort(a.date)}
                        </span>
                        <span className="min-w-0 flex-1 text-[13px] font-medium leading-snug text-foreground/85 group-hover:text-primary">
                          {a.title}
                        </span>
                        <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-[13px] text-muted-foreground">
                  No additional headlines right now — check back soon.
                </p>
              )}
              <Button
                variant="link"
                onClick={() => navigate("#/news")}
                className="mt-2 px-2 text-[13px] font-semibold text-primary"
              >
                View all news <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>

            {/* Quick links */}
            <div className="mt-5 rounded-md border border-border bg-secondary/50 p-5">
              <p className="font-display text-sm font-bold uppercase tracking-wide text-primary">
                Quick Links
              </p>
              <div className="mt-3 space-y-2">
                <button
                  onClick={() => navigate("#/calendar")}
                  className="flex w-full items-center gap-2 rounded-sm border border-border bg-card px-3 py-2.5 text-[12.5px] font-semibold text-foreground/80 transition hover:border-gold hover:text-primary"
                >
                  <CalendarDays className="h-4 w-4 text-gold" aria-hidden /> District Calendar
                </button>
                <button
                  onClick={() => navigate("#/athletics")}
                  className="flex w-full items-center gap-2 rounded-sm border border-border bg-card px-3 py-2.5 text-[12.5px] font-semibold text-foreground/80 transition hover:border-gold hover:text-primary"
                >
                  <Trophy className="h-4 w-4 text-gold" aria-hidden /> Athletics
                </button>
              </div>
              <p className="mt-4 flex items-center gap-2 text-[12px] leading-relaxed text-muted-foreground">
                <Clock3 className="h-3.5 w-3.5 text-gold" aria-hidden />
                Posted by the district communications office. Stories remain in the archive for the
                current school year.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
