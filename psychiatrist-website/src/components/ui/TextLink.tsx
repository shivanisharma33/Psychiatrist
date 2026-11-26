import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

const base =
  "group/link inline-flex shrink-0 items-center gap-1.5 rounded-input px-0.5 py-1 t-body-strong text-brand whitespace-nowrap hover:underline underline-offset-4";

function Arrow() {
  return (
    <Icon
      src="/icons/arrow-right-brand-18.svg"
      size={18}
      className="transition-transform duration-150 ease-out group-hover/link:translate-x-0.5"
    />
  );
}

type LinkProps = { href: string; label: string; className?: string } & Omit<
  ComponentPropsWithoutRef<"a">,
  "href" | "className" | "children"
>;

/** Inline link with arrow (Figma "Text Link"). */
export function TextLink({ href, label, className, ...rest }: LinkProps) {
  return href.startsWith("/") && !href.includes("#") ? (
    <Link href={href} className={cn(base, className)} {...rest}>
      <span>{label}</span>
      <Arrow />
    </Link>
  ) : (
    <a href={href} className={cn(base, className)} {...rest}>
      <span>{label}</span>
      <Arrow />
    </a>
  );
}

type ButtonLinkProps = { label: string; className?: string } & Omit<
  ComponentPropsWithoutRef<"button">,
  "className" | "children"
>;

/** Same visual as TextLink, for in-page actions (e.g. opening a dialog). */
export function TextLinkButton({ label, className, ...rest }: ButtonLinkProps) {
  return (
    <button type="button" className={cn(base, className)} {...rest}>
      <span>{label}</span>
      <Arrow />
    </button>
  );
}
