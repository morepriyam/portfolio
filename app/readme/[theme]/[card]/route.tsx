import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { CardImage, HeaderImage, cardSize, headerSize, type ReadmeImages } from "@/app/readme/_render";
import { readmeCardIds, readmeCards, readmeColors, readmeThemes, type ReadmeTheme } from "@/lib/readme";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { theme: string; card: string };

export function generateStaticParams(): Params[] {
  return readmeThemes.flatMap((theme) => readmeCardIds.map((card) => ({ theme, card })));
}

const files: Record<keyof ReadmeImages, string> = {
  recorder: "pulse-recorder.png",
  captions: "pulse-captions.png",
  models: "pulse-models.png",
  drafts: "pulse-drafts.png",
  ehr: "ehr-dashboard.jpg",
  periskope: "periskope-chat.jpg",
};

async function loadImages(root: string): Promise<ReadmeImages> {
  const entries = await Promise.all(
    Object.entries(files).map(async ([key, file]) => {
      const data = await readFile(join(root, "media", file));
      const type = file.endsWith(".png") ? "image/png" : "image/jpeg";
      return [key, `data:${type};base64,${data.toString("base64")}`] as const;
    }),
  );
  return Object.fromEntries(entries) as ReadmeImages;
}

export async function GET(_request: Request, { params }: { params: Promise<Params> }) {
  const { theme, card } = await params;
  const colors = readmeColors[theme as ReadmeTheme];
  const root = process.cwd();
  const [regular, extraBold, images] = await Promise.all([
    readFile(join(root, "app/_og/GolosText-Regular.ttf")),
    readFile(join(root, "app/_og/GolosText-ExtraBold.ttf")),
    loadImages(root),
  ]);
  const fonts = [
    { name: "Golos Text", data: regular, style: "normal" as const, weight: 400 as const },
    { name: "Golos Text", data: extraBold, style: "normal" as const, weight: 800 as const },
  ];
  const found = readmeCards.find((item) => item.id === card);
  const element = found ? (
    <CardImage c={colors} images={images} card={found} />
  ) : (
    <HeaderImage c={colors} images={images} />
  );
  const size = found ? cardSize : headerSize;
  return new ImageResponse(element, {
    ...size,
    fonts,
    headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
