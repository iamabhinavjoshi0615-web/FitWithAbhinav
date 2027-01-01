import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PlanWhatsAppLink } from "@/components/PlanWhatsAppLink";
import {
  COMPARISON_ROWS,
  FAQS,
  SERVICE_GROUPS,
  getWhatsAppUrl,
} from "@/data/site";

export const metadata: Metadata = {
  title: "Services and Pricing",
  description:
    "30-day Diet Plan (₹599), Workout Plan (₹599), Diet + Workout (₹999), Posing Coaching (₹1,499), Complete Package (₹2,199), Single posing session (₹499), and Monthly Personal Guidance (₹1,799).",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
          Services
        </p>
        <h1 className="font-poster mt-3 text-5xl leading-[0.95] text-bone sm:text-7xl">
          Simple 30-day pricing.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-bone-muted">
          All plans are for 30 days (with single posing sessions booked one at a
          time). Every button opens WhatsApp with your chosen option pre-filled.
        </p>
      </div>

      {/* Grouped price lists */}
      <div className="mt-16 space-y-16">
        {SERVICE_GROUPS.map((group) => (
          <section key={group.id} id={group.id}>
            <div className="flex flex-col justify-between gap-2 pb-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-poster text-3xl text-bone sm:text-4xl">
                  {group.title}
                </h2>
                <p className="mt-1 text-sm text-bone-muted">{group.subtitle}</p>
              </div>
              {group.id !== "posing" && (
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
                  30 days
                </p>
              )}
            </div>

            <div className="divide-y divide-rule border-y border-rule">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className={`grid gap-5 px-4 py-6 sm:px-6 md:grid-cols-12 md:items-center md:gap-6 ${
                    item.highlight
                      ? "border-l-2 border-l-rust bg-charcoal-panel"
                      : "bg-transparent"
                  }`}
                >
                  <div className="md:col-span-6">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-poster text-2xl leading-tight text-bone sm:text-3xl">
                        {item.name}
                      </h3>
                      {item.badge && (
                        <span className="border border-rust px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-rust">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-bone-muted">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2 md:col-span-2 md:flex-col md:items-end md:gap-0.5">
                    <span className="font-poster text-3xl text-bone sm:text-4xl">
                      {item.price}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bone-muted">
                      {item.duration}
                    </span>
                  </div>

                  <div className="md:col-span-4 md:flex md:justify-end">
                    <PlanWhatsAppLink
                      href={getWhatsAppUrl(item.whatsappMessage)}
                      planName={`${item.name} · ${item.price}`}
                      planCategory={
                        item.id === "diet-plan"
                          ? "diet"
                          : item.id === "workout-plan"
                            ? "workout"
                            : item.id === "posing-coaching" ||
                                item.id === "single-posing-session"
                              ? "posing"
                              : "full"
                      }
                      className={`inline-block w-full px-5 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.15em] transition-colors sm:w-auto ${
                        item.highlight
                          ? "bg-rust text-bone hover:bg-rust-dark"
                          : "border border-bone/70 text-bone hover:border-rust hover:bg-rust hover:text-bone"
                      }`}
                    >
                      {item.ctaLabel}
                    </PlanWhatsAppLink>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Comparison Table */}
      <section className="mt-20">
        <h2 className="font-poster text-3xl text-bone sm:text-4xl">
          Plan comparison
        </h2>
        <div className="mt-6 overflow-x-auto overscroll-x-contain border border-rule">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-rule bg-charcoal-panel">
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-bone-muted">
                  Included
                </th>
                <th className="px-4 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-bone">
                  Diet / Workout
                  <span className="mt-1 block font-normal text-bone-muted">
                    ₹599
                  </span>
                </th>
                <th className="px-4 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-bone">
                  Diet + Workout
                  <span className="mt-1 block font-normal text-bone-muted">
                    ₹999
                  </span>
                </th>
                <th className="px-4 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-bone">
                  Posing
                  <span className="mt-1 block font-normal text-bone-muted">
                    ₹1,499
                  </span>
                </th>
                <th className="px-4 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-rust">
                  Complete package
                  <span className="mt-1 block font-normal text-bone">
                    ₹2,199
                  </span>
                </th>
                <th className="px-4 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-bone">
                  Monthly Guidance
                  <span className="mt-1 block font-normal text-bone-muted">
                    ₹1,799
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="bg-charcoal">
                  <td className="px-5 py-4 text-sm text-bone">{row.feature}</td>
                  <td className="px-4 py-4 text-sm text-bone-muted">
                    {row.singlePlan}
                  </td>
                  <td className="px-4 py-4 text-sm text-bone-muted">
                    {row.dietWorkout}
                  </td>
                  <td className="px-4 py-4 text-sm text-bone-muted">
                    {row.posing}
                  </td>
                  <td className="px-4 py-4 text-sm font-medium text-bone">
                    {row.complete}
                  </td>
                  <td className="px-4 py-4 text-sm text-bone-muted">
                    {row.monthly}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-bone-muted">
          Want to try a single session first? Book a Single posing session for
          ₹499 above.
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-20">
        <h2 className="font-poster mb-6 text-3xl text-bone sm:text-4xl">
          Frequently asked questions
        </h2>
        <FaqAccordion items={FAQS} />
      </section>

      <div className="mt-16 border-t border-rule pt-10">
        <p className="text-sm text-bone-muted">
          Not sure which option fits you? Ask directly before deciding.
        </p>
        <PlanWhatsAppLink
          href={getWhatsAppUrl(
            "Hi Abhinav, help me choose the right plan or posing coaching option."
          )}
          className="mt-4 inline-block border-b border-bone pb-1 text-sm font-medium text-bone transition-colors hover:border-rust hover:text-rust"
        >
          Message Abhinav on WhatsApp
        </PlanWhatsAppLink>
      </div>
    </div>
  );
}
