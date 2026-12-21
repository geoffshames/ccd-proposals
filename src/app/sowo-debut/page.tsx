import type { Metadata } from "next";
import SowoDebut from "./client";
import { en } from "@/lib/sowo-debut/copy";

const TITLE = "SOWØ debut single plan | Transparent Arts × Crowd Control";
const DESC = "A focused digital campaign for SOWØ's debut single in Korea and Japan, January 4 to March 21, 2027.";
const OG = [{ url: "/sowo-debut/opengraph-image?v=1", width: 1200, height: 630 }];

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/sowo-debut", languages: { en: "/sowo-debut", ko: "/sowo-debut-ko" } },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "/sowo-debut", siteName: "Crowd Control Digital", images: OG },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: OG },
};

export default function Page() {
  return <SowoDebut c={en} />;
}
