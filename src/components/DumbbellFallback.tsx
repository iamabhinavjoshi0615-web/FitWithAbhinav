import Image from "next/image";

export function DumbbellFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 flex h-screen w-screen items-center justify-center overflow-hidden opacity-35"
    >
      <div className="w-[90vw] md:w-[70vw]">
        <Image
          src="/images/dumbbell-fallback.svg"
          alt=""
          width={640}
          height={260}
          priority
          className="h-auto w-full -rotate-12 select-none"
        />
      </div>
    </div>
  );
}
