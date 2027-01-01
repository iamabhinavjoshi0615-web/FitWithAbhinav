import type { Metadata } from "next";
import Link from "next/link";
import { PlanWhatsAppLink } from "@/components/PlanWhatsAppLink";
import { WORK_STEPS, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "How I Work",
  description:
    "Step-by-step coaching timeline for FitWithAbhinav: choose a plan, share details and health history, receive your plan, follow it, and check in monthly.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
          How It Works
        </p>
        <h1 className="font-poster mt-3 text-5xl leading-[0.95] text-bone sm:text-7xl">
          From message to routine.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-bone-muted">
          No complicated onboarding. Here is the exact sequence once you pick a
          plan.
        </p>
      </div>

      <ol className="mt-14 divide-y divide-rule border-y border-rule">
        {WORK_STEPS.map((item) => (
          <li
            key={item.number}
            className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-10"
          >
            <div className="sm:col-span-2">
              <span className="font-poster text-4xl text-rust sm:text-5xl">
                {item.number}
              </span>
            </div>
            <div className="sm:col-span-4">
              <h2 className="font-poster text-3xl leading-tight text-bone">
                {item.title}
              </h2>
              {item.note && (
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-rust">
                  {item.note}
                </p>
              )}
            </div>
            <p className="text-sm leading-relaxed text-bone-muted sm:col-span-6 sm:text-base">
              {item.description}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-wrap items-center gap-6">
        <Link
          href="/services"
          className="inline-block bg-rust px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark sm:text-sm"
        >
          See plans from ₹999
        </Link>
        <PlanWhatsAppLink
          href={getWhatsAppUrl(
            "Hi Abhinav, I read the How I Work page and want to get started."
          )}
          className="border-b border-bone pb-1 text-sm font-medium text-bone transition-colors hover:border-rust hover:text-rust"
        >
          Message Abhinav on WhatsApp
        </PlanWhatsAppLink>
      </div>
    </div>
  );
}
