"use client";

import { useEffect, useMemo } from "react";
import { useHashRoute } from "@/hooks/use-hash-route";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { AnnouncementTicker } from "@/components/site/announcement-ticker";
import { HomeView } from "@/components/views/home-view";
import { AboutView } from "@/components/views/about-view";
import { AcademicsView } from "@/components/views/academics-view";
import { EnrollmentView } from "@/components/views/enrollment-view";
import SchoolsView from "@/components/views/schools-view";
import SchoolDetailView from "@/components/views/school-detail-view";
import NewsView from "@/components/views/news-view";
import ArticleView from "@/components/views/article-view";
import CalendarView from "@/components/views/calendar-view";
import AthleticsView from "@/components/views/athletics-view";
import BoardView from "@/components/views/board-view";
import { StaffView } from "@/components/views/staff-view";
import { ParentsView } from "@/components/views/parents-view";
import { CommunityView } from "@/components/views/community-view";
import { ContactView } from "@/components/views/contact-view";
import NutritionView from "@/components/views/nutrition-view";
import TransportationView from "@/components/views/transportation-view";
import EmploymentView from "@/components/views/employment-view";
import { GalleryView } from "@/components/views/gallery-view";
import { DocumentsView } from "@/components/views/documents-view";
import SearchView from "@/components/views/search-view";
import { PageHero } from "@/components/site/page-hero";
import { IMAGES } from "@/lib/images";
import { SCHOOLS } from "@/lib/district";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function Page() {
  const { path, anchor, navigate } = useHashRoute();

  // Split "/staff?q=eagle" into base path + query params
  const { base, query } = useMemo(() => {
    const [p, qs] = path.split("?");
    const params = new URLSearchParams(qs ?? "");
    return { base: p, query: Object.fromEntries(params.entries()) };
  }, [path]);

  /* Realistic per-page document titles, the way district sites title browser tabs. */
  useEffect(() => {
    const seg = base.replace(/\/$/, "") || "/";
    if (seg === "/") {
      document.title = "Cedar Grove Area School District | Home of the Eagles";
      return;
    }
    if (seg.startsWith("/schools/")) {
      const slug = seg.slice("/schools/".length).replace(/\/$/, "");
      const school = SCHOOLS.find((s) => s.slug === slug);
      document.title = `${school ? school.name : "Our Schools"} | Cedar Grove Area School District`;
      return;
    }
    if (seg.startsWith("/news/")) {
      document.title = "District News | Cedar Grove Area School District";
      return;
    }
    const labels: Record<string, string> = {
      "/about": "About Our District",
      "/academics": "Academics",
      "/enrollment": "Enrollment & Registration",
      "/schools": "Our Schools",
      "/news": "District News",
      "/calendar": "District Calendar",
      "/athletics": "Athletics",
      "/board": "Board of Education",
      "/staff": "Staff Directory",
      "/parents": "Parents & Families",
      "/community": "Community",
      "/contact": "Contact Us",
      "/nutrition": "Food & Nutrition Services",
      "/transportation": "Transportation",
      "/employment": "Employment",
      "/gallery": "Photo Gallery",
      "/documents": "Documents & Forms",
      "/search": "Search",
    };
    document.title = `${labels[seg] ?? "Page Not Found"} | Cedar Grove Area School District`;
  }, [base]);

  const renderView = () => {
    // School detail pages: #/schools/<slug>
    if (base.startsWith("/schools/")) {
      const slug = base.replace("/schools/", "").replace(/\/$/, "");
      return slug ? <SchoolDetailView slug={slug} navigate={navigate} /> : <SchoolsView navigate={navigate} />;
    }
    // Article pages: #/news/<slug>
    if (base.startsWith("/news/")) {
      const slug = base.replace("/news/", "").replace(/\/$/, "");
      return slug ? <ArticleView slug={slug} navigate={navigate} /> : <NewsView navigate={navigate} />;
    }
    switch (base) {
      case "/":
        return <HomeView navigate={navigate} />;
      case "/about":
        return <AboutView navigate={navigate} />;
      case "/academics":
        return <AcademicsView navigate={navigate} />;
      case "/enrollment":
        return <EnrollmentView navigate={navigate} />;
      case "/schools":
        return <SchoolsView navigate={navigate} />;
      case "/news":
        return <NewsView navigate={navigate} />;
      case "/calendar":
        return <CalendarView navigate={navigate} />;
      case "/athletics":
        return <AthleticsView navigate={navigate} />;
      case "/board":
        return <BoardView navigate={navigate} />;
      case "/staff":
        return <StaffView search={query.q} navigate={navigate} />;
      case "/parents":
        return <ParentsView navigate={navigate} />;
      case "/community":
        return <CommunityView navigate={navigate} />;
      case "/contact":
        return <ContactView navigate={navigate} />;
      case "/nutrition":
        return <NutritionView navigate={navigate} />;
      case "/transportation":
        return <TransportationView navigate={navigate} />;
      case "/employment":
        return <EmploymentView navigate={navigate} />;
      case "/gallery":
        return <GalleryView navigate={navigate} />;
      case "/documents":
        return <DocumentsView navigate={navigate} />;
      case "/search":
        return <SearchView query={query.q ?? ""} navigate={navigate} />;
      default:
        return <NotFoundView navigate={navigate} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[100] focus:rounded-sm focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <SiteHeader path={base} navigate={navigate} />
      <AnnouncementTicker navigate={navigate} />
      <main id="main-content" className="flex-1" key={base + anchor}>
        {renderView()}
      </main>
      <SiteFooter navigate={navigate} />
    </div>
  );
}

function NotFoundView({ navigate }: { navigate: (to: string) => void }) {
  return (
    <>
      <PageHero
        title="Page Not Found"
        subtitle="The address you followed may be outdated. Try the navigation above or return home."
        image={IMAGES.campusAerial}
        alt="Aerial view of the Cedar Grove Area School District campus"
        crumbs={[{ label: "Home", href: "#/" }, { label: "Page Not Found" }]}
        navigate={navigate}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="font-display text-5xl font-bold text-primary">404</p>
        <p className="mt-3 text-muted-foreground">
          We could not find the page you requested. Please check the address, or use the district
          navigation to find what you need.
        </p>
        <Button onClick={() => navigate("#/")} className="mt-6">
          <ArrowLeft className="mr-1 h-4 w-4" /> Back to Home
        </Button>
      </div>
    </>
  );
}
