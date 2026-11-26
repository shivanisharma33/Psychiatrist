"use client";

/*
 * Presentational screens of the Booking Flow (Figma "Booking Flow / Desktop").
 * Used by the live modal (BookingFlow) and by the static section preview.
 */
import Image from "next/image";
import { useId, useMemo, useState, type KeyboardEvent, type ReactNode, type Ref } from "react";
import { siteConfig, telHref } from "@/config/site";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";
import { Wordmark } from "@/components/ui/Wordmark";
import { maxBookableDate, todayIST } from "@/schemas/appointment";
import {
  areaQ,
  areaTopics,
  bookingForQ,
  confirmationQ,
  consultationTypeQ,
  contactQ,
  dateQ,
  labelOf,
  lucide,
  preferenceQ,
  reassurance,
  reviewQ,
  stepLabels,
  stepPercent,
  timeQ,
  welcome,
  type BookingAnswers,
  type Option,
  type Screen,
} from "./bookingData";

export type FieldErrors = Partial<Record<"fullName" | "mobile" | "email" | "consent", string>>;
export type SubmitStatus = "idle" | "submitting" | "error" | "offline" | "dev";

export interface BookingViewProps {
  screen: Screen;
  answers: BookingAnswers;
  preview?: boolean;
  status?: SubmitStatus;
  errors?: FieldErrors;
  stepError?: string | null;
  reference?: string | null;
  headingRef?: Ref<HTMLHeadingElement>;
  onChange?: (patch: Partial<BookingAnswers>) => void;
  onContinue?: () => void;
  onBack?: () => void;
  onClose?: () => void;
  onSkip?: () => void;
  onEdit?: (screen: Screen) => void;
  onSubmit?: () => void;
}

const noop = () => {};

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

function PrimaryButton({
  children,
  onClick,
  arrow = true,
  loading = false,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  arrow?: boolean;
  loading?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className={cn(
        "group/btn inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-8 t-button whitespace-nowrap text-white transition-colors duration-150 hover:bg-brand-hover active:bg-brand-press disabled:opacity-80",
        className,
      )}
    >
      {loading && <Icon src={lucide("loader", "white")} size={20} className="animate-spin" />}
      <span>{children}</span>
      {arrow && !loading && (
        <Icon
          src="/icons/arrow-right-white.svg"
          size={20}
          className="transition-transform duration-150 group-hover/btn:translate-x-0.5"
        />
      )}
    </button>
  );
}

