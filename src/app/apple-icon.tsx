import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#345747",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 64 64">
          <path
            d="M32 56C14 45 8 34 11 25c3-10 15.500-11 21-3 5.500-8 18-7 21 3 3 9-3 20-21 31z"
            fill="#F1D8C5"
          />
        </svg>
      </div>
    ),
    size,
  );
}
