"use client";

import { useEffect, useId, useState } from "react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PendingTag } from "@/components/ui/PendingTag";
import { showPendingContent } from "@/config/site";

export type ExerciseId = "breathing" | "grounding" | "muscle" | "thought";

interface ExerciseGuideProps {
  id: ExerciseId;
  onClose?: () => void;
}

/* ------------------------------------------------------------------ */
/* Shared Disclaimer Footer                                            */
/* ------------------------------------------------------------------ */
function WellnessFooter() {
  return (
    <div className="flex flex-col gap-2 pt-3 border-t border-line/60">
      <p className="t-small text-secondary">
        General wellness resource — not a substitute for professional assessment, psychiatric care or treatment.
      </p>
      {showPendingContent && (
        <div className="flex items-center gap-2">
          <PendingTag label="Clinical review pending" />
        </div>
      )}
    </div>
  );
}

/* ================================================================== */
/* 1. Gentle Breathing (Visual Pacer 1:1 Figma Page 14)               */
/* ================================================================== */

type BreathingPace = "shorter" | "comfortable" | "slower";

interface PaceConfig {
  label: string;
  inhale: number;
  exhale: number;
}

const PACES: Record<BreathingPace, PaceConfig> = {
  shorter: { label: "Shorter · 3/4", inhale: 3, exhale: 4 },
  comfortable: { label: "Comfortable · 4/6", inhale: 4, exhale: 6 },
  slower: { label: "Slower · 5/7", inhale: 5, exhale: 7 },
};

