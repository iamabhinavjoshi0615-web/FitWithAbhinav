"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import type { Transformation } from "@/data/site";

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function TransformationFlipCard({ item }: { item: Transformation }) {
  const [flipped, setFlipped] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const toggleFlip = () => setFlipped((prev) => !prev);

  return (
    <div>
      <article className="flex flex-col border border-rule bg-charcoal-panel">
        <button
          type="button"
          onClick={toggleFlip}
          aria-pressed={flipped}
          aria-label={`${item.title} — showing ${flipped ? "after" : "before"} photo. Press to show ${flipped ? "before" : "after"} photo.`}
          className="relative block aspect-[7/6] w-full cursor-pointer select-none overflow-hidden bg-charcoal-deep text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rust"
          style={prefersReducedMotion ? undefined : { perspective: "1200px" }}
        >
          {prefersReducedMotion ? (
            <>
              <div
                aria-hidden={flipped}
                className={`absolute inset-0 transition-opacity duration-300 ease-in-out ${
                  flipped ? "opacity-0" : "opacity-100"
                }`}
              >
                <Image
                  src={item.beforeImage}
                  alt={`${item.title} — before`}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  draggable={false}
                  className="pointer-events-none object-cover object-center"
                />
                <span className="pointer-events-none absolute left-3 top-3 bg-charcoal px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone">
                  Before
                </span>
              </div>

              <div
                aria-hidden={!flipped}
                className={`absolute inset-0 transition-opacity duration-300 ease-in-out ${
                  flipped ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={item.afterImage}
                  alt={`${item.title} — after`}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 672px"
                  draggable={false}
                  className="pointer-events-none object-cover object-center"
                />
                <span className="pointer-events-none absolute right-3 top-3 bg-rust px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone">
                  After
                </span>
              </div>
            </>
          ) : (
            <div
              className="relative h-full w-full transition-transform duration-700 ease-in-out"
              style={{
                transformStyle: "preserve-3d",
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* Front face: Before */}
              <div
                aria-hidden={flipped}
                className="absolute inset-0 overflow-hidden bg-charcoal-deep"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(0deg)",
                }}
              >
                <Image
                  src={item.beforeImage}
                  alt={`${item.title} — before`}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  draggable={false}
                  className="pointer-events-none object-cover object-center"
                />
                <span className="pointer-events-none absolute left-3 top-3 bg-charcoal px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone">
                  Before
                </span>
              </div>

              {/* Back face: After */}
              <div
                aria-hidden={!flipped}
                className="absolute inset-0 overflow-hidden bg-charcoal-deep"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <Image
                  src={item.afterImage}
                  alt={`${item.title} — after`}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 672px"
                  draggable={false}
                  className="pointer-events-none object-cover object-center"
                />
                <span className="pointer-events-none absolute right-3 top-3 bg-rust px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone">
                  After
                </span>
              </div>
            </div>
          )}
        </button>

        <div className="border-t border-rule p-5 sm:p-6">
          <h2 className="font-poster text-2xl leading-tight text-bone sm:text-3xl">
            {item.title}
          </h2>
        </div>
      </article>

      <p className="mt-2.5 text-xs text-bone-muted">Tap the photo to flip</p>
    </div>
  );
}
