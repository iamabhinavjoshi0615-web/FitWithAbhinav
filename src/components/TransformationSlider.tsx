"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Transformation } from "@/data/site";

export function TransformationSlider({ item }: { item: Transformation }) {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, next)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const afterStyle = item.afterTransform
    ? {
        transform: `scale(${item.afterTransform.scale})`,
        transformOrigin: item.afterTransform.origin,
      }
    : undefined;

  return (
    <article className="flex flex-col border border-rule bg-charcoal-panel">
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[7/6] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden bg-charcoal-deep focus-within:ring-2 focus-within:ring-inset focus-within:ring-rust"
      >
        <Image
          src={item.afterImage}
          alt={`${item.title} — after`}
          fill
          sizes="(max-width: 768px) 100vw, 672px"
          draggable={false}
          className="pointer-events-none object-cover object-center"
          style={afterStyle}
        />

        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.beforeImage}
            alt={`${item.title} — before`}
            fill
            sizes="(max-width: 768px) 100vw, 672px"
            draggable={false}
            className="pointer-events-none object-cover object-center"
          />
        </div>

        {/* Plain square labels */}
        <span className="pointer-events-none absolute left-3 top-3 bg-charcoal px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 bg-rust px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-bone">
          After
        </span>

        {/* Divider */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-bone"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-charcoal bg-rust text-[11px] font-bold uppercase text-bone">
            &lt;&gt;
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after for ${item.title}`}
          className="sr-only"
        />
      </div>

      <div className="border-t border-rule p-5 sm:p-6">
        <h2 className="font-poster text-2xl leading-tight text-bone sm:text-3xl">
          {item.title}
        </h2>
      </div>
    </article>
  );
}
