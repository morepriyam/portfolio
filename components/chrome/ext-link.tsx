import type { ReactNode } from "react";

type ExtLinkProps = { href: string; className?: string; children: ReactNode };

export function ExtLink({ href, className, children }: ExtLinkProps) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
