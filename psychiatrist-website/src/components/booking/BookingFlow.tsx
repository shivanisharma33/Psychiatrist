"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { appointmentSchema } from "@/schemas/appointment";
import { BookingView, type FieldErrors, type SubmitStatus } from "./BookingView";
import { emptyAnswers, exitQ, SCREENS, type BookingAnswers, type Screen } from "./bookingData";
import { BOOKING_EVENT, BOOKING_HASH, type OpenBookingDetail } from "./events";

const contactSchema = appointmentSchema.pick({ fullName: true, mobile: true, email: true, consent: true });

/** Steps that need an answer before continuing (area is optional). */
const required: Partial<Record<Screen, (a: BookingAnswers) => string | null>> = {
  bookingFor: (a) => (a.bookingFor ? null : "Please choose who you are booking for."),
  consultationType: (a) => (a.consultationType ? null : "Please choose one option."),
  preference: (a) => (a.preference ? null : "Please choose how you would prefer to consult."),
  date: (a) => (a.preferredDate ? null : "Please choose a preferred date."),
  time: (a) => (a.preferredTime ? null : "Please choose a preferred time window."),
};

/**
 * The Booking Flow (Figma "Booking Flow / Desktop"): a dedicated full-screen
 * modal, one question per screen. Every primary booking CTA opens it.
 * Answers live only in memory and are cleared on close; nothing is sent until
 * the user confirms on the Review step.
 */
