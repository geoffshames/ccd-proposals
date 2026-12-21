import type { Metadata } from "next";
import SowoDebut from "../sowo-debut/client";
import { ko } from "@/lib/sowo-debut/copy";

const TITLE = "SOWØ 데뷔 싱글 플랜 | Transparent Arts × Crowd Control";
const DESC = "한국과 일본에 집중한 SOWØ 데뷔 싱글 디지털 캠페인. 2027년 1월 4일 ~ 3월 21일.";
const OG = [{ url: "/sowo-debut/opengraph-image?v=1", width: 1200, height: 630 }];

export const metadata: Metadata = {
  metadataBase: new URL("https://proposal.crowdcontroldigital.com"),
  title: TITLE,
  description: DESC,
  robots: { index: false, follow: false },
  alternates: { canonical: "/sowo-debut-ko", languages: { en: "/sowo-debut", ko: "/sowo-debut-ko" } },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "/sowo-debut-ko", siteName: "Crowd Control Digital", images: OG },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: OG },
};

export default function Page() {
  return <SowoDebut c={ko} />;
}
