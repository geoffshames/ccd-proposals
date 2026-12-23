import type { Metadata } from "next";
import { cookies } from "next/headers";
import { CONTENT } from "@/lib/parlour-magic/content";
import { COOKIE, TOKEN } from "./access";
import ParlourMagicClient from "./client";
import Gate from "./gate";

const TITLE = "Parlour Magic: Social Media Audit and Proposal | Crowd Control Digital";
const DESC = "Prepared for the Parlour Magic team by Crowd Control Digital.";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/parlour-magic" },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "/parlour-magic", siteName: "Crowd Control Digital", images: [{ url: "/images/parlour-magic/og.png", width: 1200, height: 630, alt: "Parlour Magic social media audit and proposal" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/images/parlour-magic/og.png"] },
};

export default async function Page() {
  const ok = (await cookies()).get(COOKIE)?.value === TOKEN;
  return ok ? <ParlourMagicClient content={CONTENT} /> : <Gate />;
}
