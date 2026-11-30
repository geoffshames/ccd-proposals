import type { Metadata } from "next";
import KillshotDropWeekClient from "./client";
import { A } from "@/lib/liza-killshot-drop-week/content";

const TITLE = "KILLSHOT: Release Plan | Crowd Control Digital";
const DESC = "Liza Soberano's KILLSHOT: the plan for the Jan 8 release. Prepared by Crowd Control Digital.";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/liza-killshot-drop-week" },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    url: "/liza-killshot-drop-week",
    siteName: "Crowd Control Digital",
    images: [{ url: A.og, width: 1200, height: 630, alt: "KILLSHOT release plan by Crowd Control Digital" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [A.og] },
};

export default function KillshotDropWeekPage() {
  return <KillshotDropWeekClient />;
}
