import type { ReadmeColors, ReadmeIcon, ReadmeLink } from "@/lib/readme";
import { readmeProfile } from "@/lib/readme";

export type ReadmeImages = Record<"recorder" | "captions" | "models", string>;

export const profileSize = { width: 1600, height: 600 };
export const linkHeight = 80;

const pad = 40;

function Phones({ c, images }: { c: ReadmeColors; images: ReadmeImages }) {
  const shotHeight = profileSize.height - 2 * pad - 4 - 48;
  const shotWidth = Math.round((shotHeight * 376) / 824);
  return (
    <div style={{ display: "flex", gap: 20, padding: 24, borderRadius: 28, background: c.stage }}>
      {(["recorder", "captions", "models"] as const).map((shot) => (
        <img
          key={shot}
          src={images[shot]}
          alt=""
          width={shotWidth}
          height={shotHeight}
          style={{ borderRadius: 22, border: `3px solid ${c.screenEdge}` }}
        />
      ))}
    </div>
  );
}

export function ProfileImage({ c, images }: { c: ReadmeColors; images: ReadmeImages }) {
  return (
    <div
      style={{ width: profileSize.width, height: profileSize.height, display: "flex", padding: 2 }}
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          gap: 56,
          padding: pad,
          borderRadius: 36,
          border: `2px solid ${c.hairline}`,
          background: c.surface,
          color: c.ink,
          fontFamily: "Golos Text",
        }}
      >
        <Phones c={c} images={images} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 30 }}>
          {readmeProfile.stats.map((stat) => (
            <div key={stat.value} style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{ fontSize: 66, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1 }}
              >
                {stat.value}
              </div>
              <div style={{ marginTop: 8, fontSize: 28, lineHeight: 1.3, color: c.ink2 }}>
                {stat.label}
              </div>
            </div>
          ))}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "10px 22px",
              borderRadius: 16,
              border: `2px solid ${c.trimInk}`,
              background: c.trimWash,
              fontSize: 26,
              alignSelf: "flex-start",
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 7, background: c.trim }} />
            {readmeProfile.status}
          </div>
        </div>
      </div>
    </div>
  );
}

const iconPaths: Record<ReadmeIcon, string[]> = {
  site: [
    "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
    "M3 12h18",
    "M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z",
  ],
  resume: ["M6 3h8l4 4v14H6z", "M9 12h6", "M9 16h6"],
  linkedin: [
    "M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z",
    "M8 10v7",
    "M8 7v.01",
    "M12 17v-7",
    "M12 13c0-2 1.2-3 2.6-3S17 11 17 13v4",
  ],
  email: [
    "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    "M4 7l8 6 8-6",
  ],
  thesis: [
    "M4 5c3-1.3 5.7-1.3 8 0 2.3-1.3 5-1.3 8 0v14c-3-1.3-5.7-1.3-8 0-2.3-1.3-5-1.3-8 0z",
    "M12 5v14",
  ],
};

function Icon({ icon, color }: { icon: ReadmeIcon; color: string }) {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24">
      {iconPaths[icon].map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

export function LinkImage({ c, link }: { c: ReadmeColors; link: ReadmeLink }) {
  return (
    <div style={{ width: link.width, height: linkHeight, display: "flex", padding: 2 }}>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          borderRadius: 18,
          border: `2px solid ${c.hairline}`,
          background: c.surface,
          color: c.ink,
          fontFamily: "Golos Text",
          fontSize: 30,
          fontWeight: 400,
        }}
      >
        <Icon icon={link.id} color={link.id === "site" ? c.trimInk : c.ink2} />
        {link.text}
      </div>
    </div>
  );
}
