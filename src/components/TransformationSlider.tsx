"use client";

import Image from "next/image";
import { useState } from "react";
import type { Transformation } from "@/data/site";

export function TransformationSlider({ item }: { item: Transformation }) {
  const [position, setPosition] = useState(50);

  return (
    <article className="flex h-full flex-col border border-rule bg-charcoal-panel">
      <div className="relative aspect-[8/9] w-full select-none overflow-hidden bg-charcoal-deep">
        <Image
          src={item.afterImage}
          alt={`${item.slot} after placeholder`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.beforeImage}
            alt={`${item.slot} before placeholder`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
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
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Compare before and after for ${item.slot}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 border-t border-rule p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.14em]">
          <span className="text-rust">Placeholder</span>
          <span className="text-bone-muted">{item.slot}</span>
        </div>

        <div>
          <h2 className="font-poster text-2xl leading-tight text-bone">
            {item.goal}
          </h2>
          <p className="mt-1 text-xs uppercase tracking-[0.12em] text-bone-muted">
            {item.duration}
          </p>
        </div>

        <p className="mt-auto border-t border-rule pt-3 text-sm leading-relaxed text-bone-muted">
          {item.feedback}
        </p>
      </div>
    </article>
  );
}
