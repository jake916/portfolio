import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Keji-Ayodeji Eniibukun — Fullstack Developer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const heroImageBuffer = await readFile(
    join(process.cwd(), "public", "Smiling Man in Plaid Shirt Portrait.png")
  );
  const heroImageSrc = `data:image/png;base64,${heroImageBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          backgroundColor: "#0b0b0b",
          overflow: "hidden",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Background Portrait */}
        <img
          src={heroImageSrc}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top",
          }}
        />

        {/* Subtle Dark Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0, 0, 0, 0.28)",
            display: "flex",
          }}
        />

        {/* Bottom Fade into #0b0b0b */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 220,
            background:
              "linear-gradient(to top, #0b0b0b 0%, rgba(11, 11, 11, 0.65) 55%, rgba(11, 11, 11, 0) 100%)",
            display: "flex",
          }}
        />

        {/* Top Navbar Bar */}
        <div
          style={{
            position: "relative",
            width: "100%",
            padding: "36px 56px 0 56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: "#f0e9f0",
              letterSpacing: "-0.02em",
            }}
          >
            Eniibukun.
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
              fontSize: 16,
              color: "#deddd9",
            }}
          >
            <span>Works</span>
            <span>Skills</span>
            <span>About</span>
            <span>CV</span>
          </div>
        </div>

        {/* Centered Hero Copy & CTAs */}
        <div
          style={{
            position: "relative",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "0 80px 36px 80px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              fontSize: 64,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              marginBottom: 22,
            }}
          >
            <span style={{ fontWeight: 400, marginRight: 16 }}>I&apos;m a</span>
            <span style={{ fontWeight: 800 }}>Fullstack Developer</span>
          </div>

          <div
            style={{
              display: "flex",
              maxWidth: 680,
              fontSize: 21,
              lineHeight: 1.55,
              color: "#deddd9",
              textAlign: "center",
              marginBottom: 34,
            }}
          >
            I build complete web products, from the database and APIs to the
            interface people actually use.
          </div>

          {/* CTA Buttons */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "14px 30px",
                borderRadius: 9999,
                backgroundColor: "#f0e9f0",
                color: "#0b0b0b",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              VIEW MY WORK ↓
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "14px 30px",
                borderRadius: 9999,
                backgroundColor: "rgba(20, 20, 20, 0.85)",
                border: "1px solid #383838",
                color: "#f0e9f0",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              ABOUT ME ↗
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
