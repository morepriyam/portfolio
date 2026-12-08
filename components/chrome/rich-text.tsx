import { Fragment } from "react";
import Link from "next/link";
import { ExtLink } from "@/components/chrome/ext-link";
import type { LinkText, Rich } from "@/lib/rich";

function RichLink({ part }: { part: LinkText }) {
  if (part.href.startsWith("/")) return <Link href={part.href}>{part.text}</Link>;
  return <ExtLink href={part.href}>{part.text}</ExtLink>;
}

export function RichText({ value }: { value: Rich }) {
  if (typeof value === "string") return value;
  return value.map((part, index) => (
    <Fragment key={index}>{typeof part === "string" ? part : <RichLink part={part} />}</Fragment>
  ));
}
