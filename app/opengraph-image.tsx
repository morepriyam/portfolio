import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Priyam More, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const dir = join(process.cwd(), "app/_og");
  const [regular, italic] = await Promise.all([
    readFile(join(dir, "Newsreader-Regular.ttf")),
    readFile(join(dir, "Newsreader-Italic.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "84px 96px",
          background: "#fbfbfa",
          color: "#1a1c21",
          fontFamily: "Newsreader",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, lineHeight: 1.1 }}>Priyam More</div>
          <div style={{ fontSize: 40, color: "#5c6270", marginTop: 12 }}>Software engineer</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 34, lineHeight: 1.4, maxWidth: 940 }}>
          <div style={{ display: "flex" }}>
            Led Pulse from concept to the App Store and Google Play, and built its Swift and Kotlin
            video engine.
          </div>
          <div style={{ display: "flex", marginTop: 28, fontStyle: "italic", color: "#1f44b0", fontSize: 30 }}>
            morepriyam.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: regular, style: "normal", weight: 400 },
        { name: "Newsreader", data: italic, style: "italic", weight: 400 },
      ],
    },
  );
}
