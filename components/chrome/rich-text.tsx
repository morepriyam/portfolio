import { Fragment } from "react";
import { ExtLink } from "@/components/chrome/ext-link";
import type { Rich } from "@/lib/rich";

export function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return value;
  return value.map((part, index) => (
    <Fragment key={index}>
      {typeof part === "string" ? part : <ExtLink href={part.href}>{part.text}</ExtLink>}
    </Fragment>
  ));
}