function BreathingExercise({ onClose }: { onClose?: () => void }) {
  void onClose;
  const [pace, setPace] = useState<BreathingPace>("comfortable");
  const [status, setStatus] = useState<"ready" | "inhale" | "exhale" | "paused">("ready");
  const [countdown, setCountdown] = useState<number>(PACES.comfortable.inhale);
  const [, setCycle] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false,
  );

  // Check system prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  const config = PACES[pace];

  useEffect(() => {
    if (status !== "inhale" && status !== "exhale") return;

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev > 1) {
          return prev - 1;
        }
        // Switch between inhale and exhale
        if (status === "inhale") {
          setStatus("exhale");
          return config.exhale;
        } else {
          setCycle((c) => c + 1);
          setStatus("inhale");
          return config.inhale;
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [status, config]);

  const handleStart = () => {
    setStatus("inhale");
    setCountdown(config.inhale);
  };

  const handlePause = () => {
    setStatus("paused");
  };

  const handleResume = () => {
    setStatus("inhale");
    setCountdown(config.inhale);
  };

  const handleStop = () => {
    setStatus("ready");
    setCountdown(config.inhale);
    setCycle(0);
  };

  const handleRestart = () => {
    setStatus("inhale");
    setCountdown(config.inhale);
    setCycle(0);
  };

  const isExpanding = status === "inhale";
  const transitionTime = isExpanding ? config.inhale : config.exhale;

  return (
    <div className="flex flex-col gap-5">
      {/* Top advisory box */}
      <div className="flex items-start gap-2.5 rounded-xl bg-indigo-subtle/80 p-3.5 text-secondary t-small border border-indigo-100">
        <Icon src="/icons/icon-info-16.svg" size={16} className="mt-0.5 shrink-0 text-brand" />
        <p>
          Stop if you feel dizzy or uncomfortable. Breathe at a pace that feels natural — the guide is optional.
        </p>
      </div>

      {/* Main Visualizer Container */}
      <div className="relative flex flex-col items-center justify-center gap-6 rounded-2xl bg-[#f5f3fa] p-8 min-h-[360px] border border-purple-100/70 overflow-hidden">
        {reducedMotion ? (
          /* Reduced motion mode */
          <div className="flex w-full flex-col items-center gap-4 py-8">
            <p className="t-h3 font-semibold text-ink">
              {status === "ready"
                ? "Ready"
                : status === "inhale"
                  ? "Breathe in"
                  : status === "exhale"
                    ? "Breathe out"
                    : "Paused"}
            </p>
            {status !== "ready" && status !== "paused" && (
              <>
                <div className="h-3 w-64 overflow-hidden rounded-full bg-line">
                  <div
                    className="h-full bg-brand transition-all duration-1000"
                    style={{
                      width: `${(countdown / (status === "inhale" ? config.inhale : config.exhale)) * 100}%`,
                    }}
                  />
                </div>
                <p className="t-small text-secondary">
                  {countdown} count{countdown !== 1 ? "s" : ""} remaining · No animation (prefers-reduced-motion)
                </p>
              </>
            )}
          </div>
        ) : (
          /* Circular breathing pacer */
          <div className="relative flex size-64 items-center justify-center">
            {/* Outer soft ambient halo */}
            <span className="absolute inset-0 rounded-full bg-[#ebe6f7]" />

            {/* Middle breathing animation layer */}
            <span
              className={cn(
                "absolute rounded-full bg-[#cbbeea] transition-all ease-in-out",
                status === "ready" && "inset-8 scale-75 opacity-70",
                status === "inhale" && "inset-2 scale-100 opacity-90",
                status === "exhale" && "inset-12 scale-65 opacity-60",
                status === "paused" && "inset-8 scale-75 opacity-70",
              )}
              style={{
                transitionDuration:
                  status === "inhale" || status === "exhale" ? `${transitionTime}s` : "0.4s",
              }}
            />

            {/* Center core circle */}
            <div className="relative flex size-32 flex-col items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform duration-300 select-none">
              {status === "ready" && (
                <span className="text-xl font-semibold tracking-wide">Ready</span>
              )}
              {status === "inhale" && (
                <>
                  <span className="text-xs uppercase tracking-wider text-purple-200">Breathe in</span>
                  <span className="text-4xl font-bold">{countdown}</span>
                </>
              )}
              {status === "exhale" && (
                <>
                  <span className="text-xs uppercase tracking-wider text-purple-200">Breathe out</span>
                  <span className="text-4xl font-bold">{countdown}</span>
                </>
              )}
              {status === "paused" && (
                <>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                  <span className="mt-1 text-xs font-semibold uppercase tracking-wider">Paused</span>
                </>
              )}
            </div>
          </div>
        )}

        {/* Pace Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <span className="t-small font-medium text-secondary mr-1">Pace:</span>
          {(Object.keys(PACES) as BreathingPace[]).map((p) => (
            <button
              key={p}
              type="button"
              disabled={status === "inhale" || status === "exhale"}
              onClick={() => {
                setPace(p);
                setCountdown(PACES[p].inhale);
              }}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                pace === p
                  ? "bg-[#4D418A] text-white shadow-sm ring-1 ring-[#4D418A]"
                  : "bg-surface text-secondary border border-line/80 hover:bg-neutral-50 disabled:opacity-50",
              )}
            >
              {PACES[p].label}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-3 pt-1">
          {status === "ready" && (
            <Button size="md" onClick={handleStart} leadingIcon="/icons/icon-play.svg" className="px-8">
              Start
            </Button>
          )}

          {(status === "inhale" || status === "exhale") && (
            <>
              <Button variant="secondary" size="md" onClick={handlePause} className="px-6">
                <span className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" rx="1" />
                    <rect x="14" y="4" width="4" height="16" rx="1" />
                  </svg>
                  Pause
                </span>
              </Button>
              <button
                type="button"
                onClick={handleStop}
                className="px-4 py-2 text-sm font-medium text-secondary hover:text-ink transition-colors"
              >
                Stop
              </button>
            </>
          )}

          {status === "paused" && (
            <>
              <Button size="md" onClick={handleResume} leadingIcon="/icons/icon-play.svg" className="px-6">
                Resume
              </Button>
              <Button variant="secondary" size="md" onClick={handleRestart} className="px-6">
                Restart
              </Button>
            </>
          )}
        </div>
      </div>

      <WellnessFooter />
    </div>
  );
}

/* ================================================================== */
/* 2. Five-Senses Grounding (1:1 Figma Page 14)                        */
/* ================================================================== */

const GROUNDING_STEPS = [
  {
    stepNumber: 1,
    sense: "see",
    title: "Notice five things you can see.",
    helper: "Name them silently or out loud. There is no right answer.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6553A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    stepNumber: 2,
    sense: "feel",
    title: "Notice four things you can feel.",
    helper: "Your feet on the floor, your clothes against your skin, or the surface beneath you.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6553A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
        <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
        <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
      </svg>
    ),
  },
  {
    stepNumber: 3,
    sense: "hear",
    title: "Notice three things you can hear.",
    helper: "Near or far — traffic outside, a clock ticking, or your own breath.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6553A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 4-2 6-3.5 7.5-.9.9-1.5 2-1.5 3.5v.5H10v-.5c0-1.5-.6-2.6-1.5-3.5C7 14.5 6 12.5 6 8.5Z" />
        <path d="M10 9a2 2 0 0 1 2-2" />
      </svg>
    ),
  },
  {
    stepNumber: 4,
    sense: "smell",
    title: "Notice two things you can smell.",
    helper: "A cup of coffee, fresh air, or recall two scents you find calming.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6553A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    ),
  },
  {
    stepNumber: 5,
    sense: "taste",
    title: "Notice one thing you can taste.",
    helper: "Take a sip of water, or notice any lingering taste in your mouth.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6553A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
        <line x1="6" y1="2" x2="6" y2="4" />
        <line x1="10" y1="2" x2="10" y2="4" />
        <line x1="14" y1="2" x2="14" y2="4" />
      </svg>
    ),
  },
];

