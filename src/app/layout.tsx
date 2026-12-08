import type { Metadata } from "next";
import { Public_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/components/providers";

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aurelium-on.top"),
  title: "Cedar Grove Area School District | Home of the Eagles",
  description:
    "The official website of the Cedar Grove Area School District (PA) — serving the Borough of Cedar Grove and Chestnut, Fox, and Willow Townships with two elementary schools, a middle school, and a high school.",
  keywords: [
    "Cedar Grove Area School District",
    "CGASD",
    "K-12",
    "public schools",
    "Eagles",
    "Pennsylvania",
  ],
  openGraph: {
    type: "website",
    url: "https://aurelium-on.top",
    siteName: "Cedar Grove Area School District",
    title: "Cedar Grove Area School District | Home of the Eagles",
    description:
      "The official website of the Cedar Grove Area School District (PA) — serving the Borough of Cedar Grove and Chestnut, Fox, and Willow Townships with two elementary schools, a middle school, and a high school.",
    locale: "en_US",
    images: [
      {
        url: "/images/campusAerial.jpg",
        width: 1900,
        height: 1166,
        alt: "Aerial view of the Cedar Grove Area School District campus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cedar Grove Area School District | Home of the Eagles",
    description:
      "The official website of the Cedar Grove Area School District (PA) — serving the Borough of Cedar Grove and Chestnut, Fox, and Willow Townships.",
    images: ["/images/campusAerial.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${publicSans.variable} ${sourceSerif.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
