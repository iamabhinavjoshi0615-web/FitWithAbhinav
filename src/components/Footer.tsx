import Link from "next/link";
import { NAV_LINKS, SITE, getWhatsAppUrl } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative z-20 border-t border-rule bg-charcoal-deep">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-poster text-3xl tracking-[0.04em] text-bone transition-colors hover:text-rust"
            >
              FitWithAbhinav
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone-muted">
              Online fitness coaching by {SITE.coachName}. Straightforward
              workouts and practical Indian diets for fat loss, muscle gain, and
              general fitness.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-rust">
              Pages
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="border-b border-transparent pb-0.5 text-sm text-bone-muted transition-colors hover:border-bone hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-rust">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-bone/40 pb-0.5 text-bone transition-colors hover:border-rust hover:text-rust"
                >
                  WhatsApp: {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="border-b border-bone/40 pb-0.5 text-bone transition-colors hover:border-rust hover:text-rust"
                >
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-bone/40 pb-0.5 text-bone transition-colors hover:border-rust hover:text-rust"
                >
                  Instagram: {SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-rule pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-bone-muted">
            {SITE.disclaimer}
          </p>
          <div className="mt-5 flex flex-col justify-between gap-2 text-xs text-bone-muted/80 sm:flex-row">
            <p>© 2026 {SITE.name}. All rights reserved.</p>
            <p>Coach: {SITE.coachName} / India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
