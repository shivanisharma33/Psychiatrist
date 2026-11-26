import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export type ButtonVariant = "primary" | "secondary" | "on-dark" | "outline-on-dark" | "whatsapp";
export type ButtonSize = "lg" | "md";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-hover active:bg-brand-press",
  secondary: "bg-surface text-brand border-[1.5px] border-brand hover:bg-indigo-subtle active:bg-mental",
  "on-dark": "bg-surface text-brand hover:bg-indigo-subtle active:bg-mental",
  "outline-on-dark": "text-white border-[1.5px] border-white hover:bg-white/10 active:bg-white/20",
  whatsapp: "bg-whatsapp text-ink hover:brightness-95 active:brightness-90",
};

const sizeClasses: Record<ButtonSize, string> = {
  lg: "h-14 px-8 py-4",
  md: "h-12 px-6 py-3",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: string;
  trailingIcon?: string;
  iconSize?: number;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

type AsLink = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type AsButton = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = AsLink | AsButton;

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "lg",
  fullWidth = false,
  className?: string,
) {
  return cn(
    "group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full whitespace-nowrap t-button",
    "transition-[background-color,filter,box-shadow,transform] duration-150 ease-out",
    "disabled:opacity-60 aria-disabled:opacity-60",
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && "w-full",
    className,
  );
}

function Content({ leadingIcon, trailingIcon, iconSize = 20, children }: CommonProps) {
  return (
    <>
      {leadingIcon && <Icon src={leadingIcon} size={iconSize} />}
      <span>{children}</span>
      {trailingIcon && (
        <Icon
          src={trailingIcon}
          size={iconSize}
          className="transition-transform duration-150 ease-out group-hover/btn:translate-x-0.5"
        />
      )}
    </>
  );
}

export function Button(props: ButtonProps) {
  const { variant, size, leadingIcon, trailingIcon, iconSize, fullWidth, children, className, ...rest } = props;
  const classes = buttonClasses(variant, size, fullWidth, className);
  const content = (
    <Content leadingIcon={leadingIcon} trailingIcon={trailingIcon} iconSize={iconSize}>
      {children}
    </Content>
  );

  if (typeof props.href === "string") {
    const { href, ...anchorRest } = rest as Omit<AsLink, keyof CommonProps>;
    // Route changes use next/link; in-page (#hash) links stay native anchors so
    // browser smooth-scrolling and hashchange work on every page.
    const isInternal = href.startsWith("/") && !href.includes("#");
    if (isInternal) {
      return (
        <Link href={href} className={classes} {...anchorRest}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorRest}>
        {content}
      </a>
    );
  }

  const buttonRest = rest as Omit<AsButton, keyof CommonProps>;
  return (
    <button type="button" className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