function SecondaryButton({
  children,
  onClick,
  href,
  icon,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  icon?: string;
  className?: string;
}) {
  const cls = cn(
    "inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full border-[1.5px] border-brand bg-surface px-8 t-button whitespace-nowrap text-brand transition-colors duration-150 hover:bg-indigo-subtle",
    className,
  );
  const inner = (
    <>
      {icon && <Icon src={lucide(icon)} size={20} />}
      <span>{children}</span>
    </>
  );
  return href ? (
    <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

function EnterHint() {
  return <span className="hidden t-small text-secondary md:inline">press Enter ↵</span>;
}

function Alert({
  type,
  title,
  children,
}: {
  type: "error" | "offline" | "warning" | "info";
  title: string;
  children: ReactNode;
}) {
  const tone =
    type === "error"
      ? { bg: "bg-error-bg", icon: lucide("alert", "error") }
      : type === "offline"
        ? { bg: "bg-warning-bg", icon: lucide("wifi-off", "warning") }
        : type === "warning"
          ? { bg: "bg-warning-bg", icon: lucide("alert", "warning") }
          : { bg: "bg-indigo-subtle", icon: lucide("info") };
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={cn("flex w-full items-start gap-3 rounded-alt p-4", tone.bg)}
    >
      <Icon src={tone.icon} size={20} className="mt-0.5" />
      <div className="flex flex-col gap-0.5">
        <p className="t-body-strong text-ink">{title}</p>
        <p className="t-small text-ink">{children}</p>
      </div>
    </div>
  );
}

/** Lettered radio options (Figma "Booking Option", Kind=Card / Kind=Row). */
function OptionGroup<T extends string>({
  label,
  options,
  value,
  onSelect,
  kind,
  preview,
}: {
  label: string;
  options: Option<T>[];
  value: T | null;
  onSelect: (v: T) => void;
  kind: "card" | "row";
  preview?: boolean;
}) {
  const enabled = options.filter((o) => !o.disabled);
  const focusIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value && !o.disabled),
  );
  const firstEnabled = options.findIndex((o) => !o.disabled);
  const tabStop = value && !options.find((o) => o.value === value)?.disabled ? focusIndex : firstEnabled;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const dir =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    let j = i;
    do j = (j + dir + options.length) % options.length;
    while (options[j].disabled);
    const btns = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=radio]");
    btns?.[j]?.focus();
    onSelect(options[j].value);
  };

  return (
    <div role="radiogroup" aria-label={label} className="flex w-full flex-col gap-3">
      {options.map((o, i) => {
        const selected = o.value === value;
        const letter = String.fromCharCode(65 + i);
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-disabled={o.disabled || undefined}
            disabled={o.disabled}
            tabIndex={preview ? -1 : i === tabStop ? 0 : -1}
            data-letter={letter}
            onClick={() => !o.disabled && onSelect(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "flex w-full items-center text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand focus-visible:ring-offset-2",
              kind === "card" ? "gap-4 rounded-card-sm p-5" : "gap-4 rounded-alt px-4 py-3.5",
              o.disabled
                ? "cursor-not-allowed border border-line bg-canvas"
                : selected
                  ? "border-2 border-brand bg-mental"
                  : "border border-line bg-surface hover:border-input hover:bg-indigo-subtle",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-lg border t-small-strong",
                selected
                  ? "border-brand bg-brand text-white"
                  : o.disabled
                    ? "border-line bg-surface text-secondary"
                    : "border-input bg-surface text-ink",
              )}
            >
              {letter}
            </span>
            {kind === "card" && o.icon && (
              <span
                className={cn(
                  "flex size-12 shrink-0 items-center justify-center rounded-[14px]",
                  o.disabled ? "bg-line" : "bg-indigo-subtle",
                )}
              >
                <Icon src={lucide(o.icon, o.disabled ? "secondary" : "brand")} size={24} />
              </span>
            )}
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span
                className={cn(
                  kind === "card" ? "t-card-heading-sm" : "t-body-strong",
                  o.disabled ? "text-secondary" : "text-ink",
                )}
              >
                {o.title}
              </span>
              {o.description && <span className="t-small text-secondary">{o.description}</span>}
            </span>
            <span
              aria-hidden="true"
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full border-[1.5px]",
                selected ? "border-brand bg-brand" : o.disabled ? "border-line bg-surface" : "border-input bg-surface",
              )}
            >
              {selected && <Icon src={lucide("check", "white")} size={14} />}
            </span>
          </button>
        );
      })}
      {enabled.length === 0 && null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Date picker                                                         */
/* ------------------------------------------------------------------ */

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const WEEKDAYS_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const pad = (n: number) => String(n).padStart(2, "0");
const iso = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const parseIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return { y, m: m - 1, d };
};

export function formatLongDate(s: string) {
  const { y, m, d } = parseIso(s);
  const dow = new Date(Date.UTC(y, m, d)).getUTCDay();
  return `${WEEKDAYS_LONG[dow]}, ${d} ${MONTHS[m]} ${y}`;
}
export function formatShortDate(s: string) {
  const { y, m, d } = parseIso(s);
  const dow = new Date(Date.UTC(y, m, d)).getUTCDay();
  return `${WEEKDAYS_LONG[dow].slice(0, 3)}, ${d} ${MONTHS[m].slice(0, 3)} ${y}`;
}

