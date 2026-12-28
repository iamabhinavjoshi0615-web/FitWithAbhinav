import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-24 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rust">
        Error 404
      </p>
      <h1 className="font-poster mt-4 text-6xl leading-[0.95] text-bone sm:text-8xl">
        Page not found.
      </h1>
      <p className="mt-6 max-w-lg text-base leading-relaxed text-bone-muted">
        The page you opened does not exist or has been moved. Go back to the
        home page or view the coaching plans directly.
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-6">
        <Link
          href="/"
          className="inline-block bg-rust px-7 py-4 text-sm font-semibold uppercase tracking-wider text-bone transition-colors hover:bg-rust-dark"
        >
          Back to home
        </Link>
        <Link
          href="/services"
          className="border-b border-bone pb-1 text-sm font-medium text-bone transition-colors hover:border-rust hover:text-rust"
        >
          See plans from ₹999
        </Link>
      </div>
    </section>
  );
}
