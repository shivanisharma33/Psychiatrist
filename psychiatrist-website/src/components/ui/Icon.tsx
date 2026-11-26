import Image from "next/image";
import { cn } from "@/lib/cn";

interface IconProps {
  src: string;
  size: number;
  className?: string;
  /** Decorative by default (alt=""). Pass a label to expose to AT. */
  label?: string;
  priority?: boolean;
}

/** Renders an original Figma SVG asset at its exact design size. */
export function Icon({ src, size, className, label, priority }: IconProps) {
  return (
    <Image
      src={src}
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={size}
      height={size}
      priority={priority}
      unoptimized
      className={cn("block shrink-0", className)}
      // Responsive size classes (e.g. "size-[18px] md:size-5") take over from the default.
      style={className && /(^|\s)(md:|xl:)?size-/.test(className) ? undefined : { width: size, height: size }}
    />
  );
}
