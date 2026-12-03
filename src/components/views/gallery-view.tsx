"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useGallery, fmtDate } from "@/lib/api";
import { IMAGES } from "@/lib/images";
import { PageHero, SectionHeading } from "@/components/site/page-hero";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Camera, ChevronLeft, ChevronRight, X, Images } from "lucide-react";

export function GalleryView({ navigate }: { navigate: (to: string) => void }) {
  const { data, isLoading } = useGallery();
  const albums = data?.albums ?? [];
  const [openAlbumId, setOpenAlbumId] = useState<string | null>(null);
  const album = useMemo(() => albums.find((a) => a.id === openAlbumId) ?? null, [albums, openAlbumId]);

  if (isLoading) {
    return (
      <>
        <PageHero
          title="Photo Gallery"
          subtitle="Life around the Cedar Grove Area School District, captured by our students, staff, and families."
          image={IMAGES.campusAerial}
          alt="Aerial view of the Cedar Grove Area School District campus"
          crumbs={[{ label: "Home", href: "#/" }, { label: "Photo Gallery" }]}
          navigate={navigate}
        />
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
          <Skeleton className="h-64" />
        </div>
      </>
    );
  }

  if (album) {
    return <AlbumDetail album={album} onBack={() => setOpenAlbumId(null)} />;
  }

  return (
    <>
      <PageHero
        title="Photo Gallery"
        subtitle="Life around the Cedar Grove Area School District, captured by our students, staff, and families. Albums are refreshed after every major building event."
        image={IMAGES.campusAerial}
        alt="Aerial view of the Cedar Grove Area School District campus"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Photo Gallery" }]}
        navigate={navigate}
      />
      <div className="mx-auto max-w-7xl px-4 py-12">
        <SectionHeading kicker="Latest Albums" title="Around the District" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {albums.map((a) => (
            <button
              key={a.id}
              onClick={() => setOpenAlbumId(a.id)}
              className="group overflow-hidden rounded-md border border-border bg-card text-left shadow-sm transition hover:shadow-lg"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={a.cover}
                  alt={a.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-sm bg-primary/85 px-2 py-1 text-[11px] font-semibold text-white">
                  <Images className="h-3 w-3" /> {a.photos.length} photos
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-display text-[16px] font-bold text-primary group-hover:underline">
                  {a.title}
                </h3>
                <p className="mt-1 text-[12px] text-muted-foreground">
                  {fmtDate(a.date)} · {a.photographer}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function AlbumDetail({
  album,
  onBack,
}: {
  album: { id: string; title: string; date: string; photographer: string; photos: { src: string; alt: string; caption: string }[] };
  onBack: () => void;
}) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const count = album.photos.length;

  const step = useCallback(
    (dir: number) => setLightbox((i) => (i === null ? null : ((i + dir) % count + count) % count)),
    [count],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, step]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Button variant="ghost" onClick={onBack} className="mb-4 -ml-2 text-primary">
        <ArrowLeft className="mr-1 h-4 w-4" /> All Albums
      </Button>
      <h1 className="font-display text-3xl font-bold text-primary">{album.title}</h1>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 text-[13px] text-muted-foreground">
        <span>{fmtDate(album.date)}</span>
        <span aria-hidden>·</span>
        <span className="inline-flex items-center gap-1">
          <Camera className="h-3.5 w-3.5 text-gold" /> {album.photographer}
        </span>
        <span aria-hidden>·</span>
        <span>{count} photos</span>
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {album.photos.map((p, i) => (
          <button
            key={p.src + i}
            onClick={() => setLightbox(i)}
            className="group overflow-hidden rounded-md border border-border bg-card text-left shadow-sm transition hover:shadow-lg"
            aria-label={`Open photo: ${p.alt}`}
          >
            <div className="h-56 overflow-hidden">
              <img
                src={p.src}
                alt={p.alt}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <p className="px-3 py-2.5 text-[12.5px] leading-snug text-muted-foreground">{p.caption}</p>
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[90] flex flex-col bg-black/92"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo ${lightbox + 1} of ${count}`}
        >
          <div className="flex items-center justify-between px-4 py-3 text-white/80">
            <span className="text-[13px] font-medium">
              {lightbox + 1} / {count} — {album.title}
            </span>
            <button
              onClick={() => setLightbox(null)}
              aria-label="Close photo viewer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 transition hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center px-14 pb-2">
            <img
              src={album.photos[lightbox].src}
              alt={album.photos[lightbox].alt}
              className="max-h-full max-w-full rounded-md object-contain shadow-2xl"
            />
          </div>
          <div className="px-6 pb-5 pt-2 text-center">
            <p className="mx-auto max-w-2xl text-[13.5px] text-white/85">
              {album.photos[lightbox].caption}
            </p>
          </div>
          <button
            onClick={() => step(-1)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white transition hover:bg-black/70"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => step(1)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-white transition hover:bg-black/70"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
