import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#11110f",
          color: "#f4f0e7",
          padding: "72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-100px",
            top: "-170px",
            width: "620px",
            height: "620px",
            borderRadius: "50%",
            border: "1px solid #393932",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            color: "#d5ff70",
            fontSize: "22px",
            letterSpacing: "4px",
            textTransform: "uppercase",
          }}
        >
          <span>OE</span>
          <span style={{ color: "#aaa69a" }}>Portfolio / 2026</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              color: "#d5ff70",
              fontSize: "20px",
              letterSpacing: "4px",
              textTransform: "uppercase",
            }}
          >
            Software Engineer · Nigeria
          </div>
          <div
            style={{
              maxWidth: "900px",
              fontSize: "84px",
              fontWeight: 600,
              letterSpacing: "-5px",
              lineHeight: 1,
            }}
          >
            Owolabi Emmanuel
          </div>
          <div
            style={{
              maxWidth: "760px",
              color: "#aaa69a",
              fontSize: "29px",
              lineHeight: 1.4,
            }}
          >
            Building thoughtful web and mobile products with React, Next.js,
            React Native, and TypeScript.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            color: "#aaa69a",
            fontSize: "18px",
            letterSpacing: "2px",
          }}
        >
          NUELAY.DEV
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
