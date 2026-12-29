import Image from "next/image";
import type { Transformation } from "@/data/site";

export function TransformationSideBySide({ item }: { item: Transformation }) {
  return (
    <article className="flex flex-col border border-rule bg-charcoal-panel">
      <div className="grid grid-cols-1 gap-px bg-rule min-[360px]:grid-cols-2">
        <div className="flex flex-col bg-charcoal-deep">
          <div className="border-b border-rule bg-charcoal px-3 py-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bone">
              Before
            </span>
          </div>
          <div className="relative aspect-square w-full overflow-hidden">
            <Image
              src={item.beforeImage}
              alt={`${item.title} — before`}
              fill
              sizes="(max-width: 359px) 100vw, (max-width: 768px) 50vw, 336px"
              className="object-cover object-center"
            />
          </div>
        </div>

        <div className="flex flex-col bg-charcoal-deep">
          <div className="border-b border-rule bg-green-700 px-3 py-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-bone">
              After
            </span>
          </div>
          <div className="relative aspect-square w-full overflow-hidden">
            <Image
              src={item.afterImage}
              alt={`${item.title} — after`}
              fill
              sizes="(max-width: 359px) 100vw, (max-width: 768px) 50vw, 336px"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-rule p-5 sm:p-6">
        <h2 className="font-poster text-2xl leading-tight text-bone sm:text-3xl">
          {item.title}
        </h2>
      </div>
    </article>
  );
}
