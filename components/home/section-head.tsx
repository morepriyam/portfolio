type SectionHeadProps = { id: string; title: string; intro?: string };

export function SectionHead({ id, title, intro }: SectionHeadProps) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  );
}
