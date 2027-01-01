import type { Metadata } from "next";
import Link from "next/link";
import { PlanWhatsAppLink } from "@/components/PlanWhatsAppLink";
import { TransformationFlipCard } from "@/components/TransformationFlipCard";
import { TransformationSideBySide } from "@/components/TransformationSideBySide";
import { TransformationSlider } from "@/components/TransformationSlider";
import { SITE, TRANSFORMATIONS, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Transformations",
  description:
    "Client transformation results for FitWithAbhinav. Compare before and after photos with an interactive slider.",
};

export default function TransformationsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="flex flex-col justify-between gap-6 border-b border-rule pb-10 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
            Transformations
          </p>
          <h1 className="font-poster mt-3 text-5xl leading-[0.95] text-bone sm:text-7xl">
            Before &amp; After
          </h1>
          <p className="mt-4 text-base leading-relaxed text-bone-muted">
            Drag the slider to compare before and after photos.
          </p>
        </div>
        <p className="border-l-2 border-rust pl-4 text-sm font-medium text-bone">
          {SITE.resultsNote}
        </p>
      </div>

      <div className="mt-12 flex max-w-2xl flex-col gap-10">
        {TRANSFORMATIONS.map((item) =>
          item.layout === "flip" ? (
            <TransformationFlipCard key={item.id} item={item} />
          ) : item.layout === "side-by-side" ? (
            <TransformationSideBySide key={item.id} item={item} />
          ) : (
            <TransformationSlider key={item.id} item={item} />
          )
        )}
      </div>

      <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-rule pt-10">
        <Link
          href="/services"
          className="inline-block bg-rust px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark sm:text-sm"
        >
          See plans from ₹999
        </Link>
        <PlanWhatsAppLink
          href={getWhatsAppUrl(
            "Hi Abhinav, I want to start working on my goal. Please share the plan details."
          )}
          className="border-b border-bone pb-1 text-sm font-medium text-bone transition-colors hover:border-rust hover:text-rust"
        >
          Message Abhinav on WhatsApp
        </PlanWhatsAppLink>
      </div>
    </div>
  );
}
