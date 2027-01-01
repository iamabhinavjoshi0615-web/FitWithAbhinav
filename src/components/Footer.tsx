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
            <ul className="mt-5 flex items-center gap-3">
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp: ${SITE.phoneDisplay}`}
                  title={`WhatsApp: ${SITE.phoneDisplay}`}
                  className="flex h-11 w-11 items-center justify-center border border-rule text-bone transition-colors hover:border-rust hover:text-rust"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    <path d="M9.5 9.2c.2.9.9 2.2 2 3.3s2.4 1.8 3.3 2c.4.1.9-.1 1.1-.4l.4-.6c.2-.3.1-.7-.2-.9l-1.3-.8c-.3-.2-.7-.1-.9.2l-.3.4c-.9-.4-1.8-1.3-2.2-2.2l.4-.3c.3-.2.4-.6.2-.9l-.8-1.3c-.2-.3-.6-.4-.9-.2l-.6.4c-.3.2-.5.7-.4 1.1z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  aria-label={`Email: ${SITE.email}`}
                  title={SITE.email}
                  className="flex h-11 w-11 items-center justify-center border border-rule text-bone transition-colors hover:border-rust hover:text-rust"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram: ${SITE.instagramHandle}`}
                  title={`Instagram: ${SITE.instagramHandle}`}
                  className="flex h-11 w-11 items-center justify-center border border-rule text-bone transition-colors hover:border-rust hover:text-rust"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-rule pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-bone-muted">
            {SITE.disclaimer}{" "}
            <Link
              href="/disclaimer"
              className="border-b border-bone-muted/50 text-bone transition-colors hover:border-rust hover:text-rust"
            >
              Read full disclaimer
            </Link>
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
