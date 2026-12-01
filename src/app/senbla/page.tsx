import type { Metadata } from "next";
import SenblaClient from "./client";

const TITLE = "Senbla | Crowd Control Digital";
const DESC =
  "A pre-call digital audit of Senbla's US touring: The Legend of Korra in Concert route city by city, Sonic Live in Concert, paid media, social, ticket path, and a market-by-market approach.";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/senbla" },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "website",
    url: "/senbla",
    siteName: "Crowd Control Digital",
    images: [{ url: "/images/senbla/og-image.png", width: 1200, height: 630, alt: "Senbla digital audit by Crowd Control Digital" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/images/senbla/og-image.png"] },
};

export default function SenblaPage() {
  return <SenblaClient />;
}
