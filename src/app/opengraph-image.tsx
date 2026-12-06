import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt =
  "Vrindavan Trip — Mathura, Vrindavan, Gokul, Govardhan & Barsana Tour Packages";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "64px",
          background:
            "linear-gradient(135deg, #062A46 0%, #0B3558 60%, #18324A 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              backgroundColor: "#F5C32B",
              color: "#062A46",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "24px",
              fontWeight: 800,
              letterSpacing: "0.04em",
            }}
          >
            {siteConfig.name.toUpperCase()}
          </div>
          <span
            style={{
              fontSize: "24px",
              color: "#FFF4C7",
              fontWeight: 600,
            }}
          >
            {siteConfig.tagline}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.12,
              maxWidth: "980px",
            }}
          >
            Divine Journeys to Mathura, Vrindavan & Braj Bhoomi
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#D9E2EA",
              maxWidth: "920px",
              lineHeight: 1.4,
            }}
          >
            Private AC Cabs • Experienced Local Drivers • Custom Temple Darshan
            Tour Packages Starting ₹1,499
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(255, 255, 255, 0.2)",
            paddingTop: "24px",
            fontSize: "24px",
            color: "#F5C32B",
            fontWeight: 700,
          }}
        >
          <span>{siteConfig.url.replace(/^https?:\/\//, "")}</span>
          <span>Call: {siteConfig.phone}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
