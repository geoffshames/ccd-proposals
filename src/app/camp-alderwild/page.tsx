import type { Metadata } from "next";
import CampAlderwildClient from "./client";

const TITLE = "Camp Alderwild | Crowd Control Digital";
const DESC =
  "A pre-call audit of Camp Alderwild ahead of year three at Hummingbird Ranch: the move, the website, social, paid media and ticketing, a Laylo-first plan and example creative.";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/camp-alderwild" },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    url: "/camp-alderwild",
    siteName: "Crowd Control Digital",
    images: [{ url: "/images/camp-alderwild/og-image.png", width: 1200, height: 630, alt: "Camp Alderwild pre-call audit by Crowd Control Digital" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/images/camp-alderwild/og-image.png"] },
};

export default function CampAlderwildPage() {
  return <CampAlderwildClient />;
}
