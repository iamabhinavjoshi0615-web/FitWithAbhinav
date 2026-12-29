import type { Metadata } from "next";
import { LEARN_ARTICLES, LEARN_NOTE } from "@/data/site";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Short evidence-based notes on muscle growth, training, fat loss, health, and posing.",
};

export default function LearnPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
      <header className="border-b border-rule pb-10 sm:pb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
          Learn
        </p>
        <h1 className="font-poster mt-3 text-5xl leading-[0.95] text-bone sm:text-7xl">
          Learn
        </h1>
      </header>

      <div className="divide-y divide-rule border-b border-rule">
        {LEARN_ARTICLES.map((article) => (
          <article
            key={article.number}
            className="grid gap-5 py-12 sm:py-16 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-2">
              <span className="font-poster block text-5xl leading-none text-rust sm:text-6xl">
                {article.number}
              </span>
            </div>

            <div className="md:col-span-10">
              <h2 className="font-poster text-3xl leading-[1.02] text-bone sm:text-4xl">
                {article.title}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-bone-muted sm:text-lg sm:leading-[1.7]">
                {article.body}
              </p>
              <p className="mt-6 text-xs tracking-[0.06em] text-bone-muted/90">
                <span className="mr-2 font-semibold uppercase tracking-[0.14em] text-bone">
                  Source:
                </span>
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all border-b border-rule pb-0.5 text-bone-muted transition-colors hover:border-rust hover:text-rust"
                >
                  {article.sourceUrl}
                </a>
              </p>
            </div>
          </article>
        ))}
      </div>

      <p className="mt-10 border-l-2 border-rust pl-4 text-sm text-bone-muted">
        {LEARN_NOTE}
      </p>
    </div>
  );
}
