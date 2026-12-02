"use client";

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

export function PageHero({
  title,
  subtitle,
  image,
  alt,
  crumbs,
  navigate,
}: {
  title: string;
  subtitle?: string;
  image: string;
  alt: string;
  crumbs: { label: string; href?: string }[];
  navigate: (to: string) => void;
}) {
  return (
    <section className="relative">
      <img src={image} alt={alt} className="h-52 w-full object-cover sm:h-64 lg:h-72" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-primary/25" aria-hidden />
      <div className="absolute inset-0 flex items-end" aria-hidden={false}>
        <div className="mx-auto w-full max-w-7xl px-4 pb-6">
          <Breadcrumb>
            <BreadcrumbList className="text-primary-foreground/80">
              {crumbs.map((c, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 && <BreadcrumbSeparator className="text-primary-foreground/50" />}
                  <BreadcrumbItem>
                    {c.href && i < crumbs.length - 1 ? (
                      <BreadcrumbLink
                        href={c.href}
                        onClick={(e: React.MouseEvent) => {
                          e.preventDefault();
                          navigate(c.href!);
                        }}
                        className="hover:text-gold"
                      >
                        {c.label}
                      </BreadcrumbLink>
                    ) : (
                      <BreadcrumbPage className="text-white">{c.label}</BreadcrumbPage>
                    )}
                  </BreadcrumbItem>
                </span>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 max-w-2xl text-sm text-primary-foreground/90 sm:text-base">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  title,
  kicker,
  action,
}: {
  title: string;
  kicker?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        {kicker && (
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold">{kicker}</p>
        )}
        <h2 className="font-display text-2xl font-bold text-primary sm:text-[28px]">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function GoldRule({ className = "" }: { className?: string }) {
  return <div className={`h-1 w-16 rounded-full bg-gold ${className}`} aria-hidden />;
}
