import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const alt = "SOWØ debut single plan. The single comes first.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [font, art, logo, ta] = await Promise.all([
    readFile(path.join(process.cwd(), "public/brand/N27-Bold.otf")),
    readFile(path.join(process.cwd(), "public/images/sowo-debut/og.jpg")),
    readFile(path.join(process.cwd(), "public/brand/CC-LOGO-2024-WHITE.png")),
    readFile(path.join(process.cwd(), "public/brand/TA-LOGO-WHITE.png")),
  ]);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#000", color: "#fff", fontFamily: "N27" }}>
      <img src={"data:image/jpeg;base64," + art.toString("base64")} width={1200} height={679} style={{ position: "absolute", top: -10, left: 0 }} alt="" />
      <div style={{ position: "absolute", left: 0, top: 300, width: 1200, height: 330, display: "flex", background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,.88) 55%, #000 100%)" }} />
      <div style={{ position: "absolute", left: 56, right: 56, bottom: 44, display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 88, lineHeight: 0.95, letterSpacing: -3, display: "flex" }}>THE SINGLE COMES FIRST</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 24 }}>
          <div style={{ fontSize: 26, display: "flex" }}>SOWØ DEBUT SINGLE PLAN</div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}><img src={"data:image/png;base64," + ta.toString("base64")} width={170} height={46} alt="" /><div style={{ fontSize: 22, display: "flex" }}>×</div><img src={"data:image/png;base64," + logo.toString("base64")} width={190} height={27} alt="" /></div>
        </div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "N27", data: font, weight: 700, style: "normal" }] }
  );
}
