import { ImageResponse } from "next/og";

export const alt = "FitWithAbhinav — Online Fitness Coaching by Abhinav Joshi";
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
          backgroundColor: "#161513",
          color: "#EDE8DF",
          padding: "72px",
          border: "12px solid #2A2723",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "2px solid #3A352F",
            paddingBottom: "24px",
          }}
        >
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            FITWITHABHINAV
          </div>
          <div
            style={{
              fontSize: 22,
              color: "#C8481C",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            ONLINE COACHING / INDIA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              maxWidth: "960px",
            }}
          >
            TRAIN WITH A PLAN MADE FOR YOU.
          </div>
          <div style={{ fontSize: 28, color: "#B8B0A4", maxWidth: "780px" }}>
            Fat loss, muscle gain, and general fitness coaching by Abhinav Joshi.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #3A352F",
            paddingTop: "24px",
            fontSize: 24,
          }}
        >
          <div style={{ color: "#C8481C", fontWeight: 700 }}>
            PLANS FROM ₹999
          </div>
          <div style={{ color: "#EDE8DF" }}>wa.me/917415917942</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