export function BookingFlow() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const exitRef = useRef<HTMLDivElement>(null);
  const keepRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const inFlight = useRef(false);

  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState<Screen>("welcome");
  const [answers, setAnswers] = useState<BookingAnswers>(emptyAnswers);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [stepError, setStepError] = useState<string | null>(null);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [reference, setReference] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [confirmExit, setConfirmExit] = useState(false);

  const dirty = screen !== "confirmation" && JSON.stringify(answers) !== JSON.stringify(emptyAnswers);

  const reset = useCallback(() => {
    setScreen("welcome");
    setAnswers(emptyAnswers);
    setErrors({});
    setStepError(null);
    setStatus("idle");
    setReference(null);
    setEditing(false);
    setConfirmExit(false);
  }, []);

  const show = useCallback(
    (detail: OpenBookingDetail = {}) => {
      returnFocus.current = document.activeElement as HTMLElement | null;
      reset();
      if (detail.area) {
        setAnswers({ ...emptyAnswers, area: detail.area });
        setScreen("area");
      }
      setOpen(true);
    },
    [reset],
  );

  const hide = useCallback(() => {
    setOpen(false);
    reset();
    if (window.location.hash === BOOKING_HASH) history.replaceState(null, "", window.location.pathname);
    requestAnimationFrame(() => returnFocus.current?.focus?.());
  }, [reset]);

  const requestClose = useCallback(() => {
    if (dirty && status !== "submitting") setConfirmExit(true);
    else hide();
  }, [dirty, status, hide]);

  // Open via event, via links to "#book", or when the page loads with #book.
  useEffect(() => {
    const onEvent = (e: Event) => show((e as CustomEvent<OpenBookingDetail>).detail ?? {});
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      const href = a?.getAttribute("href") ?? "";
      if (!/^\/?#book$/.test(href)) return;
      e.preventDefault();
      const area = a?.getAttribute("data-booking-area") as OpenBookingDetail["area"] | null;
      show(area ? { area } : {});
    };
    window.addEventListener(BOOKING_EVENT, onEvent);
    document.addEventListener("click", onClick);
    // Deep link (/#book): open after mount.
    const initial = window.location.hash === BOOKING_HASH ? window.setTimeout(() => show(), 0) : undefined;
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener(BOOKING_EVENT, onEvent);
      document.removeEventListener("click", onClick);
    };
  }, [show]);

  // Native modal: focus trap + inert background. Hide floating/sticky contact while open.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.dataset.menuOpen = "true";
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) {
      delete document.documentElement.dataset.menuOpen;
      document.documentElement.style.overflow = "";
    }
  }, [open]);

  // Move focus to the question on every screen change (announced to screen readers).
  useEffect(() => {
    if (open && !confirmExit) requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  }, [open, screen, confirmExit]);

  useEffect(() => {
    if (confirmExit) requestAnimationFrame(() => keepRef.current?.focus());
  }, [confirmExit]);

  const change = (patch: Partial<BookingAnswers>) => {
    setAnswers((a) => ({ ...a, ...patch }));
    setStepError(null);
    if (screen === "contact") {
      setErrors((prev) => {
        const next = { ...prev };
        for (const k of Object.keys(patch)) delete next[k as keyof FieldErrors];
        return next;
      });
    }
  };

  const goto = (s: Screen) => {
    setStepError(null);
    setScreen(s);
    dialogRef.current?.querySelector(".overflow-y-auto")?.scrollTo({ top: 0 });
  };

  const next = () => {
    const check = required[screen]?.(answers);
    if (check) {
      setStepError(check);
      return;
    }
    if (screen === "contact") {
      const r = contactSchema.safeParse({
        fullName: answers.fullName,
        mobile: answers.mobile,
        email: answers.email,
        consent: answers.consent || undefined,
      });
      if (!r.success) {
        const errs: FieldErrors = {};
        for (const issue of r.error.issues) {
          const k = issue.path[0] as keyof FieldErrors;
          if (!errs[k]) errs[k] = k === "consent" ? "Please confirm consent so we can contact you." : issue.message;
        }
        setErrors(errs);
        requestAnimationFrame(() =>
          dialogRef.current?.querySelector<HTMLElement>("[role=alert]")?.scrollIntoView({ block: "center" }),
        );
        return;
      }
      setErrors({});
    }
    if (editing && screen !== "review") {
      setEditing(false);
      goto("review");
      return;
    }
    const i = SCREENS.indexOf(screen);
    goto(SCREENS[Math.min(i + 1, SCREENS.indexOf("review"))]);
  };

  const back = () => {
    if (editing) {
      setEditing(false);
      goto("review");
      return;
    }
    const i = SCREENS.indexOf(screen);
    if (i > 0) goto(SCREENS[i - 1]);
  };

  const submit = async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setStatus("submitting");
    try {
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        setStatus("offline");
        return;
      }
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fullName: answers.fullName,
          mobile: answers.mobile,
          email: answers.email,
          preferredDate: answers.preferredDate,
          consent: answers.consent,
          bookingFor: answers.bookingFor ?? undefined,
          consultationType: answers.consultationType ?? undefined,
          area: answers.area ?? undefined,
          topics: answers.topics.length ? answers.topics : undefined,
          preference: answers.preference ?? undefined,
          preferredTime: answers.preferredTime ?? undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        delivered?: boolean;
        mode?: string;
        reference?: string;
        fieldErrors?: Record<string, string>;
      };
      if (res.status === 422 && data.fieldErrors) {
        const errs: FieldErrors = {};
        for (const k of ["fullName", "mobile", "email", "consent"] as const)
          if (data.fieldErrors[k]) errs[k] = data.fieldErrors[k];
        if (Object.keys(errs).length) {
          setErrors(errs);
          setStatus("idle");
          goto("contact");
          return;
        }
        setStatus("error");
        return;
      }
      // Only a real 2xx with delivered=true is a received request.
      if (res.ok && data.ok && data.delivered === true) {
        setReference(data.reference ?? null);
        setStatus("idle");
        goto("confirmation");
        return;
      }
      setStatus(res.ok && data.mode === "development" ? "dev" : "error");
    } catch {
      setStatus(typeof navigator !== "undefined" && navigator.onLine === false ? "offline" : "error");
    } finally {
      inFlight.current = false;
    }
  };

  // Letter keys A–E select options; Enter continues (outside text fields and buttons).
  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (confirmExit) return;
    const t = e.target as HTMLElement;
    const typing = t.matches("input, textarea, select");
    if (!typing && /^[a-eA-E]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const btn = dialogRef.current?.querySelector<HTMLButtonElement>(
        `[role=radio][data-letter="${e.key.toUpperCase()}"]:not([disabled])`,
      );
      if (btn) {
        e.preventDefault();
        btn.click();
        btn.focus();
      }
      return;
    }
    if (e.key === "Enter" && !e.shiftKey) {
      const isButtonLike = t.matches("button, a, [role=radio], [role=gridcell]") && !t.matches("[role=radio]");
      if (isButtonLike || t.matches("textarea")) return;
      if (screen === "review" || screen === "confirmation") return;
      if (t.matches("input[type=checkbox]")) return;
      e.preventDefault();
      next();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="booking-question"
      aria-modal="true"
      onCancel={(e) => {
        e.preventDefault();
        if (confirmExit) setConfirmExit(false);
        else requestClose();
      }}
      onKeyDown={onKeyDown}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-canvas p-0 text-ink backdrop:bg-ink/40"
    >
      {open && (
        <BookingView
          screen={screen}
          answers={answers}
          status={status}
          errors={errors}
          stepError={stepError}
          reference={reference}
          headingRef={headingRef}
          onChange={change}
          onContinue={next}
          onBack={back}
          onClose={screen === "confirmation" ? hide : requestClose}
          onSkip={() => {
            change({ area: null, topics: [] });
            if (editing) {
              setEditing(false);
              goto("review");
            } else goto("preference");
          }}
          onEdit={(s) => {
            setEditing(true);
            setStatus("idle");
            goto(s);
          }}
          onSubmit={submit}
        />
      )}

      {confirmExit && (
        <div className="fixed inset-0 z-10 flex animate-fade-in items-center justify-center bg-ink/48 p-5">
          <div
            ref={exitRef}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="exit-title"
            aria-describedby="exit-body"
            className="flex w-full max-w-[440px] animate-dialog-in flex-col gap-4 rounded-card-md bg-surface p-8 shadow-[0_24px_48px_-8px_rgb(41_37_61/0.16)]"
          >
            <h2 id="exit-title" className="t-h3-mobile text-ink">
              {exitQ.title}
            </h2>
            <p id="exit-body" className="t-body text-secondary">
              {exitQ.body}
            </p>
            <div className="flex gap-3">
              <button
                ref={keepRef}
                type="button"
                onClick={() => setConfirmExit(false)}
                className="h-14 flex-1 rounded-full bg-brand px-6 t-button text-white hover:bg-brand-hover"
              >
                {exitQ.keep}
              </button>
              <button
                type="button"
                onClick={hide}
                className="h-14 flex-1 rounded-full border-[1.5px] border-brand bg-surface px-6 t-button text-brand hover:bg-indigo-subtle"
              >
                {exitQ.leave}
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
