import { ImageResponse } from "next/og";

export const alt = "CareerFriend: find jobs in one place (design mockup)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#ffffff",
          color: "#252525",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 800, color: "#2558AC" }}>{"CareerFriend"}</div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 68, fontWeight: 800, lineHeight: 1.1 }}>
          {"Find your next opportunity"}
        </div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 30, color: "#666666" }}>
          {"A design mockup with fictional demo data"}
        </div>
      </div>
    ),
    { ...size },
  );
}
