import type { Metadata } from "next";
import PanterosClient from "./client";

const TITLE = "Panteros666: Social, Paid and Fan Audit | Crowd Control Digital";
const DESC =
  "A social, paid and fan audit of Panteros666: artist and brand, every public post, a seven-artist peer benchmark, 1,975 fan comments, video AI, the funnel, a content direction and a plan for 2027.";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/panteros666" },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    url: "/panteros666",
    siteName: "Crowd Control Digital",
    images: [{ url: "/images/panteros666/og-panteros666.png", width: 1200, height: 630, alt: "Panteros666 social, paid and fan audit by Crowd Control Digital" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/images/panteros666/og-panteros666.png"] },
};

export default function PanterosPage() {
  return <PanterosClient />;
}
