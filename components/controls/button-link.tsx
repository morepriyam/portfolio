import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  variant: "primary" | "secondary";
  children: ReactNode;
};

export function ButtonLink({ href, variant, children }: ButtonLinkProps) {
  return (
    <a href={href} className={`button button-${variant}`}>
      {children}
    </a>
  );
}
