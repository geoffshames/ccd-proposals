import type { Metadata } from "next";
import FkdUpClient from "./client";

const TITLE = "FKD UP! for AMC | Laff Mobb Studios × Crowd Control Digital";
const DESC = "A finished hard-R comedy and a turnkey, market-by-market launch plan for AMC: 50 college markets, three tiers, one budget.";

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/fkd-up" },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "/fkd-up", siteName: "Crowd Control Digital" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

export default function FkdUpPage() {
  return <FkdUpClient />;
}
