import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = `${SITE_NAME} — Managed IT & Cybersecurity for SMBs`;

export async function buildOgContent() {
  const logoData = await readFile(
    join(process.cwd(), "public/images/logo/shield-icon-square.png")
  );
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #060a13 0%, #0d1526 55%, #060a13 100%)",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -140,
          right: -140,
          width: 480,
          height: 480,
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(34,211,238,0.35) 0%, rgba(34,211,238,0) 70%)",
        }}
      />
      <img src={logoSrc} width={120} height={120} style={{ marginBottom: 28 }} />
      <div
        style={{
          fontSize: 76,
          fontWeight: 700,
          color: "#f1f5f9",
          letterSpacing: -1.5,
        }}
      >
        {SITE_NAME}
      </div>
      <div
        style={{
          fontSize: 32,
          color: "#94a3b8",
          marginTop: 18,
        }}
      >
        {SITE_TAGLINE}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100%",
          height: 10,
          background: "#22d3ee",
        }}
      />
    </div>
  );
}
