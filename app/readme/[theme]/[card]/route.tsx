import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import {
  LinkImage,
  ProfileImage,
  linkHeight,
  profileSize,
  type ReadmeImages,
} from "@/app/readme/_render";
import {
  readmeColors,
  readmeImageIds,
  readmeLinks,
  readmeThemes,
  type ReadmeTheme,
} from "@/lib/readme";

export const dynamic = "force-static";
export const dynamicParams = false;

type Params = { theme: string; card: string };

export function generateStaticParams(): Params[] {
  return readmeThemes.flatMap((theme) => readmeImageIds.map((card) => ({ theme, card })));
}

const files: Record<keyof ReadmeImages, string> = {
  recorder: "pulse-recorder.png",
  captions: "pulse-captions.png",
  models: "pulse-models.png",
};

async function loadImages(root: string): Promise<ReadmeImages> {
  const entries = await Promise.all(
    Object.entries(files).map(async ([key, file]) => {
      const data = await readFile(join(root, "media", file));
      return [key, `data:image/png;base64,${data.toString("base64")}`] as const;
    }),
  );
  return Object.fromEntries(entries) as ReadmeImages;
}

export async function GET(_request: Request, { params }: { params: Promise<Params> }) {
  const { theme, card } = await params;
  const colors = readmeColors[theme as ReadmeTheme];
  const root = process.cwd();
  const [regular, extraBold] = await Promise.all([
    readFile(join(root, "app/_og/GolosText-Regular.ttf")),
    readFile(join(root, "app/_og/GolosText-ExtraBold.ttf")),
  ]);
  const fonts = [
    { name: "Golos Text", data: regular, style: "normal" as const, weight: 400 as const },
    { name: "Golos Text", data: extraBold, style: "normal" as const, weight: 800 as const },
  ];
  const headers = { "Cache-Control": "public, max-age=3600, s-maxage=86400" };
  const link = readmeLinks.find((item) => item.id === card);
  if (link) {
    return new ImageResponse(<LinkImage c={colors} link={link} />, {
      width: link.width,
      height: linkHeight,
      fonts,
      headers,
    });
  }
  const images = await loadImages(root);
  return new ImageResponse(<ProfileImage c={colors} images={images} />, {
    ...profileSize,
    fonts,
    headers,
  });
}
