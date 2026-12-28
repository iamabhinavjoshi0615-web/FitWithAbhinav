import Image from "next/image";

export function DumbbellFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden items-start justify-end overflow-hidden pt-20 md:flex"
    >
      <div className="relative mr-6 w-[220px] opacity-90 lg:mr-12 lg:w-[270px]">
        <Image
          src="/images/dumbbell-fallback.svg"
          alt=""
          width={640}
          height={360}
          className="h-auto w-full -rotate-12 select-none"
        />
      </div>
    </div>
  );
}
