"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { DisclaimerContent } from "@/components/DisclaimerContent";
import {
  DISCLAIMER_AGREE_LABEL,
  DISCLAIMER_CANCEL_LABEL,
  DISCLAIMER_CHECKBOX_LABEL,
  DISCLAIMER_TITLE,
} from "@/data/disclaimer";

interface DisclaimerTarget {
  href: string;
  planName?: string;
}

interface DisclaimerContextValue {
  openDisclaimer: (target: DisclaimerTarget) => void;
}

const DisclaimerContext = createContext<DisclaimerContextValue | null>(null);

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function useDisclaimer(): DisclaimerContextValue {
  const ctx = useContext(DisclaimerContext);
  if (!ctx) {
    throw new Error("useDisclaimer must be used within a DisclaimerProvider");
  }
  return ctx;
}

export function DisclaimerProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<DisclaimerTarget | null>(null);
  const [agreed, setAgreed] = useState(false);

  const titleId = useId();
  const checkboxId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = target !== null;

  const openDisclaimer = useCallback((nextTarget: DisclaimerTarget) => {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setAgreed(false);
    setTarget(nextTarget);
  }, []);

  const closeDisclaimer = useCallback(() => {
    setTarget(null);
    setAgreed(false);
  }, []);

  const handleContinue = useCallback(() => {
    if (!target || !agreed) return;
    const url = target.href;
    window.open(url, "_blank", "noopener,noreferrer");
    setTarget(null);
    setAgreed(false);
  }, [target, agreed]);

  // Lock background scroll, manage focus, trap Tab, and handle Escape
  useEffect(() => {
    if (!isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.dispatchEvent(
      new CustomEvent("fwa-scroll-lock", { detail: { locked: true } })
    );

    const preventBackgroundScroll = (event: Event) => {
      if (scrollAreaRef.current?.contains(event.target as Node)) return;
      event.preventDefault();
    };

    const backdropEl = backdropRef.current;
    backdropEl?.addEventListener("wheel", preventBackgroundScroll, {
      passive: false,
    });
    backdropEl?.addEventListener("touchmove", preventBackgroundScroll, {
      passive: false,
    });

    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = 0;
    }

    const focusFrame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDisclaimer();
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
      cancelAnimationFrame(focusFrame);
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
  }, [isOpen, closeDisclaimer]);

  return (
    <DisclaimerContext.Provider value={{ openDisclaimer }}>
      {children}

      {isOpen && (
        <div
          ref={backdropRef}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDisclaimer();
            }
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-charcoal-deep/85 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-2xl flex-col border border-rule bg-charcoal text-bone shadow-2xl sm:max-h-[min(88dvh,46rem)]"
          >
            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-rule px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-rust">
                  {target.planName ? target.planName : "Before you continue"}
                </p>
                <h2
                  id={titleId}
                  className="font-poster mt-1 text-2xl leading-[1.02] text-bone sm:text-3xl"
                >
                  {DISCLAIMER_TITLE}
                </h2>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeDisclaimer}
                aria-label="Close disclaimer"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-rule text-bone-muted transition-colors hover:border-rust hover:text-bone"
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
            </div>

            {/* Scrollable text area */}
            <div
              ref={scrollAreaRef}
              tabIndex={0}
              aria-label="Disclaimer text"
              data-lenis-prevent
              style={{ colorScheme: "dark" }}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6"
            >
              <DisclaimerContent variant="modal" />
            </div>

            {/* Footer actions */}
            <div className="shrink-0 border-t border-rule bg-charcoal-deep px-5 py-4 sm:px-7 sm:py-5">
              <label
                htmlFor={checkboxId}
                className="flex select-none items-start gap-3 text-sm leading-snug text-bone"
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

              <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={closeDisclaimer}
                  className="w-full border border-rule px-5 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-bone-muted transition-colors hover:border-bone hover:text-bone sm:w-auto"
                >
                  {DISCLAIMER_CANCEL_LABEL}
                </button>
                <button
                  type="button"
                  disabled={!agreed}
                  onClick={handleContinue}
                  className="w-full border border-transparent bg-rust px-6 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] text-bone transition-colors hover:bg-rust-dark disabled:cursor-not-allowed disabled:border-rule disabled:bg-charcoal-panel disabled:text-bone-muted/60 sm:w-auto"
                >
                  {DISCLAIMER_AGREE_LABEL}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DisclaimerContext.Provider>
  );
}
