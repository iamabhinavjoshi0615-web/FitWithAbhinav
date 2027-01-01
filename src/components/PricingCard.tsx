import { PlanWhatsAppLink } from "@/components/PlanWhatsAppLink";
import { getWhatsAppUrl, type Plan } from "@/data/site";

export function PricingCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={`flex h-full flex-col border p-7 sm:p-10 ${
        plan.recommended
          ? "border-rust bg-charcoal-panel"
          : "border-rule bg-charcoal"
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

      <h2 className="font-poster mt-6 text-3xl leading-tight text-bone sm:text-4xl">
        {plan.name}
      </h2>

      <div className="mt-4 flex items-baseline gap-2 border-b border-rule pb-6">
        <span className="font-poster text-5xl text-bone sm:text-6xl">
          {plan.price}
        </span>
        <span className="text-xs uppercase tracking-[0.14em] text-bone-muted">
          {plan.billing}
        </span>
      </div>

      <p className="mt-5 text-sm leading-relaxed text-bone-muted">
        {plan.summary}
      </p>

      <ul className="mt-6 flex-1 space-y-3 text-sm text-bone sm:text-base">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <span className="mt-2.5 h-1 w-3 shrink-0 bg-rust" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <PlanWhatsAppLink
        href={getWhatsAppUrl(plan.whatsappMessage)}
        planName={`${plan.name} · ${plan.price}`}
        className={`mt-9 block px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.16em] transition-colors sm:text-sm ${
          plan.recommended
            ? "bg-rust text-bone hover:bg-rust-dark"
            : "border border-bone text-bone hover:border-rust hover:bg-rust"
        }`}
      >
        {plan.ctaLabel}
      </PlanWhatsAppLink>
    </article>
  );
}
