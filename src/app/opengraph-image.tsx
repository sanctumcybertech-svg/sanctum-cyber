import { ImageResponse } from "next/og";

export const alt = "Sanctum Cyber: Blue Team & SOC Analyst Training";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "radial-gradient(circle at 20% 20%, #0d2140 0%, #071426 55%, #040b16 100%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, letterSpacing: 10, color: "#C7D1DA", fontWeight: 700 }}>
          SANCTUM <span style={{ color: "#20BCEB", marginLeft: 14 }}>CYBER</span>
        </div>
        <div style={{ display: "flex", fontSize: 74, fontWeight: 800, marginTop: 40, lineHeight: 1.05, maxWidth: 950 }}>
          Build your future in cybersecurity
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 30, color: "#C7D1DA" }}>Blue Team & SOC Analyst Training</div>
        <div style={{ display: "flex", marginTop: 50, height: 6, width: 260, background: "linear-gradient(90deg,#087FC7,#20BCEB)", borderRadius: 3 }} />
        <div style={{ display: "flex", fontSize: 22, marginTop: 24, letterSpacing: 8, color: "#8a99a8" }}>TRUST · PROTECT · DEFEND</div>
      </div>
    ),
    size,
  );
}

export const dynamic = "force-static";
