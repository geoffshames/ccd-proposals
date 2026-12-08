import type { Metadata } from "next";
import PanchikoClient from "./client";

const TITLE = "Panchiko at the Kia Forum | Crowd Control Digital";
const DESC =
  "Recommendations for Panchiko's Kia Forum show on May 14, 2027: lessons from Miguel's Forum run, a four-phase plan to show night, in-room capture without callouts, and the 48 hours after.";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/panchiko" },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    url: "/panchiko",
    siteName: "Crowd Control Digital",
    images: [{ url: "/images/panchiko/og-image.png", width: 1200, height: 630, alt: "Panchiko at the Kia Forum, recommendations by Crowd Control Digital" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/images/panchiko/og-image.png"] },
};

export default function PanchikoPage() {
  return <PanchikoClient />;
}
