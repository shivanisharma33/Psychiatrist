import type { CSSProperties } from "react";

/** Props for a scroll-reveal element, with an optional stagger step (ms). */
export function reveal(index = 0, step = 90): { "data-reveal": true; style?: CSSProperties } {
  return index > 0
    ? { "data-reveal": true, style: { "--reveal-delay": `${index * step}ms` } as CSSProperties }
    : { "data-reveal": true };
}