function GroundingExercise({ onClose }: { onClose?: () => void }) {
  const [step, setStep] = useState(0);
  const [complete, setComplete] = useState(false);

  const current = GROUNDING_STEPS[step];

  const handleNext = () => {
    if (step < GROUNDING_STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setComplete(true);
    }
  };

  const handlePrev = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const handleRestart = () => {
    setComplete(false);
    setStep(0);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Top advisory box */}
      <div className="flex items-start gap-2.5 rounded-xl bg-indigo-subtle/80 p-3.5 text-secondary t-small border border-indigo-100">
        <Icon src="/icons/icon-info-16.svg" size={16} className="mt-0.5 shrink-0 text-brand" />
        <p>Go at your own pace. Skip any step that doesn&apos;t feel right.</p>
      </div>

      {complete ? (
        /* Grounding - Complete State */
        <div className="flex flex-col items-center justify-center gap-5 rounded-2xl bg-[#f0f4fa] p-8 text-center min-h-[340px] border border-blue-100/70 animate-fade-up">
          {/* Decorative Calm Stones / Rainbow Icon */}
          <div className="flex items-center justify-center size-16 rounded-full bg-blue-100/60 text-brand shadow-sm">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6553A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <div className="flex flex-col gap-2 max-w-md">
            <h3 className="t-card-heading text-ink">Well done for taking a moment.</h3>
            <p className="t-body text-secondary">
              Notice how you feel now. You can repeat this grounding exercise whenever you need to feel present and steady.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button size="md" onClick={onClose} className="px-8">
              Close
            </Button>
            <Button variant="secondary" size="md" onClick={handleRestart} className="px-6">
              Start Again
            </Button>
          </div>
        </div>
      ) : (
        /* Grounding - Interactive Step Card */
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#f8fafd] p-8 min-h-[340px] border border-blue-100/80 shadow-sm text-center">
          {/* Step eyebrow */}
          <span className="text-xs font-bold tracking-widest uppercase text-secondary">
            STEP {current.stepNumber} OF 5
          </span>

          {/* Sense Icon & Prompts */}
          <div className="flex flex-col items-center gap-4 max-w-md">
            <div className="flex size-14 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-brand/15">
              {current.icon}
            </div>
            <h3 className="text-2xl font-semibold text-ink leading-snug">
              {current.title}
            </h3>
            <p className="t-body text-secondary">
              {current.helper}
            </p>
          </div>

          {/* Step dots with completed checkmarks */}
          <div className="flex items-center gap-2.5 pt-2" aria-label={`Step ${step + 1} of 5`}>
            {GROUNDING_STEPS.map((_, idx) => (
              <span
                key={idx}
                className={cn(
                  "flex size-5 items-center justify-center rounded-full text-[11px] font-bold transition-all duration-300",
                  idx < step
                    ? "bg-brand text-white"
                    : idx === step
                      ? "bg-brand text-white ring-4 ring-brand/20 scale-110"
                      : "bg-line/70 text-transparent",
                )}
              >
                {idx < step ? "✓" : ""}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex w-full items-center justify-between pt-3 border-t border-line/40">
            <button
              type="button"
              disabled={step === 0}
              onClick={handlePrev}
              className="px-3 py-1.5 text-sm font-medium text-secondary hover:text-ink disabled:opacity-30 disabled:hover:text-secondary transition-colors"
            >
              ← Previous
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 text-sm font-medium text-secondary hover:text-ink transition-colors"
              >
                Skip
              </button>
              <Button size="md" onClick={handleNext} trailingIcon="/icons/arrow-right-white.svg" className="px-6">
                {step === 4 ? "Complete" : "Next →"}
              </Button>
            </div>
          </div>
        </div>
      )}

      <WellnessFooter />
    </div>
  );
}

/* ================================================================== */
/* 3. Progressive Muscle Relaxation (1:1 Figma Page 14)               */
/* ================================================================== */

const MUSCLE_AREAS = [
  { area: "hands and arms", prompt: "Clench your fists gently for a few seconds, then let your fingers release and relax completely." },
  { area: "shoulders and neck", prompt: "Lift your shoulders toward your ears slightly, hold for a moment, then let them drop down heavily." },
  { area: "face and jaw", prompt: "Notice any tension in your forehead or jaw. Unclench your teeth and allow your facial muscles to soften." },
  { area: "chest and upper back", prompt: "Take a deep breath filling your chest, pause gently, then exhale and feel your chest settle." },
  { area: "stomach", prompt: "Notice your belly rising with each breath in, and gently sinking down as you breathe out." },
  { area: "legs and feet", prompt: "Point your toes gently, notice the feeling in your calves, then release and let your legs rest." },
];

function MuscleExercise({ onClose }: { onClose?: () => void }) {
  const [step, setStep] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (timerSeconds <= 0) return;
    const t = setInterval(() => setTimerSeconds((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timerSeconds]);

  const current = MUSCLE_AREAS[step];

  const handleNext = () => {
    setTimerSeconds(0);
    if (step < MUSCLE_AREAS.length - 1) setStep((s) => s + 1);
    else setComplete(true);
  };

  const handlePrev = () => {
    setTimerSeconds(0);
    if (step > 0) setStep((s) => s - 1);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-2.5 rounded-xl bg-indigo-subtle/80 p-3.5 text-secondary t-small border border-indigo-100">
        <Icon src="/icons/icon-info-16.svg" size={16} className="mt-0.5 shrink-0 text-brand" />
        <p>Only do what feels comfortable. Never tense to the point of pain.</p>
      </div>

      {complete ? (
        <div className="flex flex-col items-center justify-center gap-5 rounded-2xl bg-[#f0f4fa] p-8 text-center min-h-[320px] border border-blue-100/70 animate-fade-up">
          <h3 className="t-card-heading text-ink">Well done for taking this pause.</h3>
          <p className="t-body text-secondary max-w-md">
            Notice any lightness or release in your body. Carry this gentle awareness through your day.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <Button size="md" onClick={onClose} className="px-8">
              Close
            </Button>
            <Button variant="secondary" size="md" onClick={() => { setComplete(false); setStep(0); }}>
              Start Again
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-[#faf9fe] p-8 min-h-[340px] border border-purple-100 shadow-sm text-center">
          <span className="text-xs font-bold tracking-widest uppercase text-secondary">
            AREA {step + 1} OF {MUSCLE_AREAS.length}
          </span>

          <div className="flex flex-col items-center gap-3 max-w-md">
            <h3 className="text-2xl font-semibold capitalize text-ink">
              {current.area}
            </h3>
            <p className="t-body text-secondary">
              {current.prompt}
            </p>

            <div className="pt-2">
              <Button
                variant="secondary"
                size="md"
                onClick={() => setTimerSeconds(30)}
                disabled={timerSeconds > 0}
              >
                {timerSeconds > 0 ? `Gentle pause: ${timerSeconds}s` : "Start 30-second pause"}
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-2">
            {MUSCLE_AREAS.map((_, idx) => (
              <span
                key={idx}
                className={cn(
                  "flex size-5 items-center justify-center rounded-full text-[11px] font-bold transition-all",
                  idx < step
                    ? "bg-brand text-white"
                    : idx === step
                      ? "bg-brand text-white ring-4 ring-brand/20"
                      : "bg-line/70 text-transparent",
                )}
              >
                {idx < step ? "✓" : ""}
              </span>
            ))}
          </div>

          <div className="flex w-full items-center justify-between pt-3 border-t border-line/40">
            <button
              type="button"
              disabled={step === 0}
              onClick={handlePrev}
              className="px-3 py-1.5 text-sm font-medium text-secondary hover:text-ink disabled:opacity-30"
            >
              ← Previous
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 text-sm font-medium text-secondary hover:text-ink"
              >
                Skip
              </button>
              <Button size="md" onClick={handleNext} trailingIcon="/icons/arrow-right-white.svg">
                {step === MUSCLE_AREAS.length - 1 ? "Complete" : "Next →"}
              </Button>
            </div>
          </div>
        </div>
      )}

      <WellnessFooter />
    </div>
  );
}

/* ================================================================== */
/* 4. Thought Reflection (1:1 Figma Page 14)                          */
/* ================================================================== */

const THOUGHT_PROMPTS = [
  "What thought is on your mind right now?",
  "How is this thought making you feel emotionally and physically?",
  "What compassionate words might you say to a close friend having this thought?",
];

function ThoughtExercise({ onClose }: { onClose?: () => void }) {
  const [step, setStep] = useState(0);
  const [notes, setNotes] = useState<string[]>(["", "", ""]);
  const [complete, setComplete] = useState(false);
  const id = useId();

  const handleNext = () => {
    if (step < THOUGHT_PROMPTS.length - 1) setStep((s) => s + 1);
    else setComplete(true);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-2.5 rounded-xl bg-indigo-subtle/80 p-3.5 text-secondary t-small border border-indigo-100">
        <Icon src="/icons/icon-info-16.svg" size={16} className="mt-0.5 shrink-0 text-brand" />
        <p>What you write stays private on this device. Nothing is saved or sent.</p>
      </div>

      {complete ? (
        <div className="flex flex-col items-center justify-center gap-5 rounded-2xl bg-[#f0f4fa] p-8 text-center min-h-[320px] border border-blue-100/70 animate-fade-up">
          <h3 className="t-card-heading text-ink">Thank you for taking this reflection.</h3>
          <p className="t-body text-secondary max-w-md">
            Acknowledging your thoughts with kindness is a powerful practice. Your notes are cleared when you close this window.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <Button size="md" onClick={onClose} className="px-8">
              Close
            </Button>
            <Button variant="secondary" size="md" onClick={() => { setComplete(false); setStep(0); setNotes(["", "", ""]); }}>
              Start Again
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-5 rounded-2xl bg-[#faf9fe] p-6 md:p-8 border border-purple-100 shadow-sm">
          <span className="text-xs font-bold tracking-widest uppercase text-secondary">
            PROMPT {step + 1} OF {THOUGHT_PROMPTS.length}
          </span>

          <label htmlFor={`${id}-${step}`} className="text-xl font-semibold text-ink leading-snug">
            {THOUGHT_PROMPTS[step]}
          </label>

          <textarea
            id={`${id}-${step}`}
            rows={4}
            value={notes[step]}
            onChange={(e) => setNotes((prev) => prev.map((v, i) => (i === step ? e.target.value : v)))}
            placeholder="Write freely here, or simply reflect in your mind (optional)..."
            className="w-full resize-y rounded-input border border-line bg-surface p-4 t-body text-ink outline-none placeholder:text-secondary/60 focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
          />

          <div className="flex items-center gap-2 t-small text-secondary">
            <Icon src="/icons/icon-lock.svg" size={14} className="text-secondary" />
            <span>Private & confidential · cleared on close</span>
          </div>

          <div className="flex w-full items-center justify-between pt-3 border-t border-line/40">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="px-3 py-1.5 text-sm font-medium text-secondary hover:text-ink disabled:opacity-30"
            >
              ← Previous
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleNext}
                className="px-4 py-2 text-sm font-medium text-secondary hover:text-ink"
              >
                Skip
              </button>
              <Button size="md" onClick={handleNext} trailingIcon="/icons/arrow-right-white.svg">
                {step === THOUGHT_PROMPTS.length - 1 ? "Complete" : "Next →"}
              </Button>
            </div>
          </div>
        </div>
      )}

      <WellnessFooter />
    </div>
  );
}

/* ================================================================== */
/* Main Exercise Guide Component                                      */
/* ================================================================== */
export function ExerciseGuide({ id, onClose }: ExerciseGuideProps) {
  switch (id) {
    case "breathing":
      return <BreathingExercise onClose={onClose} />;
    case "grounding":
      return <GroundingExercise onClose={onClose} />;
    case "muscle":
      return <MuscleExercise onClose={onClose} />;
    case "thought":
      return <ThoughtExercise onClose={onClose} />;
    default:
      return null;
  }
}
