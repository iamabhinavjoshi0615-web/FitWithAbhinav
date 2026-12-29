import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeDumbbellLayer } from "@/components/HomeDumbbellLayer";
import {
  GOALS,
  HOME_PLAN_PREVIEW,
  SITE,
  WORK_STEPS,
  getWhatsAppUrl,
} from "@/data/site";

export const metadata: Metadata = {
  title: "FitWithAbhinav — Train With a Plan Made For You",
  description:
    "Online coaching by Abhinav Joshi, fitness and posing coach in India. Customised workout plans, Indian diet plans, and live posing coaching.",
};

export default function HomePage() {
  return (
    <div id="home-scroll-root" className="relative bg-bone text-charcoal">
      {/* Scroll-driven 3D hex dumbbell (fixed on viewport, behind photo and sections) */}
      <HomeDumbbellLayer />

      {/* 1. HERO — transparent background and no stacking context so mix-blend-multiply reveals the dumbbell */}
      <section
        id="hero"
        className="relative flex flex-col justify-between text-charcoal md:min-h-[calc(100svh-4rem)]"
      >
        {/* Top-left headline (+ desktop CTAs) */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 sm:pt-12 md:pt-10 lg:pt-12">
          <div className="max-w-xl lg:max-w-2xl">
            <h1 className="font-poster text-[clamp(3rem,8vw,6.2rem)] leading-[0.94] text-charcoal">
              Train with a plan made for you.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4F4A43] sm:text-base">
              Fitness and posing coach — online coaching by {SITE.coachName}.
              Straightforward training, practical Indian diets, and posing
              guidance built around your life.
            </p>

            {/* Desktop CTAs directly beneath the headline (clear of the athlete) */}
            <div className="mt-6 hidden flex-wrap items-center gap-7 md:flex">
              <Link
                href="/services"
                className="inline-block bg-rust px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark sm:text-sm"
              >
                See plans from ₹599
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Hi Abhinav, I visited FitWithAbhinav and want to talk about a plan."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-charcoal pb-1 text-sm font-medium text-charcoal transition-colors hover:border-rust hover:text-rust"
              >
                Message on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Full uncropped athlete photo along the bottom — never cropped through hands, feet, or reflection */}
        <div className="relative mx-auto mt-6 w-full max-w-7xl px-0 md:mt-4 md:px-4">
          <Image
            src="/images/hero.jpg"
            alt="Backlit athlete in a low stance on a pure white studio floor with reflection"
            width={1080}
            height={482}
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="relative z-[1] block h-auto w-full select-none mix-blend-multiply"
          />
        </div>

        {/* Mobile CTAs below the full photo */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-start gap-4 px-5 pb-10 pt-6 md:hidden">
          <Link
            href="/services"
            className="inline-block w-full bg-rust px-7 py-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark"
          >
            See plans from ₹599
          </Link>
          <a
            href={getWhatsAppUrl(
              "Hi Abhinav, I visited FitWithAbhinav and want to talk about a plan."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-charcoal pb-1 text-sm font-medium text-charcoal transition-colors hover:border-rust hover:text-rust"
          >
            Message on WhatsApp
          </a>
        </div>
      </section>

      {/* Clean straight-edge transition from pure #FFFFFF hero to matte charcoal #161513 */}

      {/* 2. GOALS — large numbered rows on translucent bone white #EDE8DF/85 */}
      <section
        id="goals"
        className="relative z-10 border-b border-[#CFC8BC] bg-[#EDE8DF]/85 py-24 text-charcoal sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                Training Goals
              </p>
              <h2 className="font-poster mt-3 text-4xl leading-[0.98] text-charcoal sm:text-5xl">
                Pick the outcome you want.
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4F4A43]">
                Every program starts with your current body, schedule, food
                preferences, and equipment.
              </p>
            </div>

            <div className="divide-y divide-[#CFC8BC] border-y border-[#CFC8BC] lg:col-span-8">
              {GOALS.map((goal) => (
                <article
                  key={goal.number}
                  className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-10"
                >
                  <div className="sm:col-span-2">
                    <span className="font-poster text-4xl text-rust sm:text-5xl">
                      {goal.number}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-poster text-3xl text-charcoal sm:text-4xl">
                      {goal.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#4F4A43]">
                      {goal.focus}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-charcoal sm:col-span-6 sm:text-base">
                    {goal.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW COACHING WORKS */}
      <section
        id="how-it-works"
        className="relative z-10 border-b border-[#CFC8BC] bg-[#EDE8DF]/85 py-20 text-charcoal sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#CFC8BC] pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                How Coaching Works
              </p>
              <h2 className="font-poster mt-3 text-4xl leading-[0.98] text-charcoal sm:text-5xl">
                Five plain steps.
              </h2>
            </div>
            <Link
              href="/work"
              className="w-fit border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-rust hover:text-rust"
            >
              Read full process
            </Link>
          </div>

          <ol className="mt-10 grid gap-8 md:grid-cols-5">
            {WORK_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col border-t border-[#CFC8BC] pt-5"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-rust">
                  {step.number}
                </span>
                <h3 className="font-poster mt-2 text-2xl leading-tight text-charcoal">
                  {step.title}
                </h3>
                {step.note && (
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-rust">
                    {step.note}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-[#4F4A43]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. POSING COACHING */}
      <section
        id="posing"
        className="relative z-10 border-b border-[#CFC8BC] bg-[#EDE8DF]/85 py-20 text-charcoal sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                Posing Coaching
              </p>
              <h2 className="font-poster mt-3 text-4xl leading-[0.98] text-charcoal sm:text-5xl">
                Live posing feedback on video.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#4F4A43] sm:text-base">
                Work directly on each pose and your transitions over live
                45-minute video sessions. Book posing on its own, try a single
                session, or pair it with a 30-day diet and workout plan.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-6">
                <a
                  href={getWhatsAppUrl(
                    "Hi Abhinav, I want to ask about Posing Coaching."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-rust px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark"
                >
                  Book posing on WhatsApp
                </a>
                <Link
                  href="/services#posing"
                  className="border-b border-charcoal pb-1 text-sm font-medium text-charcoal transition-colors hover:border-rust hover:text-rust"
                >
                  See posing details
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[#CFC8BC] border-y border-[#CFC8BC] lg:col-span-6">
              <div className="flex items-baseline justify-between gap-4 py-5">
                <div>
                  <h3 className="font-poster text-2xl text-charcoal">
                    Single posing session
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4F4A43]">
                    One live 45-minute video session
                  </p>
                </div>
                <span className="font-poster text-3xl text-charcoal">₹499</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <div>
                  <h3 className="font-poster text-2xl text-charcoal">
                    Posing Coaching
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4F4A43]">
                    4 live 45-minute sessions · 30 days
                  </p>
                </div>
                <span className="font-poster text-3xl text-charcoal">
                  ₹1,499
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-poster text-2xl text-charcoal">
                      Diet + Workout + Posing
                    </h3>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-rust">
                      Complete package
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#4F4A43]">
                    Full 30-day plan plus 4 live posing sessions
                  </p>
                </div>
                <span className="font-poster text-3xl text-charcoal">
                  ₹2,199
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PLANS SUMMARY */}
      <section
        id="plans"
        className="relative z-10 border-b border-[#CFC8BC] bg-[#EDE8DF]/85 py-24 text-charcoal sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
              Coaching Plans
            </p>
            <h2 className="font-poster mt-3 text-4xl leading-[0.98] text-charcoal sm:text-6xl">
              Plans from ₹599.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4F4A43] sm:text-base">
              All plans are for 30 days. Choose just diet, just workout, combine
              them with posing, or pick monthly personal guidance.
            </p>

            <div className="mt-10 divide-y divide-[#CFC8BC] border-y border-[#CFC8BC]">
              {HOME_PLAN_PREVIEW.map((plan) => (
                <div
                  key={plan.name}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-poster text-2xl text-charcoal sm:text-3xl">
                        {plan.name}
                      </h3>
                      {"badge" in plan && plan.badge && (
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-rust">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#4F4A43]">
                      {plan.note}
                    </p>
                  </div>
                  <span className="font-poster text-3xl text-charcoal sm:text-4xl">
                    {plan.price}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
              <Link
                href="/services"
                className="inline-block bg-rust px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark"
              >
                See full pricing & comparison
              </Link>
              <Link
                href="/transformations"
                className="border-b border-charcoal/40 pb-1 text-[#4F4A43] transition-colors hover:border-charcoal hover:text-charcoal"
              >
                View transformations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LEARN PREVIEW */}
      <section
        id="learn"
        className="relative z-10 border-b border-[#CFC8BC] bg-[#EDE8DF]/85 py-16 text-charcoal sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                Learn
              </p>
              <p className="mt-3 text-base leading-relaxed text-charcoal sm:text-lg">
                Losing about 0.5 to 1 kg a week is a steady pace. People who
                lose weight gradually are more likely to keep it off than those
                who lose it quickly.
              </p>
            </div>
            <Link
              href="/learn"
              className="w-fit shrink-0 border-b border-charcoal pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition-colors hover:border-rust hover:text-rust"
            >
              Read the articles
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CONTACT / FLOOR REST */}
      <section
        id="contact"
        className="relative z-10 min-h-[72vh] bg-[#EDE8DF]/85 pb-52 pt-24 text-charcoal sm:pb-64 sm:pt-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                Start Here
              </p>
              <h2 className="font-poster mt-3 text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.94] text-charcoal">
                Talk directly with Abhinav.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#4F4A43]">
                No call centres or automated bots. Send a message on WhatsApp
                with your goal and we will pick the right plan together.
              </p>
            </div>

            <div className="md:col-span-4 md:text-right">
              <a
                href={getWhatsAppUrl(
                  "Hi Abhinav, I want to start coaching and have a few questions."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full bg-rust px-8 py-5 text-center text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark sm:w-auto sm:text-sm"
              >
                Message Abhinav on WhatsApp
              </a>
              <p className="mt-4 text-xs uppercase tracking-[0.14em] text-[#4F4A43]">
                {SITE.phoneDisplay} / {SITE.email}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
