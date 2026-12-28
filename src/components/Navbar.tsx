"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE, getWhatsAppUrl } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [overHero, setOverHero] = useState(pathname === "/");
  const open = openPath === pathname;

  useEffect(() => {
    if (pathname !== "/") {
      const frame = requestAnimationFrame(() => setOverHero(false));
      return () => cancelAnimationFrame(frame);
    }

    const update = () => {
      const hero = document.getElementById("hero");
      if (!hero) {
        setOverHero(false);
        return;
      }
      const rect = hero.getBoundingClientRect();
      // Stay white while hero sits beneath the 64px header
      setOverHero(rect.bottom > 64);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  const isLight = pathname === "/" && overHero;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-200 ${
        isLight
          ? "border-[#E5E2DC] bg-[#FFFFFF] text-charcoal"
          : "border-rule bg-charcoal text-bone"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className={`font-poster text-xl tracking-[0.04em] transition-colors hover:text-rust sm:text-2xl ${
            isLight ? "text-charcoal" : "text-bone"
          }`}
          aria-label={`${SITE.name} home`}
        >
          FitWithAbhinav
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b-2 py-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? isLight
                      ? "border-rust text-charcoal"
                      : "border-rust text-bone"
                    : isLight
                      ? "border-transparent text-[#57524B] hover:text-charcoal"
                      : "border-transparent text-bone-muted hover:text-bone"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={getWhatsAppUrl(
              "Hi Abhinav, I want to ask about online fitness coaching."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-rust hover:bg-rust hover:text-bone ${
              isLight ? "border-charcoal text-charcoal" : "border-bone text-bone"
            }`}
          >
            WhatsApp
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setOpenPath(open ? null : pathname)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-rust md:hidden ${
            isLight ? "border-[#D4CFC7] text-charcoal" : "border-rule text-bone"
          }`}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          id="mobile-menu"
          className={`border-t px-5 py-6 md:hidden ${
            isLight
              ? "border-[#E5E2DC] bg-[#FFFFFF] text-charcoal"
              : "border-rule bg-charcoal-deep text-bone"
          }`}
        >
          <nav
            className={`flex flex-col divide-y ${
              isLight ? "divide-[#E5E2DC]" : "divide-rule"
            }`}
            aria-label="Mobile"
          >
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpenPath(null)}
                  className={`flex items-center justify-between py-4 text-sm font-semibold uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? "text-rust"
                      : isLight
                        ? "text-charcoal hover:text-rust"
                        : "text-bone hover:text-rust"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="text-[11px] tracking-[0.16em]">Active</span>
                  )}
                </Link>
              );
            })}
            <a
              href={getWhatsAppUrl(
                "Hi Abhinav, I want to ask about online fitness coaching."
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpenPath(null)}
              className="mt-5 block bg-rust px-5 py-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-bone transition-colors hover:bg-rust-dark"
            >
              Message Abhinav on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
