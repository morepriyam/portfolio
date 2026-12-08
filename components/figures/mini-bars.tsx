type Bar = {
  label: string;
  value: number;
  upTo?: number;
  text: string;
  tone: "strong" | "muted";
};

export type MiniBarsProps = {
  title: string;
  caption: string;
  max: number;
  bars: readonly Bar[];
};

function percent(value: number, max: number) {
  return `${(value / max) * 100}%`;
}

export function MiniBars({ title, caption, max, bars }: MiniBarsProps) {
  return (
    <figure className="minibars" aria-label={title}>
      <figcaption>{caption}</figcaption>
      {bars.map((bar) => (
        <div className="minibar" key={bar.label}>
          <span className="minibar-label">{bar.label}</span>
          <svg width="100%" height="10" aria-hidden="true" className={`minibar-track tone-${bar.tone}`}>
            <rect width={percent(bar.value, max)} height="10" rx="5" />
            {bar.upTo ? (
              <rect
                x={percent(bar.value, max)}
                width={percent(bar.upTo - bar.value, max)}
                height="10"
                rx="5"
                fillOpacity="0.45"
              />
            ) : null}
          </svg>
          <span className="minibar-value">{bar.text}</span>
        </div>
      ))}
    </figure>
  );
}
