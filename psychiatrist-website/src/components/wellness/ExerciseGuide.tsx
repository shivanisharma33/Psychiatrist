"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/*
 * Guided wellness exercises (Figma "Wellness Tool Interfaces").
 * General wellness resources — not treatment. Copy requires clinical review
 * before publication (flagged in review mode). Nothing is stored or sent:
 * all state lives in memory and is discarded when the dialog closes.
 */

export type ExerciseId = "breathing" | "grounding" | "muscle" | "thought";

function Progress({ step, total, label }: { step: number; total: number; label: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="t-small-strong text-brand" aria-live="polite">
        {label} {step + 1} of {total}
      </p>
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors duration-300",
              i <= step ? "bg-brand" : "bg-line",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function Finished({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="flex animate-fade-up flex-col items-start gap-4 rounded-card bg-indigo-subtle p-5">
      <p className="t-card-heading-sm text-ink">Thank you for taking this moment.</p>
      <p className="t-small text-secondary">
        If difficult thoughts or feelings continue, speaking with a professional can help you find the right support.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button href="/#book" size="md" trailingIcon="/icons/arrow-right-white.svg">
          Request an Appointment
        </Button>
        <Button variant="secondary" size="md" onClick={onRestart}>
          Start again
        </Button>
      </div>
    </div>
  );
}

/* ---------------- Gentle Breathing: visual pacer ---------------- */

const INHALE = 4000;
const EXHALE = 6000;
const CYCLES = 12; // ≈ 2 minutes

function BreathingPacer() {
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<"in" | "out">("out");
  const [cycle, setCycle] = useState(0);
  const [started, setStarted] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const done = cycle >= CYCLES;

  useEffect(() => {
    if (!running || done) return;
    // Each phase change schedules the next one.
    timer.current = setTimeout(
      () => {
        if (phase === "in") setPhase("out");
        else {
          setCycle((c) => c + 1);
          setPhase("in");
        }
      },
      phase === "in" ? INHALE : EXHALE,
    );
    return () => clearTimeout(timer.current);
  }, [running, phase, done]);

  const start = () => {
    if (done) setCycle(0);
    setPhase("in");
    setStarted(true);
    setRunning(true);
  };

  if (done) {
    return (
      <Finished
        onRestart={() => {
          setCycle(0);
          setStarted(false);
          setRunning(false);
          setPhase("out");
        }}
      />
    );
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative flex size-56 items-center justify-center" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-mental" />
        <span
          className="breath-circle absolute inset-6 rounded-full bg-[#c9c2e6]"
          style={{
            transform: `scale(${running && phase === "in" ? 1 : 0.55})`,
            transitionDuration: `${phase === "in" ? INHALE : EXHALE}ms`,
          }}
        />
        <span className="relative size-10 rounded-full bg-white" />
      </div>
      <p className="t-card-heading-sm text-ink" aria-live="polite">
        {!running ? (started ? "Paused" : "Ready when you are") : phase === "in" ? "Breathe in…" : "Breathe out…"}
      </p>
      <p className="t-small text-secondary">
        In for 4 · out for 6 · breath {Math.min(cycle + 1, CYCLES)} of {CYCLES}
      </p>
      <div className="flex gap-3">
        {running ? (
          <Button variant="secondary" size="md" onClick={() => setRunning(false)}>
            Pause
          </Button>
        ) : (
          <Button size="md" leadingIcon={undefined} onClick={start}>
            {started ? "Resume" : "Begin"}
          </Button>
        )}
      </div>
      <p className="text-center t-small text-secondary">
        Breathe at a pace that feels comfortable. If you feel light-headed, return to your natural breathing.
      </p>
    </div>
  );
}

/* ---------------- Step-based guides ---------------- */

const grounding = [
  { n: 5, sense: "see", prompt: "Look around and gently name five things you can see." },
  { n: 4, sense: "feel", prompt: "Notice four things you can feel — your feet on the floor, the chair, your clothes." },
  { n: 3, sense: "hear", prompt: "Listen for three sounds, near or far." },
  { n: 2, sense: "smell", prompt: "Notice two things you can smell, or recall two scents you like." },
  { n: 1, sense: "taste", prompt: "Notice one thing you can taste, or take a slow sip of water." },
];

const bodyAreas = [
  "hands and arms",
  "shoulders and neck",
  "face and jaw",
  "chest and upper back",
  "stomach",
  "legs and feet",
];

const reflection = [
  "What thought is on your mind right now?",
  "How is this thought making you feel?",
  "What might you say to a friend who had this same thought?",
];

function StepGuide({ kind }: { kind: Exclude<ExerciseId, "breathing"> }) {
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);
  const [notes, setNotes] = useState<string[]>(["", "", ""]);
  const [seconds, setSeconds] = useState(0);
  const noteId = useId();
  const headingRef = useRef<HTMLParagraphElement>(null);

  const total = kind === "grounding" ? grounding.length : kind === "muscle" ? bodyAreas.length : reflection.length;

  // Optional 30-second gentle timer for each body area.
  useEffect(() => {
    if (kind !== "muscle" || seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [kind, seconds]);

  const go = (next: number) => {
    setSeconds(0);
    if (next >= total) setFinished(true);
    else setStep(next);
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  if (finished)
    return (
      <Finished
        onRestart={() => {
          setFinished(false);
          setStep(0);
          setNotes(["", "", ""]);
        }}
      />
    );

  return (
    <div className="flex flex-col gap-5">
      <Progress step={step} total={total} label="Step" />
      <div key={step} className="flex animate-fade-up flex-col gap-3">
        {kind === "grounding" && (
          <>
            <p
              ref={headingRef}
              tabIndex={-1}
              className="flex items-center gap-3 t-card-heading-sm text-ink outline-none"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sexual t-card-heading text-sexual-accent">
                {grounding[step].n}
              </span>
              Things you can {grounding[step].sense}
            </p>
            <p className="t-body text-secondary">{grounding[step].prompt}</p>
          </>
        )}
        {kind === "muscle" && (
          <>
            <p ref={headingRef} tabIndex={-1} className="t-card-heading-sm text-ink capitalize outline-none">
              {bodyAreas[step]}
            </p>
            <p className="t-body text-secondary">
              Bring your attention to your {bodyAreas[step]}. Notice any tension, and let it soften a little each time
              you breathe out. Only do what feels comfortable.
            </p>
            <div className="flex items-center gap-3">
              <Button variant="secondary" size="md" onClick={() => setSeconds(30)} disabled={seconds > 0}>
                {seconds > 0 ? `${seconds}s` : "Start 30-second pause"}
              </Button>
              <span className="sr-only" aria-live="polite">
                {seconds === 0 ? "" : seconds % 10 === 0 ? `${seconds} seconds remaining` : ""}
              </span>
            </div>
          </>
        )}
        {kind === "thought" && (
          <>
            <label
              htmlFor={`${noteId}-${step}`}
              ref={headingRef as React.Ref<HTMLLabelElement>}
              tabIndex={-1}
              className="t-card-heading-sm text-ink outline-none"
            >
              {reflection[step]}
            </label>
            <textarea
              id={`${noteId}-${step}`}
              rows={4}
              value={notes[step]}
              onChange={(e) => setNotes((n) => n.map((v, i) => (i === step ? e.target.value : v)))}
              placeholder="Write freely, or just think about it — this is optional."
              className="w-full resize-y rounded-input border border-input bg-surface p-4 t-body text-ink outline-none placeholder:text-secondary focus:border-brand focus:ring-2 focus:ring-brand/25"
            />
            <p className="flex items-start gap-2 t-small text-secondary">
              <Icon src="/icons/icon-lock.svg" size={16} className="mt-0.5" />
              What you write stays on this device and is cleared when you close this window.
            </p>
          </>
        )}
      </div>
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(step - 1)}
          disabled={step === 0}
          className="rounded-input px-0.5 py-1 t-body-strong text-brand hover:underline disabled:invisible"
        >
          ← Back
        </button>
        <Button size="md" trailingIcon="/icons/arrow-right-white.svg" onClick={() => go(step + 1)}>
          {step === total - 1 ? "Finish" : "Next"}
        </Button>
      </div>
    </div>
  );
}

export function ExerciseGuide({ id }: { id: ExerciseId }) {
  return id === "breathing" ? <BreathingPacer /> : <StepGuide kind={id} />;
}
