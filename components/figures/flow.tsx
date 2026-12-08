import type { FlowDiagram } from "@/lib/flow";

export function Flow({ caption, steps }: FlowDiagram) {
  const compact = steps.every((step) => !step.note);
  return (
    <figure className="pipeline-figure">
      <ol className={compact ? "pipeline pipeline-compact" : "pipeline"} role="list">
        {steps.map((step) => (
          <li key={step.label} className="pipeline-step" data-accent={step.accent ? "" : undefined}>
            <span className="pipeline-label">{step.label}</span>
            {step.note ? <span className="pipeline-note">{step.note}</span> : null}
          </li>
        ))}
      </ol>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
