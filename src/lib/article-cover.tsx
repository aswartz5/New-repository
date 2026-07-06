import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { OG_SIZE } from "@/lib/og-image";

export { OG_SIZE as ARTICLE_COVER_SIZE };

async function loadLogoDataUri() {
  const logoData = await readFile(
    join(process.cwd(), "public/images/logo/shield-icon-square.png")
  );
  return `data:image/png;base64,${logoData.toString("base64")}`;
}

export async function buildArticleCoverContent({
  title,
  category,
  coverImage,
}: {
  title: string;
  category: string;
  coverImage?: string;
}) {
  const logoSrc = await loadLogoDataUri();

  if (coverImage) {
    const imageData = await readFile(join(process.cwd(), "public", coverImage));
    const ext = coverImage.split(".").pop() ?? "jpg";
    const photoSrc = `data:image/${ext};base64,${imageData.toString("base64")}`;

    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#060a13",
        }}
      >
        <img
          src={photoSrc}
          width={OG_SIZE.width}
          height={OG_SIZE.height}
          style={{ objectFit: "cover", width: "100%", height: "100%" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(6,10,19,0.92) 0%, rgba(6,10,19,0.35) 45%, rgba(6,10,19,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 48,
            bottom: 40,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <img src={logoSrc} width={40} height={40} />
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: "#22d3ee",
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            {category}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 80px",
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
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <img src={logoSrc} width={40} height={40} />
        <span
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: "#22d3ee",
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          {category}
        </span>
      </div>
      <div
        style={{
          fontSize: 56,
          fontWeight: 700,
          color: "#f1f5f9",
          letterSpacing: -1,
          marginTop: 28,
          lineHeight: 1.15,
          maxWidth: 980,
        }}
      >
        {title}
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
