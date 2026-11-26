"use client";

import { useRef, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

export interface TabDef<T extends string> {
  id: T;
  label: string;
  glyph: string | null;
}

interface TabListProps<T extends string> {
  tabs: TabDef<T>[];
  value: T;
  onChange: (id: T) => void;
  idPrefix: string;
  label: string;
  className?: string;
  tabClassName?: string;
}

/** Figma "Tab" — role="tab" pills. Arrow keys move focus; Home/End jump. */
export function TabList<T extends string>({
  tabs,
  value,
  onChange,
  idPrefix,
  label,
  className,
  tabClassName,
}: TabListProps<T>) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % tabs.length;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next >= 0) {
      e.preventDefault();
      refs.current[next]?.focus();
      onChange(tabs[next].id);
    }
  }

  return (
    <div role="tablist" aria-label={label} className={cn("flex gap-3", className)}>
      {tabs.map((tab, i) => {
        const selected = tab.id === value;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "flex h-12 shrink-0 items-center gap-2 rounded-full px-5 py-3 t-button whitespace-nowrap transition-colors duration-150",
              selected ? "bg-brand text-white" : "border border-input bg-surface text-ink hover:bg-indigo-subtle",
              tabClassName,
            )}
          >
            {tab.glyph && <Icon src={tab.glyph} size={20} className={cn(selected && "brightness-0 invert")} />}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
