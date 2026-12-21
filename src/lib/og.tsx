import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

export function renderOg({ eyebrow, title, chips }: { eyebrow: string; title: string; chips: string[] }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#07080c",
          backgroundImage:
            "radial-gradient(circle at 12% 0%, rgba(99,102,241,0.45), transparent 45%), radial-gradient(circle at 95% 15%, rgba(168,85,247,0.35), transparent 40%), radial-gradient(circle at 60% 110%, rgba(34,211,238,0.2), transparent 45%)",
          color: "#eceef3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, fontWeight: 600, color: "#c7d2fe" }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 16,
              backgroundImage: "linear-gradient(135deg, #6366f1, #8b5cf6 55%, #22d3ee)",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            AA
          </div>
          {eyebrow}
        </div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2, maxWidth: 1050, color: "#ffffff" }}>
          {title}
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 26, fontWeight: 600 }}>
          {chips.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.06)",
                border: "2px solid rgba(255,255,255,0.14)",
                color: "#d4d8e2",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