function DatePicker({
  value,
  onSelect,
  preview,
}: {
  value: string | null;
  onSelect: (v: string) => void;
  preview?: boolean;
}) {
  const today = todayIST();
  const max = maxBookableDate();
  const start = parseIso(value ?? today);
  const [view, setView] = useState({ y: start.y, m: start.m });
  const t = parseIso(today);
  const canPrev = view.y > t.y || (view.y === t.y && view.m > t.m);
  const mx = parseIso(max);
  const canNext = view.y < mx.y || (view.y === mx.y && view.m < mx.m);

  const cells = useMemo(() => {
    const first = new Date(Date.UTC(view.y, view.m, 1)).getUTCDay(); // 0 = Sun
    const offset = (first + 6) % 7; // Monday-first
    const days = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
    return Array.from({ length: 42 }, (_, i) => {
      const d = i - offset + 1;
      return d >= 1 && d <= days ? d : null;
    });
  }, [view]);

  const move = (dm: number) =>
    setView((v) => {
      const m = v.m + dm;
      return { y: v.y + Math.floor(m / 12), m: ((m % 12) + 12) % 12 };
    });

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, d: number) => {
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!delta) return;
    e.preventDefault();
    const dt = new Date(Date.UTC(view.y, view.m, d + delta));
    const next = iso(dt.getUTCFullYear(), dt.getUTCMonth(), dt.getUTCDate());
    if (next < today || next > max) return;
    if (dt.getUTCMonth() !== view.m) setView({ y: dt.getUTCFullYear(), m: dt.getUTCMonth() });
    onSelect(next);
    requestAnimationFrame(() => document.querySelector<HTMLButtonElement>(`[data-date="${next}"]`)?.focus());
  };

  const focusDate = value && parseIso(value).m === view.m && parseIso(value).y === view.y ? value : null;

  return (
    <div className="flex w-full max-w-[340px] flex-col gap-3 rounded-card border border-line bg-surface p-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={!canPrev}
          tabIndex={preview ? -1 : undefined}
          onClick={() => move(-1)}
          className="flex size-11 items-center justify-center rounded-full hover:bg-indigo-subtle disabled:opacity-40"
        >
          <Icon src={lucide("chevron-left", "ink")} size={20} />
        </button>
        <p className="t-body-strong text-ink" aria-live="polite">
          {MONTHS[view.m]} {view.y}
        </p>
        <button
          type="button"
          aria-label="Next month"
          disabled={!canNext}
          tabIndex={preview ? -1 : undefined}
          onClick={() => move(1)}
          className="flex size-11 items-center justify-center rounded-full hover:bg-indigo-subtle disabled:opacity-40"
        >
          <Icon src={lucide("chevron-right", "ink")} size={20} />
        </button>
      </div>
      <div role="grid" aria-label={`${MONTHS[view.m]} ${view.y}`} className="grid grid-cols-7 gap-y-1">
        {WEEKDAYS.map((w) => (
          <span key={w} role="columnheader" className="flex h-8 items-center justify-center t-caption text-secondary">
            {w}
          </span>
        ))}
        {cells.map((d, i) => {
          if (!d) return <span key={i} aria-hidden="true" className="size-11" />;
          const ds = iso(view.y, view.m, d);
          const past = ds < today;
          const beyond = ds > max;
          const selected = ds === value;
          const isToday = ds === today;
          const tabbable = focusDate ? ds === focusDate : isToday || (!canPrev ? false : d === 1);
          return (
            <button
              key={i}
              type="button"
              role="gridcell"
              data-date={ds}
              aria-selected={selected}
              aria-label={`${formatLongDate(ds)}${past ? ", unavailable" : ""}`}
              disabled={past || beyond}
              tabIndex={preview ? -1 : tabbable ? 0 : -1}
              onClick={() => onSelect(ds)}
              onKeyDown={(e) => onKey(e, d)}
              className={cn(
                "mx-auto flex size-11 items-center justify-center rounded-full t-body transition-colors duration-150",
                selected
                  ? "bg-brand font-semibold text-white"
                  : past || beyond
                    ? "cursor-not-allowed text-[#a7a1b5] line-through"
                    : "text-ink hover:bg-indigo-subtle",
                isToday && !selected && "ring-1 ring-brand",
              )}
            >
              {d}
            </button>
          );
        })}
      </div>
      <p className="t-small text-secondary">{dateQ.note}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Contact fields                                                      */
/* ------------------------------------------------------------------ */

function FieldErrorRow({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-center gap-2 t-small text-error">
      <Icon src={lucide("alert", "error")} size={16} />
      {message}
    </p>
  );
}

function ContactFields({
  answers,
  errors,
  onChange,
}: {
  answers: BookingAnswers;
  errors: FieldErrors;
  onChange: (p: Partial<BookingAnswers>) => void;
}) {
  const id = useId();
  const shell = (err?: string) =>
    cn(
      "flex h-14 w-full items-center gap-3 rounded-input bg-surface px-4 focus-within:ring-2 focus-within:ring-brand/25",
      err ? "border-2 border-error" : "border border-input focus-within:border-brand",
    );
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-name`} className="t-small-strong text-ink">
          Full name
        </label>
        <div className={shell(errors.fullName)}>
          <input
            id={`${id}-name`}
            name="fullName"
            autoComplete="name"
            placeholder="Your full name"
            value={answers.fullName}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? `${id}-name-err` : undefined}
            onChange={(e) => onChange({ fullName: e.target.value })}
            className="h-full w-full min-w-0 bg-transparent t-body text-ink outline-none placeholder:text-secondary"
          />
        </div>
        <FieldErrorRow id={`${id}-name-err`} message={errors.fullName} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-mobile`} className="t-small-strong text-ink">
          Mobile number
        </label>
        <div className={shell(errors.mobile)}>
          <span className="t-body-strong text-ink" aria-hidden="true">
            +91
          </span>
          <span className="h-6 w-px shrink-0 bg-line" aria-hidden="true" />
          <input
            id={`${id}-mobile`}
            name="mobile"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="98765 43210"
            maxLength={14}
            value={answers.mobile}
            aria-invalid={errors.mobile ? true : undefined}
            aria-describedby={`${id}-mobile-help${errors.mobile ? ` ${id}-mobile-err` : ""}`}
            onChange={(e) => onChange({ mobile: e.target.value })}
            className="h-full w-full min-w-0 bg-transparent t-body text-ink outline-none placeholder:text-secondary"
          />
        </div>
        <FieldErrorRow id={`${id}-mobile-err`} message={errors.mobile} />
        <p id={`${id}-mobile-help`} className="t-small text-secondary">
          {contactQ.mobileHelp}
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-email`} className="t-small-strong text-ink">
          Email address (optional)
        </label>
        <div className={shell(errors.email)}>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={answers.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
            onChange={(e) => onChange({ email: e.target.value })}
            className="h-full w-full min-w-0 bg-transparent t-body text-ink outline-none placeholder:text-secondary"
          />
        </div>
        <FieldErrorRow id={`${id}-email-err`} message={errors.email} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-consent`} className="relative flex min-h-11 cursor-pointer items-start gap-3">
          <input
            id={`${id}-consent`}
            type="checkbox"
            checked={answers.consent}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${id}-consent-err` : undefined}
            onChange={(e) => onChange({ consent: e.target.checked })}
            className={cn(
              "peer size-6 shrink-0 cursor-pointer appearance-none rounded-[6px] bg-surface checked:border-brand checked:bg-brand",
              errors.consent ? "border-2 border-error" : "border-[1.5px] border-input",
            )}
          />
          <Icon
            src={lucide("check", "white")}
            size={16}
            className="pointer-events-none absolute top-1 left-1 opacity-0 peer-checked:opacity-100"
          />
          <span className="t-small text-ink">{contactQ.consent}</span>
        </label>
        <div className="pl-9">
          <FieldErrorRow id={`${id}-consent-err`} message={errors.consent} />
        </div>
      </div>
      <p className="t-small text-secondary">{contactQ.note}</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Left panel                                                          */
/* ------------------------------------------------------------------ */

function LeftPanel({ screen, step }: { screen: Screen; step: number }) {
  const heading =
    screen === "welcome"
      ? reassurance.welcome
      : screen === "confirmation"
        ? reassurance.confirmation
        : reassurance.default;
  const done = screen === "confirmation" ? stepLabels.length : step - 1;
  return (
    <aside className="hidden w-[520px] shrink-0 flex-col justify-between gap-6 overflow-y-auto bg-mental p-12 lg:flex">
      <div className="pointer-events-none">
        <Wordmark />
      </div>
      <div className="flex w-full max-w-[424px] flex-col gap-4">
        <Image
          src="/illustrations/booking-companion.svg"
          alt=""
          width={300}
          height={250}
          unoptimized
          className="h-[250px] w-[300px]"
        />
        <p className="t-h3 text-ink">{heading}</p>
        <p className="t-body text-secondary">{reassurance.body}</p>
        <ol aria-hidden="true" className="flex flex-col gap-2.5">
          {stepLabels.map((l, i) => {
            const state = i < done ? "done" : i === done && step > 0 && screen !== "confirmation" ? "current" : "todo";
            return (
              <li key={l} className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-[22px] shrink-0 items-center justify-center rounded-full",
                    state === "done" && "border border-brand bg-brand",
                    state === "current" && "border-2 border-brand bg-surface",
                    state === "todo" && "border border-input bg-surface",
                  )}
                >
                  {state === "done" && <Icon src={lucide("check", "white")} size={12} />}
                  {state === "current" && <span className="size-2 rounded-full bg-brand" />}
                </span>
                <span
                  className={cn(
                    state === "current" ? "t-body-strong text-ink" : "t-small",
                    state === "todo" ? "text-secondary" : "text-ink",
                  )}
                >
                  {l}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="flex items-center gap-2.5 rounded-alt bg-surface p-4">
        <Icon src={lucide("lock")} size={18} />
        <p className="t-small text-ink">{reassurance.privacy}</p>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Main view                                                           */
/* ------------------------------------------------------------------ */

function QuestionHead({
  number,
  question,
  helper,
  headingRef,
}: {
  number?: number;
  question: string;
  helper?: string;
  headingRef?: Ref<HTMLHeadingElement>;
}) {
  return (
    <>
      {number !== undefined && (
        <span className="inline-flex items-center gap-1.5 self-start rounded-lg bg-brand px-2.5 py-1 t-small-strong text-white">
          {number}
          <Icon src={lucide("arrow-right", "white")} size={14} />
        </span>
      )}
      <h2
        ref={headingRef}
        tabIndex={-1}
        id="booking-question"
        className="font-display text-[30px] leading-[1.2] font-semibold tracking-[-0.3px] text-ink outline-none md:text-[46px] md:leading-[1.15] md:tracking-[-0.69px]"
      >
        {question}
      </h2>
      {helper && <p className="t-body text-secondary md:t-body-lg">{helper}</p>}
    </>
  );
}

export function BookingView(props: BookingViewProps) {
  const {
    screen,
    answers,
    preview,
    status = "idle",
    errors = {},
    stepError,
    headingRef,
    onChange = noop,
    onContinue = noop,
    onBack = noop,
    onClose = noop,
    onSkip = noop,
    onEdit = noop,
    onSubmit = noop,
  } = props;

  const stepIndex = [
    "bookingFor",
    "consultationType",
    "area",
    "preference",
    "date",
    "time",
    "contact",
    "review",
  ].indexOf(screen);
  const step = stepIndex + 1; // 1..8, 0 for welcome/confirmation
  const showProgress = step > 0;
  const errorCount = Object.values(errors).filter(Boolean).length;

  let body: ReactNode = null;
  let actions: ReactNode = (
    <div className="flex items-center gap-4 pt-2">
      <PrimaryButton onClick={onContinue}>Continue</PrimaryButton>
      <EnterHint />
    </div>
  );

  switch (screen) {
    case "welcome":
      body = (
        <>
          <QuestionHead question={welcome.question} helper={welcome.helper} headingRef={headingRef} />
          <ul className="flex flex-col gap-3">
            {welcome.facts.map((f) => (
              <li key={f.text} className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-indigo-subtle">
                  <Icon src={lucide(f.icon)} size={20} />
                </span>
                <span className="t-body-strong text-ink">{f.text}</span>
              </li>
            ))}
          </ul>
          <div className="flex items-start gap-2.5 rounded-alt bg-indigo-subtle p-4">
            <Icon src={lucide("lock")} size={18} className="mt-0.5" />
            <p className="t-small text-ink">{welcome.privacy}</p>
          </div>
        </>
      );
      actions = (
        <div className="flex items-center gap-4 pt-2">
          <PrimaryButton onClick={onContinue}>{welcome.cta}</PrimaryButton>
          <EnterHint />
        </div>
      );
      break;

    case "bookingFor":
      body = (
        <>
          <QuestionHead
            number={1}
            question={bookingForQ.question}
            helper={bookingForQ.helper}
            headingRef={headingRef}
          />
          <OptionGroup
            label={bookingForQ.question}
            kind="card"
            options={bookingForQ.options}
            value={answers.bookingFor}
            onSelect={(v) => onChange({ bookingFor: v })}
            preview={preview}
          />
          {(answers.bookingFor === "family" || answers.bookingFor === "someone") && (
            <div className="flex animate-fade-in items-start gap-2.5 rounded-alt bg-warning-bg p-4">
              <Icon src={lucide("info", "warning")} size={18} className="mt-0.5" />
              <p className="t-small text-ink">{bookingForQ.note}</p>
            </div>
          )}
        </>
      );
      break;

    case "consultationType":
      body = (
        <>
          <QuestionHead
            number={2}
            question={consultationTypeQ.question}
            helper={consultationTypeQ.helper}
            headingRef={headingRef}
          />
          <OptionGroup
            label={consultationTypeQ.question}
            kind="row"
            options={consultationTypeQ.options}
            value={answers.consultationType}
            onSelect={(v) => onChange({ consultationType: v })}
            preview={preview}
          />
        </>
      );
      break;

    case "area": {
      const topics = answers.area ? areaTopics[answers.area] : undefined;
      body = (
        <>
          <QuestionHead number={3} question={areaQ.question} helper={areaQ.helper} headingRef={headingRef} />
          <OptionGroup
            label={areaQ.question}
            kind="card"
            options={areaQ.options}
            value={answers.area}
            onSelect={(v) => onChange({ area: v, topics: v === answers.area ? answers.topics : [] })}
            preview={preview}
          />
          {topics && (
            <div className="flex animate-fade-in flex-col gap-3">
              <p className="t-body-strong text-ink">{areaQ.topicsLabel}</p>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => {
                  const on = answers.topics.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={on}
                      onClick={() =>
                        onChange({ topics: on ? answers.topics.filter((x) => x !== t) : [...answers.topics, t] })
                      }
                      className={cn(
                        "flex h-11 items-center gap-2 rounded-full py-2.5 pr-4 pl-3.5 t-small-strong text-ink transition-colors duration-150",
                        on
                          ? "border-[1.5px] border-brand bg-mental"
                          : "border border-input bg-surface hover:bg-indigo-subtle",
                      )}
                    >
                      <Icon src={lucide(on ? "check" : "plus", on ? "brand" : "secondary")} size={16} />
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </>
      );
      actions = (
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <PrimaryButton onClick={onContinue}>Continue</PrimaryButton>
          <button
            type="button"
            onClick={onSkip}
            tabIndex={preview ? -1 : undefined}
            className="group/link inline-flex items-center gap-1.5 rounded-input px-0.5 py-1 t-body-strong text-brand hover:underline"
          >
            {areaQ.skip}
            <Icon src="/icons/arrow-right-brand-18.svg" size={18} />
          </button>
        </div>
      );
      break;
    }

    case "preference":
      body = (
        <>
          <QuestionHead
            number={4}
            question={preferenceQ.question}
            helper={preferenceQ.helper}
            headingRef={headingRef}
          />
          <OptionGroup
            label={preferenceQ.question}
            kind="card"
            options={preferenceQ.options}
            value={answers.preference}
            onSelect={(v) => onChange({ preference: v })}
            preview={preview}
          />
        </>
      );
      break;

    case "date":
      body = (
        <>
          <QuestionHead number={5} question={dateQ.question} helper={dateQ.helper} headingRef={headingRef} />
          <div className="flex w-full flex-col gap-6 md:flex-row md:items-start">
            <DatePicker
              value={answers.preferredDate}
              onSelect={(d) => onChange({ preferredDate: d })}
              preview={preview}
            />
            <div className="flex w-full flex-col gap-2 rounded-card-sm bg-mental p-5 md:w-[236px]" aria-live="polite">
              <Icon src={lucide("calendar")} size={24} />
              <p className="t-small text-secondary">{dateQ.panelLabel}</p>
              <p className="t-card-heading-sm text-ink">
                {answers.preferredDate ? formatLongDate(answers.preferredDate) : "No date selected yet"}
              </p>
              <p className="t-small text-secondary">{dateQ.panelNote}</p>
            </div>
          </div>
        </>
      );
      break;

    case "time":
      body = (
        <>
          <QuestionHead number={6} question={timeQ.question} helper={timeQ.helper} headingRef={headingRef} />
          {answers.preferredDate && (
            <span className="inline-flex items-center gap-2.5 self-start rounded-full bg-indigo-subtle px-3.5 py-2.5 t-small-strong text-ink">
              <Icon src={lucide("calendar")} size={18} />
              {formatLongDate(answers.preferredDate).replace(/ \d{4}$/, "")} · preferred
            </span>
          )}
          <OptionGroup
            label={timeQ.question}
            kind="row"
            options={timeQ.options}
            value={answers.preferredTime}
            onSelect={(v) => onChange({ preferredTime: v })}
            preview={preview}
          />
          <p className="t-small text-secondary">{timeQ.note}</p>
        </>
      );
      break;

    case "contact":
      body = (
        <>
          <QuestionHead number={7} question={contactQ.question} helper={contactQ.helper} headingRef={headingRef} />
          {errorCount > 0 && (
            <Alert type="error" title={contactQ.errorTitle(errorCount)}>
              {contactQ.errorBody}
            </Alert>
          )}
          <ContactFields answers={answers} errors={errors} onChange={onChange} />
        </>
      );
      actions = (
        <div className="flex items-center gap-4 pt-2">
          <PrimaryButton onClick={onContinue}>{contactQ.cta}</PrimaryButton>
          <EnterHint />
        </div>
      );
      break;

    case "review": {
      const rows: [string, string, Screen][] = [
        ["Booking for", answers.bookingFor ? labelOf.bookingFor[answers.bookingFor] : "—", "bookingFor"],
        [
          "Consultation type",
          answers.consultationType ? labelOf.consultationType[answers.consultationType] : "—",
          "consultationType",
        ],
        [
          "Area of support",
          answers.area ? [labelOf.area[answers.area], ...answers.topics].join(" · ") : "Not specified",
          "area",
        ],
        ["Consultation preference", answers.preference ? labelOf.preference[answers.preference] : "—", "preference"],
        ["Preferred date", answers.preferredDate ? formatShortDate(answers.preferredDate) : "—", "date"],
        ["Preferred time", answers.preferredTime ? labelOf.preferredTime[answers.preferredTime] : "—", "time"],
        ["Name", answers.fullName || "—", "contact"],
        [
          "Contact number",
          answers.mobile
            ? `+91 ${answers.mobile
                .replace(/\D/g, "")
                .slice(-10)
                .replace(/(\d{5})(\d{5})/, "$1 $2")}`
            : "—",
          "contact",
        ],
        ["Email", answers.email || "Not provided", "contact"],
      ];
      const submitting = status === "submitting";
      body = (
        <>
          <QuestionHead number={8} question={reviewQ.question} helper={reviewQ.helper} headingRef={headingRef} />
          {status === "error" && (
            <Alert type="error" title={reviewQ.errorTitle}>
              {reviewQ.errorBody}
            </Alert>
          )}
          {status === "offline" && (
            <Alert type="offline" title={reviewQ.offlineTitle}>
              {reviewQ.offlineBody}
            </Alert>
          )}
          {status === "dev" && (
            <Alert type="warning" title={reviewQ.devTitle}>
              {reviewQ.devBody}
            </Alert>
          )}
          <dl className="grid w-full grid-cols-1 gap-x-8 rounded-card border border-line bg-surface px-6 py-2 md:grid-cols-2">
            {rows.map(([label, value, target]) => (
              <div key={label} className="flex items-center gap-4 border-b border-line py-3.5 last:border-b-0">
                <div className="flex min-w-0 flex-1 flex-col">
                  <dt className="t-small text-secondary">{label}</dt>
                  <dd className="t-body-strong break-words text-ink">{value}</dd>
                </div>
                {!submitting && (
                  <button
                    type="button"
                    aria-label={`Edit ${label.toLowerCase()}`}
                    onClick={() => onEdit(target)}
                    tabIndex={preview ? -1 : undefined}
                    className="flex items-center gap-1 rounded-input px-2 py-2.5 t-small-strong text-brand hover:bg-indigo-subtle"
                  >
                    <Icon src={lucide("pencil")} size={16} />
                    Edit
                  </button>
                )}
              </div>
            ))}
          </dl>
          <p className="flex items-center gap-2 t-small text-secondary">
            <Icon src={lucide("info", "secondary")} size={16} />
            {reviewQ.note}
          </p>
        </>
      );
      actions = (
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <PrimaryButton onClick={onSubmit} arrow={false} loading={submitting}>
            {submitting
              ? reviewQ.sending
              : status === "error" || status === "offline"
                ? reviewQ.retry
                : reviewQ.confirm}
          </PrimaryButton>
          <SecondaryButton onClick={onBack}>{reviewQ.back}</SecondaryButton>
        </div>
      );
      break;
    }

    case "confirmation":
      body = (
        <>
          <div className="flex h-[176px] w-[220px] items-center justify-center rounded-card bg-mental">
            <Image
              src="/illustrations/booking-confirmation.svg"
              alt=""
              width={200}
              height={160}
              unoptimized
              className="h-[160px] w-[200px]"
            />
          </div>
          <QuestionHead question={confirmationQ.question} helper={confirmationQ.helper} headingRef={headingRef} />
          {props.reference && (
            <p className="t-small text-secondary">
              Reference: <span className="font-semibold text-ink">{props.reference}</span>
            </p>
          )}
          <div className="flex flex-col gap-3 rounded-card-sm border border-line bg-surface p-5">
            <p className="flex items-center gap-2.5 t-body-strong text-ink">
              <Icon src={lucide("hospital")} size={18} />
              Ashok Hospital
            </p>
            <p className="flex items-center gap-2.5 t-body text-ink">
              <Icon src={lucide("map-pin")} size={18} />
              Near Civil Hospital, Garhshankar, Punjab 144527
            </p>
            <p className="flex items-center gap-2.5 t-body text-ink">
              <Icon src={lucide("phone")} size={18} />
              Appointment contact: {siteConfig.phones.appointments.display}
            </p>
          </div>
          <div className="flex items-start gap-2 rounded-input bg-indigo-subtle p-3">
            <Icon src={lucide("info")} size={16} className="mt-0.5" />
            <p className="t-small-strong text-ink">{confirmationQ.notConfirmed}</p>
          </div>
        </>
      );
      actions = (
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <PrimaryButton onClick={onClose} arrow={false}>
            {confirmationQ.primary}
          </PrimaryButton>
          <SecondaryButton href={telHref(siteConfig.phones.appointments.tel)} icon="phone">
            {confirmationQ.call}
          </SecondaryButton>
          <SecondaryButton href={siteConfig.mapsUrl} icon="navigation">
            {confirmationQ.directions}
          </SecondaryButton>
        </div>
      );
      break;
  }

  return (
    <div className="flex h-full w-full bg-canvas">
      <LeftPanel screen={screen} step={step} />
      <div className="flex min-w-0 flex-1 flex-col items-center justify-between gap-6 overflow-y-auto px-5 py-4 md:px-16 md:py-7">
        {/* Top bar */}
        <div className="flex w-full max-w-[792px] items-center justify-between gap-4">
          {showProgress ? (
            <button
              type="button"
              onClick={onBack}
              tabIndex={preview ? -1 : undefined}
              className="inline-flex h-12 items-center gap-2 rounded-full px-3 t-button text-brand hover:bg-indigo-subtle md:px-6"
            >
              <Icon src={lucide("arrow-left")} size={20} />
              Back
            </button>
          ) : (
            <span className="size-2.5" aria-hidden="true" />
          )}
          {showProgress && (
            <div className="flex w-full max-w-[360px] flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="t-small-strong text-brand">Step {step} of 8</span>
                <span className="t-small text-secondary">{stepPercent[step - 1]}%</span>
              </div>
              <div
                role="progressbar"
                aria-label="Booking progress"
                aria-valuemin={0}
                aria-valuemax={8}
                aria-valuenow={step}
                aria-valuetext={`Step ${step} of 8`}
                className="h-1.5 w-full overflow-hidden rounded-full bg-line"
              >
                <div
                  className="h-full rounded-full bg-brand transition-[width] duration-300 ease-(--ease-calm)"
                  style={{ width: `${(step / 8) * 100}%` }}
                />
              </div>
            </div>
          )}
          <button
            type="button"
            aria-label="Close booking"
            onClick={onClose}
            tabIndex={preview ? -1 : undefined}
            className="flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-indigo-subtle"
          >
            <Icon src={lucide("x", "ink")} size={24} />
          </button>
        </div>

        {/* Question */}
        <div key={screen} className="flex w-full max-w-[600px] animate-fade-up flex-col gap-5">
          {body}
          {stepError && (
            <p role="alert" className="flex items-center gap-2 t-small text-error">
              <Icon src={lucide("alert", "error")} size={16} />
              {stepError}
            </p>
          )}
          {actions}
        </div>

        {/* Help */}
        <p className="flex items-center gap-1.5 t-small">
          <span className="text-secondary">Need help?</span>
          <a
            href={telHref(siteConfig.phones.appointments.tel)}
            tabIndex={preview ? -1 : undefined}
            className="font-medium text-brand underline"
          >
            Call {siteConfig.phones.appointments.display}
          </a>
        </p>
      </div>
    </div>
  );
}
