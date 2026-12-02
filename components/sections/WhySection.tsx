import Image from "next/image";
import type { WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";

/**
 * On warm stone: on the left the heading and the four reasons as compact white cards, two by two (terracotta icon beside the name,
 * then a short line; on hover a card turns slate). On the right an aerial photo of earthworks on a site, exactly as
 * tall as the heading and the cards, with the slate "10-Year warranty" card reaching out over its bottom-left edge.
 * Phones: the heading, the photo, then the cards one per row; tablets: the cards two per row.
 */
export const WhySection = ({ data }: { data?: WhyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-stone)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`grid gap-10 sm:gap-12 lg:grid-cols-[1fr_36rem] lg:gap-x-[6rem] lg:gap-y-[2.8rem] ${sidePadding}`}>
        <SectionTitle data={data} className="lg:col-start-1 lg:row-start-1" />

        <div data-reveal className="relative mx-auto mb-6 w-full max-w-[44rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mb-0 lg:max-w-none">
          <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[16/9] lg:aspect-auto lg:h-full">
            <Image src={data.image} alt={data.imageAlt} fill quality={90} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44rem, 92vw" className="object-cover" />
          </div>
          <p className="absolute -bottom-6 left-4 flex items-center gap-3 bg-[var(--color-slate)] px-4 py-3 text-[var(--color-white)] shadow-[0_1.6rem_3rem_-1.6rem_var(--color-shadow-strong)] sm:left-6 lg:bottom-[2.4rem] lg:-left-[3rem] lg:gap-[1.2rem] lg:px-[1.8rem] lg:py-[1.4rem]">
            <span className="grid size-10 shrink-0 place-items-center bg-[var(--color-terracotta)] lg:size-[3.6rem]">
              <Icon name={data.badge.icon} className="size-6 lg:size-[2rem]" strokeWidth={1.6} />
            </span>
            <span>
              <span className="block font-display text-[1.3rem] font-bold leading-none [font-stretch:112%] lg:text-[2rem]">{data.badge.value}</span>
              <span className="mt-1 block font-sans text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--color-white-75)] lg:mt-[0.5rem] lg:text-[1rem]">{data.badge.label}</span>
            </span>
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:col-start-1 lg:row-start-2 lg:gap-[1.6rem]">
          {data.items.map((item, index) => (
            <li
              key={item.id}
              data-reveal
              data-reveal-delay={(index % 2) * 90}
              className="group border border-[var(--color-border)] bg-[var(--color-white)] p-5 transition-colors duration-300 hover:border-[var(--color-slate)] hover:bg-[var(--color-slate)] sm:p-6 lg:border-[0.0625rem] lg:px-[2.2rem] lg:py-[2rem]"
            >
              <div className="flex items-center gap-3 lg:gap-[1.2rem]">
                <span className="grid size-10 shrink-0 place-items-center bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta)] transition-colors duration-300 group-hover:bg-[var(--color-terracotta)] group-hover:text-[var(--color-white)] lg:size-[3.6rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[1.9rem]" strokeWidth={1.6} />
                </span>
                <h3 className="font-display text-[1.1rem] font-semibold leading-tight text-[var(--color-ink)] transition-colors duration-300 [font-stretch:110%] group-hover:text-[var(--color-white)] lg:text-[1.6rem]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 font-sans text-[0.92rem] leading-[1.65] text-[var(--color-text-soft)] transition-colors duration-300 group-hover:text-[var(--color-white-75)] lg:mt-[1rem] lg:text-[1.2rem] lg:leading-[1.9rem]">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
