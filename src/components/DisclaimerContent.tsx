import {
  DISCLAIMER_CLOSING,
  DISCLAIMER_IMPORTANT_NOTE,
  DISCLAIMER_INTRO,
  DISCLAIMER_SECTIONS,
} from "@/data/disclaimer";

export function DisclaimerContent({
  variant = "modal",
}: {
  variant?: "modal" | "page" | "paper";
}) {
  const isPage = variant === "page";
  const isPaper = variant === "paper";

  return (
    <div className={isPage ? "space-y-8" : "space-y-5"}>
      <p
        className={
          isPage
            ? "text-base leading-relaxed text-bone sm:text-lg sm:leading-[1.7]"
            : isPaper
              ? "text-sm leading-relaxed text-charcoal"
              : "text-sm leading-relaxed text-bone"
        }
      >
        {DISCLAIMER_INTRO}
      </p>

      <div
        className={
          isPaper
            ? "divide-y divide-[#cfc8bc] border-y border-[#cfc8bc]"
            : "divide-y divide-rule border-y border-rule"
        }
      >
        {DISCLAIMER_SECTIONS.map((section) => (
          <section
            key={section.heading}
            className={isPage ? "py-7 sm:py-8" : "py-4"}
          >
            <h2
              className={
                isPage
                  ? "font-poster text-2xl leading-tight text-bone sm:text-3xl"
                  : "text-xs font-semibold uppercase tracking-[0.14em] text-rust"
              }
            >
              {section.heading}
            </h2>
            <p
              className={
                isPage
                  ? "mt-3 text-base leading-relaxed text-bone-muted sm:leading-[1.7]"
                  : isPaper
                    ? "mt-2 text-sm leading-relaxed text-[#4f4a43]"
                    : "mt-2 text-sm leading-relaxed text-bone-muted"
              }
            >
              {section.body}
            </p>
            {section.items && (
              <ul
                className={
                  isPage
                    ? "mt-4 space-y-2 text-base text-bone-muted"
                    : isPaper
                      ? "mt-2.5 space-y-1.5 text-sm text-[#4f4a43]"
                      : "mt-2.5 space-y-1.5 text-sm text-bone-muted"
                }
              >
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      className={
                        isPage
                          ? "mt-2.5 h-1 w-3 shrink-0 bg-rust"
                          : "mt-2 h-1 w-2.5 shrink-0 bg-rust"
                      }
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <section
        className={`border-l-2 border-rust ${
          isPage
            ? "bg-charcoal-panel p-6 sm:p-8"
            : isPaper
              ? "bg-[#e3ddd2] px-4 py-3.5"
              : "bg-charcoal-panel px-4 py-3.5"
        }`}
      >
        <h2
          className={
            isPage
              ? "font-poster text-2xl text-bone sm:text-3xl"
              : "text-xs font-semibold uppercase tracking-[0.14em] text-rust"
          }
        >
          {DISCLAIMER_IMPORTANT_NOTE.heading}
        </h2>
        <p
          className={
            isPage
              ? "mt-3 text-base leading-relaxed text-bone-muted sm:leading-[1.7]"
              : isPaper
                ? "mt-2 text-sm leading-relaxed text-[#4f4a43]"
                : "mt-2 text-sm leading-relaxed text-bone-muted"
          }
        >
          {DISCLAIMER_IMPORTANT_NOTE.body}
        </p>
      </section>

      <p
        className={
          isPage
            ? "text-base font-medium text-bone sm:text-lg"
            : isPaper
              ? "text-sm font-medium text-charcoal"
              : "text-sm font-medium text-bone"
        }
      >
        {DISCLAIMER_CLOSING}
      </p>
    </div>
  );
}
