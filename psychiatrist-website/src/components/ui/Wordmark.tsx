import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/** Original Figma wordmark: mark + "Dr. Abhinav" / "Ashok Hospital". */
export function Wordmark({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("flex shrink-0 items-center gap-3 rounded-input", className)}>
      <Icon src={onDark ? "/icons/logo-mark-dark.svg" : "/icons/logo-mark.svg"} size={40} priority />
      <span className="flex flex-col whitespace-nowrap leading-[1.3]">
        <span className={cn("t-card-heading", onDark ? "text-white" : "text-ink")}>Dr. Abhinav Dhami</span>
        <span className="sr-only">, </span>
        <span
          className={cn(
            "text-[12px] leading-[1.3] font-medium tracking-[1.2px] uppercase",
            onDark ? "text-on-dark-muted" : "text-brand",
          )}
        >
          Ashok Hospital
        </span>
      </span>
    </Link>
  );
}
