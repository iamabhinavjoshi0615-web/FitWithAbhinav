import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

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
              src="/images/coach-clean.jpg"
              alt="Abhinav Joshi, fitness coach at FitWithAbhinav"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-top"
            />
          </div>
          <p className="mt-3 text-xs uppercase tracking-[0.12em] text-bone-muted">
            Abhinav Joshi
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
            About the Coach
          </p>
          <h1 className="font-poster mt-3 text-5xl leading-[0.95] text-bone sm:text-7xl">
            Abhinav Joshi
          </h1>

          <div className="mt-8 space-y-5 border-t border-rule pt-8 text-base leading-relaxed text-bone/90 sm:text-lg">
            <p>
              Hi, I&apos;m Abhinav. I started FitWithAbhinav because getting fit
              shouldn&apos;t mean copying someone else&apos;s routine or giving
              up the food you grew up with.
            </p>
            <p className="text-bone-muted">
              Most of us train around real life: college, long workdays, family
              meals and a gym that may not have every machine. So your plan is
              built around that. We look at your goal, your schedule, what you
              eat and the equipment you have, and then work out something you
              can actually stick to.
            </p>
            <p className="text-bone-muted">
              I don&apos;t believe in crash diets or overnight results. Progress
              comes from simple things done consistently, and my job is to make
              those things clear for you.
            </p>
            <p>
              If you&apos;re ready to start, or just have a question, send me a
              message.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="https://wa.me/917415917942"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-rust px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark sm:text-sm"
            >
              Message me on WhatsApp
            </a>
            <Link
              href="/services"
              className="border-b border-bone pb-1 text-sm font-medium text-bone transition-colors hover:border-rust hover:text-rust"
            >
              See plans from ₹999
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
