import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow: string;
  heading: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  id?: string;
  className?: string;
  headingClassName?: string;
  bodyClassName?: string;
}

/** Eyebrow + H2 + optional lead (Figma "Section Heading" component). */
export function SectionHeading({
  eyebrow,
  heading,
  body,
  align = "left",
  id,
  className,
  headingClassName,
  bodyClassName,
}: SectionHeadingProps) {
  return (
    <div
      data-reveal
      className={cn(
        "flex flex-col gap-3 md:gap-4",
        align === "center" ? "items-start text-left md:items-center md:text-center" : "items-start",
        className,
      )}
    >
      <p className="t-eyebrow">{eyebrow}</p>
      <h2 id={id} className={cn("t-h2 w-full", headingClassName)}>
        {heading}
      </h2>
      {body && <p className={cn("w-full text-secondary t-body md:t-body-lg", bodyClassName)}>{body}</p>}
    </div>
  );
}
