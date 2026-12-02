"use client";

import { PageHero } from "@/components/site/page-hero";
import { IMAGES } from "@/lib/images";
import { Button } from "@/components/ui/button";
import { HardHat } from "lucide-react";

export function PlaceholderView({
  navigate,
  title,
  note,
}: {
  navigate: (to: string) => void;
  title: string;
  note: string;
}) {
  return (
    <>
      <PageHero
        title={title}
        subtitle="Cedar Grove Area School District"
        image={IMAGES.campusAerial}
        alt="Aerial view of the Cedar Grove Area School District campus"
        crumbs={[{ label: "Home", href: "#/" }, { label: title }]}
        navigate={navigate}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <HardHat className="mx-auto h-8 w-8 text-gold" aria-hidden />
        <p className="mt-4 text-muted-foreground">{note} Please check back shortly.</p>
        <Button onClick={() => navigate("#/")} className="mt-6">
          Return to Home
        </Button>
      </div>
    </>
  );
}
