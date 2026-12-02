import Image from "next/image";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { sectionSpaceBottom, sidePadding } from "@/components/ui/sectionSpace";
import { buttonArrow, buttonClass, buttonSize, outlineButtonClass } from "@/components/ui/buttonStyles";

/**
 * The dusk photo of a finished house across the full width, under a slate shade that is strongest on the left and at
 * the bottom (behind the text) and the transparent header. Thin light column lines run down the photo like a
 * structural grid. On the left the label, the wide three-line title (the middle line in terracotta), the text and two
 * buttons; along the bottom the three figures, split by thin lines.
 * Phones and tablets: the same, stacked, under a stronger shade (the text covers the whole photo), with the figures
 * in three columns under the buttons; each figure's label is two short lines, so the three end level.
 */
export const HeroSection = ({ data }: { data?: HeroData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className="relative isolate flex flex-col overflow-hidden bg-[var(--color-slate)] lg:min-h-[64rem]">
      <Image src={data.image} alt={data.imageAlt} fill preload quality={90} sizes="100vw" className="-z-20 object-cover object-[60%_50%]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-hero-shade),transparent_60%),linear-gradient(to_right,var(--color-hero-shade),var(--color-hero-shade-soft)_75%)] max-lg:bg-[linear-gradient(to_top,var(--color-hero-shade),var(--color-hero-shade-mid))]"
      />
      {/* the column grid: thin lines down the photo, lined up with the content's edges and thirds */}
      <div aria-hidden="true" className={`absolute inset-0 -z-10 hidden justify-between lg:flex ${sidePadding}`}>
        {Array.from({ length: 4 }, (_, n) => (
          <span key={n} className="w-[0.0625rem] bg-[var(--color-white-8)]" />
        ))}
      </div>

      <div className={`flex flex-1 flex-col justify-center pb-10 pt-[7.5rem] sm:pb-14 sm:pt-[9.5rem] lg:pb-[5rem] lg:pt-[12rem] ${sidePadding}`}>
        <div data-reveal className="max-w-[40rem] lg:max-w-[78rem]">
          <SectionLabel label={data.label} tone="dark" className="max-sm:gap-2 max-sm:text-[0.6rem] max-sm:tracking-[0.12em]" />
          <h1 className="mt-5 font-display text-[length:min(2.6rem,calc((100vw-2rem)/9.6))] font-bold uppercase leading-[1.04] tracking-[-0.01em] text-[var(--color-white)] [font-stretch:112%] sm:text-[3.6rem] lg:mt-[2.2rem] lg:text-[6.6rem] lg:leading-[6.8rem]">
            <span className="block">{data.titleTop}</span>
            <span className="block text-[var(--color-terracotta-light)]">{data.titleAccent}</span>
            <span className="block">{data.titleEnd}</span>
          </h1>
          <p className="mt-5 max-w-[34rem] font-sans text-[0.98rem] leading-[1.7] text-[var(--color-white-90)] sm:text-[1.08rem] lg:mt-[2.2rem] lg:max-w-[54rem] lg:text-[1.5rem] lg:leading-[2.5rem]">
            {data.description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3 lg:mt-[3rem] lg:gap-[1.2rem]">
            <a href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} max-[389px]:w-full`}>
              {data.primaryButton.text}
              <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.5rem]`} strokeWidth={2} />
            </a>
            <a href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize} max-[389px]:w-full`}>
              {data.secondaryButton.text}
            </a>
          </div>
        </div>
      </div>

      {/* the figures along the bottom, over the darkest part of the shade */}
      <div className={`${sectionSpaceBottom} ${sidePadding}`}>
        <dl data-reveal className="grid grid-cols-3 border-t border-[var(--color-white-15)] lg:border-t-[0.0625rem]">
          {data.stats.map((stat) => (
            <div key={stat.id} className="flex flex-col gap-1 border-l border-[var(--color-white-15)] pl-3 pt-5 first:border-l-0 first:pl-0 sm:pl-6 sm:pt-6 lg:flex-row lg:items-center lg:gap-[1.6rem] lg:border-l-[0.0625rem] lg:pl-[3rem] lg:pt-[2.6rem]">
              <dt className="order-2 font-sans text-[0.72rem] font-semibold uppercase leading-snug tracking-[0.06em] text-[var(--color-white-75)] sm:text-[0.8rem] sm:tracking-[0.1em] lg:max-w-[12rem] lg:text-[1.05rem] lg:tracking-[0.16em]">
                {stat.label}
              </dt>
              <dd className="order-1 font-display text-[1.7rem] font-bold leading-none text-[var(--color-white)] [font-stretch:112%] sm:text-[2.3rem] lg:text-[4.4rem]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
