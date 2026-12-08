import type { ReactNode } from "react";

type DisclosureProps = { label: string; children: ReactNode };

export function Disclosure({ label, children }: DisclosureProps) {
  return (
    <details className="disclosure">
      <summary>
        <span>{label}</span>
        <svg className="disclosure-icon" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="disclosure-body">{children}</div>
    </details>
  );
}
