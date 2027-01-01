"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { DisclaimerContent } from "@/components/DisclaimerContent";
import {
  DISCLAIMER_CANCEL_LABEL,
  DISCLAIMER_CHECKBOX_LABEL,
  DISCLAIMER_TITLE,
} from "@/data/disclaimer";
import {
  COMPETITION_CATEGORY_OPTIONS,
  DIET_OPTIONS,
  FOCUS_AREA_OPTIONS,
  GOAL_OPTIONS,
  HEALTH_OPTIONS,
  INITIAL_INTAKE_ANSWERS,
  PERMISSION_TEXT,
  POSING_EXPERIENCE_OPTIONS,
  QUESTION_META,
  TRAINING_DAYS_OPTIONS,
  TRAINING_EXPERIENCE_OPTIONS,
  TRAINING_PLACE_OPTIONS,
  UNDER_18_NOTICE,
  extractOpeningLine,
  formatIntakeWhatsAppMessage,
  getAnswerDisplayValue,
  getReviewLabel,
  getVisibleQuestionIds,
  isMinorAge,
  parseAge,
  type IntakeAnswers,
  type PlanCategory,
  type QuestionId,
} from "@/data/intake";
import { getWhatsAppUrl } from "@/data/site";

export interface IntakeTarget {
  href: string;
  planName?: string;
  planCategory?: PlanCategory;
}

type Stage = "disclaimer" | "permission" | "questions" | "review";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const OPTION_BASE =
  "flex w-full items-center justify-between gap-3 border px-4 py-3.5 text-left text-sm font-medium transition-colors";
const OPTION_IDLE =
  "border-[#bfb7aa] bg-[#f6f2eb] text-charcoal hover:border-charcoal";
const OPTION_SELECTED = "border-charcoal bg-charcoal text-bone";

const RULED_INPUT =
  "w-full border-0 border-b border-[#8f877b] bg-transparent py-2.5 text-base text-charcoal placeholder:text-[#7a7267] focus:border-rust focus:outline-none";

