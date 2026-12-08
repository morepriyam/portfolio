import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { palette } from "@/lib/palette";

export const alt = "Priyam More, software engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const root = process.cwd();
  const [regular, extraBold, portrait] = await Promise.all([
    readFile(join(root, "app/_og/GolosText-Regular.ttf")),
    readFile(join(root, "app/_og/GolosText-ExtraBold.ttf")),
    readFile(join(root, "media/priyam-portrait.jpg")),
  ]);
  const photo = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          padding: 80,
          background: palette.canvas,
          color: palette.ink,
          fontFamily: "Golos Text",
        }}
      >
        <div
          style={{
            width: 600,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}>
              Priyam More
            </div>
            <div style={{ fontSize: 40, color: palette.ink2, marginTop: 12 }}>Software engineer</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 32, lineHeight: 1.35 }}>
              Led Pulse from concept to the App Store and Google Play, and built its Swift and Kotlin
              video engine.
            </div>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 800, marginTop: 24 }}>
              morepriyam.com
            </div>
          </div>
        </div>
        <img
          src={photo}
          alt=""
          width={376}
          height={470}
          style={{ width: 376, height: 470, objectFit: "cover", borderRadius: 24 }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Golos Text", data: regular, style: "normal", weight: 400 },
        { name: "Golos Text", data: extraBold, style: "normal", weight: 800 },
      ],
    },
  );
}
