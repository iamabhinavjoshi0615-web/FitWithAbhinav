import type { Metadata } from "next";
import Link from "next/link";
import { DisclaimerContent } from "@/components/DisclaimerContent";
import { DISCLAIMER_TITLE } from "@/data/disclaimer";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: DISCLAIMER_TITLE,
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
      <header className="border-b border-rule pb-10 sm:pb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
          Disclaimer
        </p>
        <h1 className="font-poster mt-3 text-4xl leading-[0.98] text-bone sm:text-6xl">
          {DISCLAIMER_TITLE}
        </h1>
      </header>

      <div className="mt-10 sm:mt-12">
        <DisclaimerContent variant="page" />
      </div>

      <div className="mt-14 border-t border-rule pt-8">
        <Link
          href="/services"
          className="inline-block border-b border-bone pb-1 text-sm font-medium text-bone transition-colors hover:border-rust hover:text-rust"
        >
          Back to plans &amp; services
        </Link>
      </div>
    </div>
  );
}
