import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "FKD UP! for AMC, a launch plan from Laff Mobb Studios and Crowd Control Digital";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A0A0A",
          backgroundImage: "radial-gradient(70% 60% at 80% 20%, rgba(253,55,55,0.20), transparent 70%)",
          color: "#ffffff",
          padding: "56px 64px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 17, letterSpacing: 3.5, textTransform: "uppercase" }}>
          <img src="https://proposal.crowdcontroldigital.com/brand/CC-LOGO-2024-WHITE.png" alt="Crowd Control Digital" width="300" height="42" style={{ objectFit: "contain" }} />
          <span style={{ color: "rgba(255,255,255,.55)" }}>Prepared for AMC</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 5, textTransform: "uppercase", color: "rgba(255,255,255,.72)" }}>Laff Mobb Presents</div>
          <div style={{ display: "flex", marginTop: 14, fontSize: 170, lineHeight: 0.9, fontWeight: 800, letterSpacing: -6, textTransform: "uppercase" }}>
            <span>FKD&nbsp;</span>
            <span style={{ color: "#FD3737" }}>UP!</span>
          </div>
          <div style={{ display: "flex", marginTop: 26, fontSize: 34, lineHeight: 1.2, color: "rgba(255,255,255,.82)" }}>A finished hard-R comedy. A turnkey launch.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,.18)", paddingTop: 22, fontSize: 20, color: "rgba(255,255,255,.72)" }}>
          <span style={{ display: "flex" }}>50 college markets. Three tiers. One budget.</span>
          <span style={{ display: "flex", color: "#FD3737" }}>2027 Theatrical</span>
        </div>
      </div>
    ),
    size,
  );
}
