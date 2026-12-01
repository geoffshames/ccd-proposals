import type { Metadata } from "next";
import GeaLiveClient from "./client";

const TITLE = "GEA Live | Crowd Control Digital";
const DESC =
  "A pre-call audit for GEA Live: The Legend of Korra in Concert city by city, the My Hero Academia in Concert overlap, paid and owned channels today, and how Crowd Control would run every market.";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/gea-live" },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    url: "/gea-live",
    siteName: "Crowd Control Digital",
    images: [{ url: "/images/gea-live/og-image.png", width: 1200, height: 630, alt: "GEA Live pre-call audit by Crowd Control Digital" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/images/gea-live/og-image.png"] },
};

export default function GeaLivePage() {
  return <GeaLiveClient />;
}
