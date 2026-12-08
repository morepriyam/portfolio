import type { ReactNode } from "react";

type FigureProps = {
  n?: number;
  wide?: boolean;
  caption: ReactNode;
  note?: string;
  children: ReactNode;
};

export function Figure({ n, wide = false, caption, note, children }: FigureProps) {
  return (
    <figure className={wide ? "figure wide" : "figure"}>
      {children}
      <figcaption>
        {n ? <span className="label">Figure {n}.</span> : null} {caption}
        {note ? <span className="note">{note}</span> : null}
      </figcaption>
    </figure>
  );
}
