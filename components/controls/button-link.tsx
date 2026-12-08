import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  variant: "primary" | "secondary";
  external?: boolean;
  children: ReactNode;
};

export function ButtonLink({ href, variant, external = false, children }: ButtonLinkProps) {
  const className = `button button-${variant}`;
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
