import type { ReactNode } from "react";
import type { ReadmeBar, ReadmeCard, ReadmeColors, ReadmeVisual } from "@/lib/readme";
import { readmeHeader } from "@/lib/readme";

export type ReadmeImages = Record<
  "recorder" | "captions" | "models" | "drafts" | "ehr" | "periskope",
  string
>;

export const cardSize = { width: 1200, height: 720 };
export const headerSize = { width: 1600, height: 560 };

const pad = 56;
const inner = cardSize.width - 2 * pad;

function Frame({ c, children, width, height }: { c: ReadmeColors; children: ReactNode; width: number; height: number }) {
  return (
    <div style={{ width, height, display: "flex", padding: 2 }}>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          padding: pad,
          borderRadius: 36,
          border: `2px solid ${c.hairline}`,
          background: c.surface,
          color: c.ink,
          fontFamily: "Golos Text",
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Phones({ c, images, shots, height }: { c: ReadmeColors; images: ReadmeImages; shots: readonly (keyof ReadmeImages)[]; height: number }) {
  const shotHeight = height - 48;
  const shotWidth = Math.round((shotHeight * 376) / 824);
  return (
    <div style={{ display: "flex", gap: 24, padding: 24, borderRadius: 28, background: c.stage }}>
      {shots.map((shot) => (
        <img
          key={shot}
          src={images[shot]}
          alt=""
          width={shotWidth}
          height={shotHeight}
          style={{ borderRadius: 20, border: "2px solid rgba(255, 255, 255, 0.16)" }}
        />
      ))}
    </div>
  );
}

function Arrow({ c }: { c: ReadmeColors }) {
  return (
    <svg width="40" height="20" viewBox="0 0 40 20">
      <path d="M2 10h30" stroke={c.ink2} strokeWidth="3" />
      <path d="M28 3l9 7-9 7z" fill={c.ink2} />
    </svg>
  );
}

function FlowRow({ c, visual }: { c: ReadmeColors; visual: Extract<ReadmeVisual, { kind: "flow" }> }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {visual.steps.map((step, index) => (
        <div key={step.label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {index > 0 ? <Arrow c={c} /> : null}
          <div
            style={{
              width: 212,
              height: 190,
              display: "flex",
              flexDirection: "column",
              padding: "20px 22px",
              borderRadius: 20,
              border: `2px solid ${step.accent ? c.trimInk : c.hairline}`,
              background: step.accent ? c.trimWash : c.canvas,
            }}
          >
            <div style={{ fontSize: 30, fontWeight: 800 }}>{step.label}</div>
            {step.note ? (
              <div style={{ marginTop: 10, fontSize: 24, lineHeight: 1.3, color: c.ink2 }}>{step.note}</div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

function Bar({ c, bar, max, width }: { c: ReadmeColors; bar: ReadmeBar; max: number; width: number }) {
  const solid = Math.max(6, Math.round((bar.value / max) * width));
  const extra = bar.upTo ? Math.round(((bar.upTo - bar.value) / max) * width) : 0;
  const fill = bar.strong ? c.ink : c.barMuted;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: c.ink2 }}>
        <span>{bar.label}</span>
        <span style={{ color: c.ink, fontWeight: 800 }}>{bar.text}</span>
      </div>
      <div style={{ display: "flex", width, height: 18, borderRadius: 9, background: c.canvas }}>
        <div style={{ width: solid, height: 18, borderRadius: 9, background: fill }} />
        {extra > 0 ? (
          <div style={{ width: extra, height: 18, borderRadius: 9, background: fill, opacity: 0.45 }} />
        ) : null}
      </div>
    </div>
  );
}

function Bars({ c, visual }: { c: ReadmeColors; visual: Extract<ReadmeVisual, { kind: "bars" }> }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: visual.bars.length > 2 ? 18 : 30, width: inner }}>
      {visual.bars.map((bar) => (
        <Bar key={bar.label} c={c} bar={bar} max={visual.max} width={inner} />
      ))}
      <div style={{ marginTop: 6, fontSize: 22, color: c.ink2 }}>{`${visual.caption}. Bars start at zero.`}</div>
    </div>
  );
}

function Window({ c, src, url, aspect }: { c: ReadmeColors; src: string; url?: string; aspect: number }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: inner,
        height: 400,
        borderRadius: 20,
        border: `2px solid ${c.hairline}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: 44,
          padding: "0 18px",
          gap: 10,
          background: c.canvas,
          borderBottom: `2px solid ${c.hairline}`,
        }}
      >
        {[0, 1, 2].map((dot) => (
          <div key={dot} style={{ width: 12, height: 12, borderRadius: 6, background: c.barMuted, opacity: 0.6 }} />
        ))}
        {url ? (
          <div style={{ display: "flex", flex: 1, justifyContent: "center", fontSize: 20, color: c.ink2 }}>{url}</div>
        ) : null}
      </div>
      <img src={src} alt="" width={inner - 4} height={Math.round((inner - 4) / aspect)} />
    </div>
  );
}

function Visual({ c, images, visual }: { c: ReadmeColors; images: ReadmeImages; visual: ReadmeVisual }) {
  if (visual.kind === "phones") return <Phones c={c} images={images} shots={visual.shots} height={400} />;
  if (visual.kind === "flow") return <FlowRow c={c} visual={visual} />;
  if (visual.kind === "bars") return <Bars c={c} visual={visual} />;
  const aspect = visual.image === "ehr" ? 1090 / 600 : 1600 / 1000;
  return <Window c={c} src={images[visual.image]} url={visual.url} aspect={aspect} />;
}

export function CardImage({ c, images, card }: { c: ReadmeColors; images: ReadmeImages; card: ReadmeCard }) {
  return (
    <Frame c={c} width={cardSize.width} height={cardSize.height}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: c.ink2 }}>
        <span>{card.when}</span>
        <span style={{ padding: "2px 14px", borderRadius: 999, border: `2px solid ${c.hairline}`, fontSize: 20 }}>
          {card.kind}
        </span>
      </div>
      <div style={{ marginTop: 14, fontSize: 52, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05 }}>
        {card.title}
      </div>
      <div style={{ marginTop: 12, fontSize: 28, lineHeight: 1.35, color: c.ink2 }}>{card.line}</div>
      <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 24 }}>
        <Visual c={c} images={images} visual={card.visual} />
      </div>
    </Frame>
  );
}

export function HeaderImage({ c, images }: { c: ReadmeColors; images: ReadmeImages }) {
  return (
    <Frame c={c} width={headerSize.width} height={headerSize.height}>
      <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 760 }}>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1 }}>
            {readmeHeader.name}
          </div>
          <div style={{ marginTop: 10, fontSize: 36, fontWeight: 800, color: c.ink2 }}>{readmeHeader.role}</div>
          <div style={{ marginTop: 24, fontSize: 30, lineHeight: 1.4, color: c.ink2 }}>{readmeHeader.line}</div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginTop: 28,
              padding: "12px 22px",
              borderRadius: 16,
              border: "2px solid rgba(247, 198, 0, 0.5)",
              background: c.trimWash,
              fontSize: 26,
              alignSelf: "flex-start",
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: 7, background: c.trim }} />
            {readmeHeader.status}
          </div>
        </div>
        <Phones c={c} images={images} shots={["recorder", "captions", "models"]} height={444} />
      </div>
    </Frame>
  );
}
