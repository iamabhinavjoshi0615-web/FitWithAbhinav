import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COACH_PLACEHOLDERS, SITE, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "About Abhinav Joshi",
  description:
    "About Abhinav Joshi, online fitness coach at FitWithAbhinav. Story, approach, and clearly marked placeholders for certifications and experience.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-rule bg-charcoal-panel">
            <Image
              src="/images/coach-placeholder.svg"
              alt={`Photo placeholder for ${SITE.coachName}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.12em] text-bone-muted">
            Photo placeholder — replace public/images/coach-placeholder.svg
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
            About the Coach
          </p>
          <h1 className="font-poster mt-3 text-5xl leading-[0.95] text-bone sm:text-7xl">
            {SITE.coachName}
          </h1>

          <div className="mt-8 space-y-5 border-t border-rule pt-8 text-base leading-relaxed text-bone/90 sm:text-lg">
            <p>
              I started {SITE.name} to offer honest online coaching for people in
              India who want real structure without extreme diets or generic
              templates.
            </p>
            <p className="text-bone-muted">
              Most fitness advice ignores how people actually eat and train —
              shared family kitchens, long workdays, college schedules, and
              limited equipment. My job is to write a workout and diet plan you
              can follow consistently, week after week.
            </p>
          </div>

          <div className="mt-12 grid gap-px border border-rule bg-rule sm:grid-cols-2">
            <section className="bg-charcoal-panel p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 border-b border-rule pb-3">
                <h2 className="font-poster text-2xl text-bone">
                  Certifications
                </h2>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rust">
                  Placeholder
                </span>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-bone-muted">
                {COACH_PLACEHOLDERS.certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="bg-charcoal-panel p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 border-b border-rule pb-3">
                <h2 className="font-poster text-2xl text-bone">Experience</h2>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rust">
                  Placeholder
                </span>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-bone-muted">
                {COACH_PLACEHOLDERS.experience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link
              href="/services"
              className="inline-block bg-rust px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark sm:text-sm"
            >
              See plans from ₹999
            </Link>
            <a
              href={getWhatsAppUrl(
                "Hi Abhinav, I read your About page and want to ask about coaching."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-bone pb-1 text-sm font-medium text-bone transition-colors hover:border-rust hover:text-rust"
            >
              Message Abhinav on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