function CheckMark({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
        selected ? "border-rust bg-rust text-bone" : "border-[#9a9285] bg-transparent"
      }`}
    >
      {selected && (
        <svg
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-3 w-3"
        >
          <path d="M2 6.5l2.6 2.5L10 3" />
        </svg>
      )}
    </span>
  );
}

export function IntakeSheetModal({
  target,
  onClose,
}: {
  target: IntakeTarget;
  onClose: () => void;
}) {
  const category: PlanCategory = target.planCategory ?? "full";

  const [stage, setStage] = useState<Stage>("disclaimer");
  const [agreed, setAgreed] = useState(false);
  const [answers, setAnswers] = useState<IntakeAnswers>(INITIAL_INTAKE_ANSWERS);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [editingFromReview, setEditingFromReview] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const headingId = useId();
  const checkboxId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const slideContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const questionHeadingRef = useRef<HTMLHeadingElement>(null);
  const primaryInputRef = useRef<HTMLInputElement | null>(null);
  const notesRef = useRef<HTMLTextAreaElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const questionIds = getVisibleQuestionIds(category, answers.age);
  const safeIndex = Math.min(questionIndex, Math.max(0, questionIds.length - 1));
  const currentQuestionId: QuestionId = questionIds[safeIndex];
  const currentMeta = QUESTION_META[currentQuestionId];
  const under18 = isMinorAge(answers.age);

  const transitionKey =
    stage === "questions" ? `q-${currentQuestionId}` : stage;

  // Trigger gentle slide-in on step/question change without extra renders
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = 0;
    }
    const el = slideContainerRef.current;
    if (!el || typeof el.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fromX = direction === "forward" ? 16 : -16;
    const anim = el.animate(
      [
        { opacity: 0, transform: `translateX(${fromX}px)` },
        { opacity: 1, transform: "translateX(0px)" },
      ],
      { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    return () => anim.cancel();
  }, [transitionKey, direction]);

  // Focus appropriate element when moving between steps/questions
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (stage === "disclaimer") {
        closeButtonRef.current?.focus();
      } else if (stage === "questions") {
        if (
          currentQuestionId === "name" ||
          currentQuestionId === "age" ||
          currentQuestionId === "heightWeight"
        ) {
          primaryInputRef.current?.focus({ preventScroll: true });
        } else if (currentQuestionId === "notes") {
          notesRef.current?.focus({ preventScroll: true });
        } else {
          questionHeadingRef.current?.focus({ preventScroll: true });
        }
      } else {
        questionHeadingRef.current?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [stage, currentQuestionId]);

  // Lock background scroll, manage focus trap, Escape key, and restore focus on close
  useEffect(() => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("fwa-scroll-lock", { detail: { locked: true } })
    );

    const preventBackgroundScroll = (event: Event) => {
      const scroller = scrollAreaRef.current;
      if (!scroller || !scroller.contains(event.target as Node)) {
        event.preventDefault();
        return;
      }
      const canScroll = scroller.scrollHeight > scroller.clientHeight + 1;
      if (!canScroll) {
        event.preventDefault();
        return;
      }
      if (event instanceof WheelEvent) {
        const atTop = scroller.scrollTop <= 0 && event.deltaY < 0;
        const atBottom =
          scroller.scrollTop + scroller.clientHeight >=
            scroller.scrollHeight - 1 && event.deltaY > 0;
        if (atTop || atBottom) {
          event.preventDefault();
        }
      }
    };

    const backdropEl = backdropRef.current;
    backdropEl?.addEventListener("wheel", preventBackgroundScroll, {
      passive: false,
    });
    backdropEl?.addEventListener("touchmove", preventBackgroundScroll, {
      passive: false,
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!dialogRef.current.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
          return;
        }

        if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      backdropEl?.removeEventListener("wheel", preventBackgroundScroll);
      backdropEl?.removeEventListener("touchmove", preventBackgroundScroll);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.dispatchEvent(
        new CustomEvent("fwa-scroll-lock", { detail: { locked: false } })
      );
      const returnTarget = previousFocusRef.current;
      previousFocusRef.current = null;
      if (returnTarget && returnTarget.isConnected) {
        returnTarget.focus();
      }
    };
  }, [onClose]);

  const validateCurrentQuestion = useCallback((): string | null => {
    switch (currentQuestionId) {
      case "name":
        if (!answers.name.trim()) return "Please enter your name.";
        return null;
      case "age": {
        const trimmed = answers.age.trim();
        if (!trimmed) return "Please enter your age.";
        const parsed = parseAge(trimmed);
        if (parsed === null || parsed < 10 || parsed > 100) {
          return "Please enter a valid age between 10 and 100.";
        }
        return null;
      }
      case "goal":
        if (!answers.goal) return "Please pick what you are working towards.";
        return null;
      case "trainingPlace":
        if (!answers.trainingPlace) return "Please pick where you will train.";
        return null;
      case "trainingExperience":
        if (!answers.trainingExperience)
          return "Please pick your training experience.";
        return null;
      case "trainingDays":
        if (!answers.trainingDays)
          return "Please pick how many days a week you can train.";
        return null;
      case "food":
        if (!answers.dietType) return "Please pick what you usually eat.";
        return null;
      case "posingExperience":
        if (!answers.posingExperience)
          return "Please pick your posing experience.";
        return null;
      default:
        return null;
    }
  }, [currentQuestionId, answers]);

  const handleSkipAll = useCallback(() => {
    window.open(target.href, "_blank", "noopener,noreferrer");
    onClose();
  }, [target.href, onClose]);

  const handleSendToWhatsApp = useCallback(() => {
    const opening = extractOpeningLine(target.href, target.planName);
    const message = formatIntakeWhatsAppMessage(
      opening,
      category,
      answers,
      target.planName
    );
    window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    onClose();
  }, [target.href, target.planName, category, answers, onClose]);

  const handleNextQuestion = useCallback(() => {
    const validationError = validateCurrentQuestion();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);

    if (editingFromReview) {
      setEditingFromReview(false);
      setDirection("forward");
      setStage("review");
      return;
    }

    const updatedIds = getVisibleQuestionIds(category, answers.age);
    const idx = updatedIds.indexOf(currentQuestionId);
    if (idx === -1 || idx >= updatedIds.length - 1) {
      setDirection("forward");
      setStage("review");
      return;
    }

    setDirection("forward");
    setQuestionIndex(idx + 1);
  }, [
    validateCurrentQuestion,
    editingFromReview,
    category,
    answers.age,
    currentQuestionId,
  ]);

  const handleBack = useCallback(() => {
    setError(null);

    if (stage === "permission") {
      setDirection("back");
      setStage("disclaimer");
      return;
    }

    if (stage === "questions") {
      if (editingFromReview) {
        setEditingFromReview(false);
        setDirection("back");
        setStage("review");
        return;
      }
      if (safeIndex === 0) {
        setDirection("back");
        setStage("permission");
      } else {
        setDirection("back");
        setQuestionIndex(safeIndex - 1);
      }
      return;
    }

    if (stage === "review") {
      setDirection("back");
      setQuestionIndex(Math.max(0, questionIds.length - 1));
      setStage("questions");
    }
  }, [stage, editingFromReview, safeIndex, questionIds.length]);

  const handleEditFromReview = useCallback((idx: number) => {
    setError(null);
    setDirection("back");
    setEditingFromReview(true);
    setQuestionIndex(idx);
    setStage("questions");
  }, []);

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleNextQuestion();
  };

  const toggleFocusArea = (option: string) => {
    setError(null);
    setAnswers((prev) => {
      if (option === "Whole body") {
        return {
          ...prev,
          focusAreas: prev.focusAreas.includes("Whole body")
            ? []
            : ["Whole body"],
        };
      }
      const withoutWhole = prev.focusAreas.filter((item) => item !== "Whole body");
      const exists = withoutWhole.includes(option);
      return {
        ...prev,
        focusAreas: exists
          ? withoutWhole.filter((item) => item !== option)
          : [...withoutWhole, option],
      };
    });
  };

  const toggleHealthFlag = (option: string) => {
    setError(null);
    setAnswers((prev) => {
      if (option === "None") {
        return {
          ...prev,
          healthFlags: prev.healthFlags.includes("None") ? [] : ["None"],
        };
      }
      const withoutNone = prev.healthFlags.filter((item) => item !== "None");
      const exists = withoutNone.includes(option);
      return {
        ...prev,
        healthFlags: exists
          ? withoutNone.filter((item) => item !== option)
          : [...withoutNone, option],
      };
    });
  };

  const isCurrentOptionalAndEmpty =
    Boolean(currentMeta.optional) &&
    getAnswerDisplayValue(currentQuestionId, answers) === "";

  const progressPercent = ((safeIndex + 1) / questionIds.length) * 100;

  return (
    <div
      ref={backdropRef}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-charcoal-deep/85 p-0 sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        className="flex h-dvh w-full max-w-none flex-col overflow-hidden bg-bone text-charcoal sm:h-auto sm:max-h-[min(90dvh,48rem)] sm:max-w-2xl sm:border sm:border-[#cfc8bc]"
      >
        {/* Top coach strip */}
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-[#cfc8bc] bg-bone px-5 py-3.5 sm:px-7 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden border border-[#bfb7aa] bg-[#e3ddd2]">
              <Image
                src="/images/coach-clean.jpg"
                alt="Abhinav Joshi"
                fill
                priority
                sizes="40px"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight text-charcoal">
                Abhinav
              </p>
              <p className="truncate text-xs text-[#4f4a43]">
                {target.planName ? target.planName : "Coaching intake"}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#bfb7aa] text-[#4f4a43] transition-colors hover:border-rust hover:text-rust"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="square"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        {/* Scrollable body */}
        <div
          ref={scrollAreaRef}
          tabIndex={0}
          aria-label={
            stage === "disclaimer" ? "Disclaimer text" : "Intake form content"
          }
          data-lenis-prevent
          style={{ colorScheme: "light" }}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 sm:py-7"
        >
          <div ref={slideContainerRef} className="min-h-full">
          {/* STEP 1: DISCLAIMER */}
          {stage === "disclaimer" && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rust">
                Before we continue
              </p>
              <h2
                id={headingId}
                className="font-poster mt-1.5 text-3xl leading-[1.0] text-charcoal sm:text-4xl"
              >
                {DISCLAIMER_TITLE}
              </h2>
              <div className="mt-5">
                <DisclaimerContent variant="paper" />
              </div>
            </div>
          )}

          {/* STEP 2: PERMISSION */}
          {stage === "permission" && (
            <div className="flex min-h-full flex-col justify-center py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rust">
                Quick intake
              </p>
              <h2
                id={headingId}
                ref={questionHeadingRef}
                tabIndex={-1}
                className="font-poster mt-2 text-3xl leading-[1.02] text-charcoal outline-none sm:text-4xl"
              >
                Before we message
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-charcoal sm:text-lg">
                {PERMISSION_TEXT}
              </p>
              <div className="mt-8 border-t border-[#cfc8bc] pt-5 text-xs leading-relaxed text-[#4f4a43]">
                {category === "posing"
                  ? "Questions cover your goal, competition category, show date, and posing experience."
                  : category === "diet"
                    ? "Questions cover your basic details, goal, food preference, and health notes."
                    : category === "workout"
                      ? "Questions cover your basic details, goal, training setup, and health notes."
                      : "Questions cover your basic details, goal, training, food preference, and health notes."}
              </div>
            </div>
          )}

          {/* STEP 3: QUESTIONS (ONE PER SCREEN) */}
          {stage === "questions" && (
            <form
              id="intake-question-form"
              onSubmit={handleFormSubmit}
            >
              {/* Counter + thin ruled progress bar */}
              <div className="mb-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4f4a43] tabular-nums">
                    {safeIndex + 1} of {questionIds.length}
                  </span>
                  {currentMeta.optional && (
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6d665c]">
                      Optional
                    </span>
                  )}
                </div>
                <div className="mt-2 h-[2px] w-full bg-[#cfc8bc]">
                  <div
                    className="h-full bg-rust transition-[width] duration-200 ease-out motion-reduce:transition-none"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <h2
                id={headingId}
                ref={questionHeadingRef}
                tabIndex={-1}
                className="font-poster text-3xl leading-[1.02] text-charcoal outline-none sm:text-4xl"
              >
                {currentMeta.prompt}
              </h2>

              {currentMeta.helper && (
                <p className="mt-2 text-sm text-[#4f4a43]">
                  {currentMeta.helper}
                </p>
              )}

              <div className="mt-7">
                {currentQuestionId === "name" && (
                  <input
                    ref={primaryInputRef}
                    type="text"
                    name="client-name"
                    autoComplete="given-name"
                    value={answers.name}
                    onChange={(event) => {
                      setError(null);
                      setAnswers((prev) => ({
                        ...prev,
                        name: event.target.value,
                      }));
                    }}
                    placeholder="Type your name"
                    className={`${RULED_INPUT} text-lg`}
                  />
                )}

                {currentQuestionId === "age" && (
                  <div>
                    <input
                      ref={primaryInputRef}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      name="client-age"
                      value={answers.age}
                      onChange={(event) => {
                        setError(null);
                        const digitsOnly = event.target.value.replace(/\D/g, "").slice(0, 3);
                        setAnswers((prev) => ({ ...prev, age: digitsOnly }));
                      }}
                      placeholder="e.g. 24"
                      className={`${RULED_INPUT} max-w-[14rem] text-lg tabular-nums`}
                    />
                    {under18 && (
                      <p className="mt-5 border-l-2 border-rust bg-[#e3ddd2] px-4 py-3 text-sm leading-relaxed text-charcoal">
                        {UNDER_18_NOTICE}
                      </p>
                    )}
                  </div>
                )}

                {currentQuestionId === "heightWeight" && (
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="intake-height"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4f4a43]"
                      >
                        Height
                      </label>
                      <input
                        ref={primaryInputRef}
                        id="intake-height"
                        type="text"
                        value={answers.height}
                        onChange={(event) => {
                          setError(null);
                          setAnswers((prev) => ({
                            ...prev,
                            height: event.target.value,
                          }));
                        }}
                        placeholder="e.g. 5'9&quot; or 175 cm"
                        className={`${RULED_INPUT} mt-1`}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="intake-weight"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4f4a43]"
                      >
                        Current weight
                      </label>
                      <input
                        id="intake-weight"
                        type="text"
                        value={answers.weight}
                        onChange={(event) => {
                          setError(null);
                          setAnswers((prev) => ({
                            ...prev,
                            weight: event.target.value,
                          }));
                        }}
                        placeholder="e.g. 72 kg"
                        className={`${RULED_INPUT} mt-1`}
                      />
                    </div>
                  </div>
                )}

                {currentQuestionId === "goal" && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {GOAL_OPTIONS.map((option) => {
                      const selected = answers.goal === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setError(null);
                            setAnswers((prev) => ({ ...prev, goal: option }));
                          }}
                          className={`${OPTION_BASE} ${
                            selected ? OPTION_SELECTED : OPTION_IDLE
                          }`}
                        >
                          <span>{option}</span>
                          <CheckMark selected={selected} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestionId === "focusAreas" && (
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {FOCUS_AREA_OPTIONS.map((option) => {
                      const selected = answers.focusAreas.includes(option);
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleFocusArea(option)}
                          className={`${OPTION_BASE} ${
                            selected ? OPTION_SELECTED : OPTION_IDLE
                          }`}
                        >
                          <span>{option}</span>
                          <CheckMark selected={selected} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestionId === "trainingPlace" && (
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {TRAINING_PLACE_OPTIONS.map((option) => {
                      const selected = answers.trainingPlace === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setError(null);
                            setAnswers((prev) => ({
                              ...prev,
                              trainingPlace: option,
                            }));
                          }}
                          className={`${OPTION_BASE} ${
                            selected ? OPTION_SELECTED : OPTION_IDLE
                          }`}
                        >
                          <span>{option}</span>
                          <CheckMark selected={selected} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestionId === "trainingExperience" && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {TRAINING_EXPERIENCE_OPTIONS.map((option) => {
                      const selected = answers.trainingExperience === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setError(null);
                            setAnswers((prev) => ({
                              ...prev,
                              trainingExperience: option,
                            }));
                          }}
                          className={`${OPTION_BASE} ${
                            selected ? OPTION_SELECTED : OPTION_IDLE
                          }`}
                        >
                          <span>{option}</span>
                          <CheckMark selected={selected} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestionId === "trainingDays" && (
                  <div className="grid grid-cols-5 gap-2 sm:gap-3">
                    {TRAINING_DAYS_OPTIONS.map((day) => {
                      const selected = answers.trainingDays === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setError(null);
                            setAnswers((prev) => ({
                              ...prev,
                              trainingDays: day,
                            }));
                          }}
                          className={`flex flex-col items-center justify-center border py-4 text-center transition-colors ${
                            selected
                              ? "border-charcoal bg-charcoal text-bone"
                              : "border-[#bfb7aa] bg-[#f6f2eb] text-charcoal hover:border-charcoal"
                          }`}
                        >
                          <span className="font-poster text-3xl leading-none">
                            {day}
                          </span>
                          <span
                            className={`mt-1 text-[11px] uppercase tracking-[0.1em] ${
                              selected ? "text-bone/80" : "text-[#4f4a43]"
                            }`}
                          >
                            days
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestionId === "food" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-2.5">
                      {DIET_OPTIONS.map((option) => {
                        const selected = answers.dietType === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setError(null);
                              setAnswers((prev) => ({
                                ...prev,
                                dietType: option,
                              }));
                            }}
                            className={`${OPTION_BASE} ${
                              selected ? OPTION_SELECTED : OPTION_IDLE
                            }`}
                          >
                            <span>{option}</span>
                            <CheckMark selected={selected} />
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label
                        htmlFor="intake-allergies"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4f4a43]"
                      >
                        Food allergies (optional)
                      </label>
                      <input
                        id="intake-allergies"
                        type="text"
                        value={answers.foodAllergies}
                        onChange={(event) =>
                          setAnswers((prev) => ({
                            ...prev,
                            foodAllergies: event.target.value,
                          }))
                        }
                        placeholder="e.g. peanuts, lactose, shellfish, or none"
                        className={`${RULED_INPUT} mt-1`}
                      />
                    </div>
                  </div>
                )}

                {currentQuestionId === "health" && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {HEALTH_OPTIONS.map((option) => {
                        const selected = answers.healthFlags.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => toggleHealthFlag(option)}
                            className={`${OPTION_BASE} ${
                              selected ? OPTION_SELECTED : OPTION_IDLE
                            }`}
                          >
                            <span>{option}</span>
                            <CheckMark selected={selected} />
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label
                        htmlFor="intake-health-notes"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4f4a43]"
                      >
                        Details (optional)
                      </label>
                      <textarea
                        id="intake-health-notes"
                        rows={3}
                        value={answers.healthNotes}
                        onChange={(event) =>
                          setAnswers((prev) => ({
                            ...prev,
                            healthNotes: event.target.value,
                          }))
                        }
                        placeholder="Any injury details, medications, or anything I should keep in mind"
                        className="mt-2 w-full resize-none border border-[#8f877b] bg-[#f6f2eb] px-3.5 py-3 text-sm leading-relaxed text-charcoal placeholder:text-[#7a7267] focus:border-rust focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {currentQuestionId === "competitionCategory" && (
                  <div className="space-y-6">
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {COMPETITION_CATEGORY_OPTIONS.map((option) => {
                        const selected =
                          !answers.competitionCategoryOther.trim() &&
                          answers.competitionCategory === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setError(null);
                              setAnswers((prev) => ({
                                ...prev,
                                competitionCategory: option,
                                competitionCategoryOther: "",
                              }));
                            }}
                            className={`${OPTION_BASE} ${
                              selected ? OPTION_SELECTED : OPTION_IDLE
                            }`}
                          >
                            <span>{option}</span>
                            <CheckMark selected={selected} />
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label
                        htmlFor="intake-category-other"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4f4a43]"
                      >
                        Or write your category (optional)
                      </label>
                      <input
                        id="intake-category-other"
                        type="text"
                        value={answers.competitionCategoryOther}
                        onChange={(event) =>
                          setAnswers((prev) => ({
                            ...prev,
                            competitionCategoryOther: event.target.value,
                            competitionCategory: event.target.value.trim()
                              ? ""
                              : prev.competitionCategory,
                          }))
                        }
                        placeholder="e.g. Men's Open, Junior Physique"
                        className={`${RULED_INPUT} mt-1`}
                      />
                    </div>
                  </div>
                )}

                {currentQuestionId === "showDate" && (
                  <div className="space-y-6">
                    <div>
                      <label
                        htmlFor="intake-show-date"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4f4a43]"
                      >
                        Pick a date (optional)
                      </label>
                      <input
                        id="intake-show-date"
                        type="date"
                        value={answers.showDate}
                        onChange={(event) =>
                          setAnswers((prev) => ({
                            ...prev,
                            showDate: event.target.value,
                          }))
                        }
                        style={{ colorScheme: "light" }}
                        className={`${RULED_INPUT} mt-1 max-w-xs`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="intake-show-note"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4f4a43]"
                      >
                        Or rough month / note (optional)
                      </label>
                      <input
                        id="intake-show-note"
                        type="text"
                        value={answers.showDateNote}
                        onChange={(event) =>
                          setAnswers((prev) => ({
                            ...prev,
                            showDateNote: event.target.value,
                          }))
                        }
                        placeholder="e.g. Around November, or not decided yet"
                        className={`${RULED_INPUT} mt-1`}
                      />
                    </div>
                  </div>
                )}

                {currentQuestionId === "posingExperience" && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {POSING_EXPERIENCE_OPTIONS.map((option) => {
                      const selected = answers.posingExperience === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setError(null);
                            setAnswers((prev) => ({
                              ...prev,
                              posingExperience: option,
                            }));
                          }}
                          className={`${OPTION_BASE} ${
                            selected ? OPTION_SELECTED : OPTION_IDLE
                          }`}
                        >
                          <span>{option}</span>
                          <CheckMark selected={selected} />
                        </button>
                      );
                    })}
                  </div>
                )}

                {currentQuestionId === "notes" && (
                  <textarea
                    ref={notesRef}
                    rows={4}
                    value={answers.notes}
                    onChange={(event) =>
                      setAnswers((prev) => ({
                        ...prev,
                        notes: event.target.value,
                      }))
                    }
                    placeholder="Write anything else you want Abhinav to know before you chat..."
                    className="w-full resize-none border border-[#8f877b] bg-[#f6f2eb] px-4 py-3.5 text-base leading-relaxed text-charcoal placeholder:text-[#7a7267] focus:border-rust focus:outline-none"
                  />
                )}
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 border-l-2 border-rust pl-3 text-sm font-medium text-rust"
                >
                  {error}
                </p>
              )}
            </form>
          )}

          {/* STEP 4: REVIEW */}
          {stage === "review" && (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rust">
                Ready to send
              </p>
              <h2
                id={headingId}
                ref={questionHeadingRef}
                tabIndex={-1}
                className="font-poster mt-1.5 text-3xl leading-[1.0] text-charcoal outline-none sm:text-4xl"
              >
                Check your answers
              </h2>
              <p className="mt-2 text-sm text-[#4f4a43]">
                Nothing is stored on this site. When you tap send, WhatsApp
                opens with this message pre-filled so you can read or change it
                first.
              </p>

              {under18 && (
                <p className="mt-5 border-l-2 border-rust bg-[#e3ddd2] px-4 py-3 text-sm leading-relaxed text-charcoal">
                  {UNDER_18_NOTICE}
                </p>
              )}

              <dl className="mt-6 divide-y divide-[#cfc8bc] border-y border-[#cfc8bc]">
                {questionIds.map((id, idx) => {
                  const value = getAnswerDisplayValue(id, answers);
                  return (
                    <div
                      key={id}
                      className="flex items-start justify-between gap-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4f4a43]">
                          {getReviewLabel(id)}
                        </dt>
                        <dd
                          className={`mt-1 break-words text-sm leading-relaxed sm:text-base ${
                            value ? "text-charcoal" : "italic text-[#7a7267]"
                          }`}
                        >
                          {value || "Skipped"}
                        </dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleEditFromReview(idx)}
                        className="shrink-0 border-b border-[#8f877b] pb-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#4f4a43] transition-colors hover:border-rust hover:text-rust"
                      >
                        Edit
                      </button>
                    </div>
                  );
                })}
              </dl>
            </div>
          )}
          </div>
        </div>

        {/* Sticky footer actions */}
        <footer className="shrink-0 border-t border-[#cfc8bc] bg-[#e6e0d5] px-5 py-4 sm:px-7 sm:py-5">
          {stage === "disclaimer" && (
            <>
              <label
                htmlFor={checkboxId}
                className="flex select-none items-start gap-3 text-sm leading-snug text-charcoal"
              >
                <input
                  id={checkboxId}
                  type="checkbox"
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-rust sm:h-5 sm:w-5"
                />
                <span>{DISCLAIMER_CHECKBOX_LABEL}</span>
              </label>

              <div className="mt-4 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full border border-[#a9a092] px-5 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-[#4f4a43] transition-colors hover:border-charcoal hover:text-charcoal sm:w-auto"
                >
                  {DISCLAIMER_CANCEL_LABEL}
                </button>
                <button
                  type="button"
                  disabled={!agreed}
                  onClick={() => {
                    if (!agreed) return;
                    setDirection("forward");
                    setStage("permission");
                  }}
                  className="w-full border border-transparent bg-rust px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-bone transition-colors hover:bg-rust-dark disabled:cursor-not-allowed disabled:border-[#cfc8bc] disabled:bg-[#dbd4c8] disabled:text-[#7a7267] sm:w-auto"
                >
                  Agree and continue
                </button>
              </div>
            </>
          )}

          {stage === "permission" && (
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="order-3 w-full border border-transparent px-2 py-2 text-center text-xs font-semibold uppercase tracking-[0.15em] text-[#4f4a43] transition-colors hover:text-charcoal sm:order-1 sm:w-auto sm:text-left"
              >
                Back
              </button>
              <div className="order-1 flex flex-col-reverse gap-2.5 sm:order-2 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={handleSkipAll}
                  className="w-full border border-charcoal px-5 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-charcoal transition-colors hover:border-rust hover:text-rust sm:w-auto"
                >
                  Skip, just message
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDirection("forward");
                    setQuestionIndex(0);
                    setStage("questions");
                  }}
                  className="w-full border border-transparent bg-rust px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-bone transition-colors hover:bg-rust-dark sm:w-auto"
                >
                  Yes, ask me
                </button>
              </div>
            </div>
          )}

          {stage === "questions" && (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBack}
                className="border border-[#a9a092] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#4f4a43] transition-colors hover:border-charcoal hover:text-charcoal"
              >
                {editingFromReview ? "Cancel edit" : "Back"}
              </button>

              <button
                type="submit"
                form="intake-question-form"
                className="min-w-[8.5rem] bg-rust px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-bone transition-colors hover:bg-rust-dark"
              >
                {editingFromReview
                  ? "Save & review"
                  : safeIndex >= questionIds.length - 1
                    ? "Review answers"
                    : isCurrentOptionalAndEmpty
                      ? "Skip"
                      : "Next"}
              </button>
            </div>
          )}

          {stage === "review" && (
            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleBack}
                className="w-full border border-[#a9a092] px-5 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-[#4f4a43] transition-colors hover:border-charcoal hover:text-charcoal sm:w-auto"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleSendToWhatsApp}
                className="w-full bg-rust px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-bone transition-colors hover:bg-rust-dark sm:w-auto"
              >
                Send to Abhinav on WhatsApp
              </button>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}
