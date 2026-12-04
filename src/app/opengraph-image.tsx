import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "CareerFriend — Hey, I'm Eric. Let's talk about your career.";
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
          justifyContent: "center",
          padding: "80px 96px",
          background: "#FAF8F3",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -140,
            width: 560,
            height: 560,
            borderRadius: "58% 42% 52% 48% / 50% 58% 42% 50%",
            background: "#DCE8DC",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 90,
            bottom: -150,
            width: 380,
            height: 380,
            borderRadius: "42% 58% 38% 62% / 55% 42% 58% 45%",
            background: "#F1D8C5",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", marginBottom: 36 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              background: "#345747",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24">
              <path d="M12 20c-6-3.5-8-7-7-10.5C6 6 9.500 5.500 12 8.500c2.500-3 6-2.500 7 1 1 3.500-1 7-7 10.500z" fill="#FAF8F3" />
            </svg>
          </div>
          <div style={{ marginLeft: 16, fontSize: 40, color: "#26423A", fontWeight: 700 }}>
            {`${siteConfig.brand}.`}
          </div>
        </div>
        <div style={{ fontSize: 76, lineHeight: 1.08, color: "#26423A", fontWeight: 700, maxWidth: 820, display: "flex" }}>
          Hey, I&apos;m Eric. Let&apos;s talk about your career.
        </div>
        <div style={{ marginTop: 30, fontSize: 30, color: "#4A504A", maxWidth: 760, display: "flex" }}>
          A friendly, personal guide for job seekers and anyone curious about IT.
        </div>
      </div>
    ),
    size,
  );
}
