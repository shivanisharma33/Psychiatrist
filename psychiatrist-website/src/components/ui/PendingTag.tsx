import { showPendingContent } from "@/config/site";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

/**
 * Figma "Pending Tag" review flag. Marks content awaiting medical/legal
 * confirmation. Rendered only in review mode (see config/site.ts).
 */
export function PendingTag({ label, className }: { label: string; className?: string }) {
  if (!showPendingContent) return null;
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-warning bg-warning-bg py-1 pr-2.5 pl-2 t-caption text-warning",
        className,
      )}
    >
      <Icon src="/icons/icon-alert.svg" size={14} />
      <span className="whitespace-nowrap">{label}</span>
    </span>
  );
}
