import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeDumbbellLayer } from "@/components/HomeDumbbellLayer";
import { GOALS, PLANS, SITE, WORK_STEPS, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "FitWithAbhinav — Train With a Plan Made For You",
  description:
    "Online fitness coaching by Abhinav Joshi in India. Customised workout and Indian diet plans for fat loss, muscle gain, or general fitness.",
};

export default function HomePage() {
  return (
    <div id="home-scroll-root" className="relative bg-charcoal">
      {/* Scroll-driven 3D hex dumbbell (fixed on viewport, never blocks clicks) */}
      <HomeDumbbellLayer />

      {/* 1. HERO — Pure white #FFFFFF seamless studio floor, zero overlay, zero crop */}
      <section
        id="hero"
        className="relative z-20 flex flex-col justify-between bg-[#FFFFFF] text-charcoal md:min-h-[calc(100svh-4rem)]"
      >
        {/* Top-left headline (+ desktop CTAs) keeping the upper-right empty for the 3D dumbbell */}
        <div className="mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 sm:pt-12 md:pt-10 lg:pt-12">
          <div className="max-w-xl lg:max-w-2xl">
            <h1 className="font-poster text-[clamp(3rem,8vw,6.2rem)] leading-[0.94] text-charcoal">
              Train with a plan made for you.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4F4A43] sm:text-base">
              Online coaching by {SITE.coachName}. Straightforward training and
              practical Indian diets built around your life.
            </p>

            {/* Desktop CTAs directly beneath the headline (clear of the athlete) */}
            <div className="mt-6 hidden flex-wrap items-center gap-7 md:flex">
              <Link
                href="/services"
                className="inline-block bg-rust px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark sm:text-sm"
              >
                See plans from ₹999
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
            className="block h-auto w-full select-none"
          />
        </div>

        {/* Mobile CTAs below the full photo */}
        <div className="mx-auto flex w-full max-w-7xl flex-col items-start gap-4 px-5 pb-10 pt-6 md:hidden">
          <Link
            href="/services"
            className="inline-block w-full bg-rust px-7 py-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark"
          >
            See plans from ₹999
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

      {/* 2. GOALS — large numbered rows on an asymmetric editorial grid */}
      <section
        id="goals"
        className="relative z-20 border-b border-rule bg-charcoal/95 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left column leaves breathing room for the 3D dumbbell */}
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                Training Goals
              </p>
              <h2 className="font-poster mt-3 text-4xl leading-[0.98] text-bone sm:text-5xl">
                Pick the outcome you want.
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone-muted">
                Every program starts with your current body, schedule, food
                preferences, and equipment.
              </p>
            </div>

            <div className="divide-y divide-rule border-y border-rule lg:col-span-8">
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
                    <h3 className="font-poster text-3xl text-bone sm:text-4xl">
                      {goal.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-bone-muted">
                      {goal.focus}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-bone/85 sm:col-span-6 sm:text-base">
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
        className="relative z-20 border-b border-rule bg-charcoal-deep py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                How Coaching Works
              </p>
              <h2 className="font-poster mt-3 text-4xl leading-[0.98] text-bone sm:text-5xl">
                Five plain steps.
              </h2>
            </div>
            <Link
              href="/work"
              className="w-fit border-b border-bone pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-bone transition-colors hover:border-rust hover:text-rust"
            >
              Read full process
            </Link>
          </div>

          <ol className="mt-10 grid gap-8 md:grid-cols-5">
            {WORK_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex flex-col border-t border-rule pt-5"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-rust">
                  {step.number}
                </span>
                <h3 className="font-poster mt-2 text-2xl leading-tight text-bone">
                  {step.title}
                </h3>
                {step.note && (
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-rust">
                    {step.note}
                  </p>
                )}
                <p className="mt-3 text-sm leading-relaxed text-bone-muted">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. PLANS SUMMARY */}
      <section
        id="plans"
        className="relative z-20 border-b border-rule bg-charcoal/95 py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
              Coaching Plans
            </p>
            <h2 className="font-poster mt-3 text-4xl leading-[0.98] text-bone sm:text-6xl">
              Two plans. Clear prices.
            </h2>

            <div className="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-2">
              {PLANS.map((plan) => (
                <article
                  key={plan.id}
                  className={`flex h-full flex-col p-7 sm:p-9 ${
                    plan.recommended ? "bg-charcoal-panel" : "bg-charcoal"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 border-b border-rule pb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-bone-muted">
                      {plan.code}
                    </span>
                    {plan.recommended && (
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
                        Recommended
                      </span>
                    )}
                  </div>

                  <h3 className="font-poster mt-6 text-3xl leading-tight text-bone">
                    {plan.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-poster text-5xl text-bone">
                      {plan.price}
                    </span>
                    <span className="text-xs uppercase tracking-[0.12em] text-bone-muted">
                      {plan.billing}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-bone-muted">
                    {plan.summary}
                  </p>

                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-rule pt-5 text-sm text-bone/90">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-3 shrink-0 bg-rust" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={getWhatsAppUrl(plan.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-8 block px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                      plan.recommended
                        ? "bg-rust text-bone hover:bg-rust-dark"
                        : "border border-bone text-bone hover:border-rust hover:bg-rust"
                    }`}
                  >
                    {plan.ctaLabel}
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
              <Link
                href="/services"
                className="border-b border-bone pb-1 text-bone transition-colors hover:border-rust hover:text-rust"
              >
                Compare plans and read FAQ
              </Link>
              <Link
                href="/transformations"
                className="border-b border-bone/40 pb-1 text-bone-muted transition-colors hover:border-bone hover:text-bone"
              >
                View transformations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT / FLOOR REST */}
      <section
        id="contact"
        className="relative z-20 min-h-[72vh] bg-charcoal-deep/85 pb-52 pt-24 sm:pb-64 sm:pt-32"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
                Start Here
              </p>
              <h2 className="font-poster mt-3 text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.94] text-bone">
                Talk directly with Abhinav.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-bone-muted">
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
              <p className="mt-4 text-xs uppercase tracking-[0.14em] text-bone-muted">
                {SITE.phoneDisplay} / {SITE.email}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
