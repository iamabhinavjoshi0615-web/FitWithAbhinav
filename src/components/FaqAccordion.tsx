"use client";

import { useState } from "react";
import type { FaqItem } from "@/data/site";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-rust"
            >
              <span className="font-poster text-xl tracking-wide text-bone sm:text-2xl">
                {item.question}
              </span>
              <span className="shrink-0 text-xl font-normal text-rust">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <p className="max-w-3xl pb-6 text-sm leading-relaxed text-bone-muted sm:text-base">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
