import { ImageResponse } from "next/og";

export const alt = "РемонтДом — из бетона в готовый интерьер";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const deployedUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (deployedUrl ? `https://${deployedUrl}` : "http://localhost:3000");

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#F4F4EF",
          color: "#101113",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            width: 600,
            padding: "54px 50px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", fontSize: 22, fontWeight: 700 }}>
            РемонтДом
            <span style={{ width: 9, height: 9, marginLeft: 9, background: "#B8FF57" }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#2C58D7", fontSize: 17, fontWeight: 700, letterSpacing: "0.15em" }}>
              ДЕМО-КЕЙС · UX/UI + РАЗРАБОТКА + AI
            </div>
            <div
              style={{
                marginTop: 26,
                display: "flex",
                flexDirection: "column",
                fontFamily: "Georgia, serif",
                fontSize: 70,
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
              }}
            >
              <div style={{ display: "flex" }}>Из бетона —</div>
              <div style={{ display: "flex" }}>в готовый</div>
              <div style={{ display: "flex", color: "#2C58D7" }}>интерьер</div>
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 18, color: "#686A6D" }}>
            Портфолио-кейс Натальи Смирновой
          </div>
        </div>

        <div
          style={{
            width: 600,
            height: 630,
            display: "flex",
            position: "relative",
            overflow: "hidden",
            borderLeft: "1px solid #D4D4CE",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${siteUrl}/images/hero-before-after.png`}
            alt=""
            width="600"
            height="900"
            style={{ width: 600, height: 900, objectFit: "cover", objectPosition: "50% 50%", marginTop: -135 }}
          />
          <div style={{ position: "absolute", inset: 0, display: "flex", border: "20px solid rgba(244,244,239,0.12)" }} />
        </div>
      </div>
    ),
    size,
  );
}
