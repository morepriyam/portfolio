import type { FlowDiagram } from "@/lib/flow";

export function Flow({ caption, steps }: FlowDiagram) {
  const compact = steps.every((step) => !step.note);
  return (
    <figure className="flow-figure">
      <ol className={compact ? "flow flow-compact" : "flow"}>
        {steps.map((step) => (
          <li key={step.label} className="flow-step" data-accent={step.accent ? "" : undefined}>
            <span className="flow-label">{step.label}</span>
            {step.note ? <span className="flow-note">{step.note}</span> : null}
          </li>
        ))}
      </ol>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
