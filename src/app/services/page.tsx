import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { PricingCard } from "@/components/PricingCard";
import { COMPARISON_ROWS, FAQS, PLANS, getWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Services and Pricing",
  description:
    "30-Day Customized Plan (₹999) and Monthly Personal Guidance (₹1,799/month) by Abhinav Joshi. Compare plans and read frequently asked questions.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
          Services
        </p>
        <h1 className="font-poster mt-3 text-5xl leading-[0.95] text-bone sm:text-7xl">
          Two clear plans.
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-bone-muted">
          Choose the option that matches how much support you want. Every button
          opens WhatsApp with your chosen plan pre-filled.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {PLANS.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </div>

      {/* Comparison Table */}
      <section className="mt-20">
        <h2 className="font-poster text-3xl text-bone sm:text-4xl">
          Plan comparison
        </h2>
        <div className="mt-6 overflow-x-auto border border-rule">
          <table className="w-full min-w-[540px] border-collapse text-left">
            <thead>
              <tr className="border-b border-rule bg-charcoal-panel">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-bone-muted">
                  Included
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-bone">
                  30-Day Plan (₹999)
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-rust">
                  Monthly Guidance (₹1,799)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="bg-charcoal">
                  <td className="px-6 py-4 text-sm text-bone">{row.feature}</td>
                  <td className="px-6 py-4 text-sm text-bone-muted">
                    {row.thirtyDay}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-bone">
                    {row.monthly}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
          Not sure which plan fits you? Ask directly before deciding.
        </p>
        <a
          href={getWhatsAppUrl(
            "Hi Abhinav, help me choose between the 30-Day Customized Plan (₹999) and Monthly Personal Guidance (₹1,799/month)."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block border-b border-bone pb-1 text-sm font-medium text-bone transition-colors hover:border-rust hover:text-rust"
        >
          Message Abhinav on WhatsApp
        </a>
      </div>
    </div>
  );
}
