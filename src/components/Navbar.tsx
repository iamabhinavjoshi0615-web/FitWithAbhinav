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

  // Lock background scroll and allow Escape to close when mobile menu is open
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const isLight = pathname === "/" && overHero && !open;

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md backdrop-saturate-150 transition-colors duration-300 ${
          open
            ? "border-transparent bg-charcoal/90 text-bone"
            : isLight
              ? "border-charcoal/10 bg-white/65 text-charcoal"
              : "border-bone/12 bg-charcoal/72 text-bone"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            href="/"
            onClick={() => setOpenPath(null)}
            className={`font-poster shrink-0 whitespace-nowrap text-xl tracking-[0.04em] transition-colors hover:text-rust sm:text-2xl ${
              isLight ? "text-charcoal" : "text-bone"
            }`}
            aria-label={`${SITE.name} home`}
          >
            FitWithAbhinav
          </Link>

          {/* Desktop navigation */}
          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-8"
            aria-label="Primary"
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
                  className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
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
              className={`shrink-0 whitespace-nowrap border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors hover:border-rust hover:bg-rust hover:text-bone ${
                isLight ? "border-charcoal text-charcoal" : "border-bone text-bone"
              }`}
            >
              WhatsApp
            </a>
          </nav>

          {/* Minimalist two-bar mobile/tablet menu trigger that morphs into an X */}
          <button
            type="button"
            onClick={() => setOpenPath(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative flex h-10 w-10 shrink-0 items-center justify-center lg:hidden"
          >
            <span className="relative h-3 w-6">
              <span
                className={`absolute left-0 top-0 block h-[1.5px] w-6 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                  isLight ? "bg-charcoal" : "bg-bone"
                } ${open ? "translate-y-[5.25px] rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 block h-[1.5px] w-6 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                  isLight ? "bg-charcoal" : "bg-bone"
                } ${open ? "-translate-y-[5.25px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen minimal mobile menu overlay */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        data-lenis-prevent
        className={`fixed inset-0 z-40 flex flex-col items-center overflow-x-hidden overflow-y-auto overscroll-contain bg-charcoal/88 backdrop-blur-xl px-6 pt-28 pb-12 transition-[opacity,visibility] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
          open
            ? "visible opacity-100 pointer-events-auto"
            : "invisible opacity-0 pointer-events-none"
        }`}
      >
        <nav
          className="flex flex-col items-center gap-6"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((link, index) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpenPath(null)}
                tabIndex={open ? 0 : -1}
                style={{
                  transitionDelay: open ? `${120 + index * 50}ms` : "0ms",
                }}
                className={`text-[2rem] leading-[1.2] font-normal tracking-[0.01em] transition-[opacity,transform,color] duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2.5 opacity-0"
                } ${
                  active
                    ? "text-rust"
                    : "text-bone hover:text-rust"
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
            onClick={() => setOpenPath(null)}
            tabIndex={open ? 0 : -1}
            style={{
              transitionDelay: open ? `${120 + NAV_LINKS.length * 50}ms` : "0ms",
            }}
            className={`mt-6 border-b border-rust/80 pb-1 text-base font-normal tracking-[0.04em] text-bone/85 transition-[opacity,transform,color] duration-300 ease-out hover:text-rust motion-reduce:transition-none motion-reduce:transform-none ${
              open ? "translate-y-0 opacity-100" : "translate-y-2.5 opacity-0"
            }`}
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </>
  );
}
