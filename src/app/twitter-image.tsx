import { ImageResponse } from "next/og";
import { buildOgContent, OG_ALT, OG_SIZE } from "@/lib/og-image";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(await buildOgContent(), { ...OG_SIZE });
}
