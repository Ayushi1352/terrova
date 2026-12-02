import Image from "next/image";
import type { AboutData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";

/**
 * On white: on the left the photo of a finished house over a stone block that peeks out at its bottom left, the
 * smaller photo of plans being drawn overlapping its bottom-right corner in a thick white frame, and the terracotta
 * "18+ years" block on its top-left corner. On the right the label, title and text, the four promises as a checklist
 * (two columns) and a button. From 1024px up the photos are exactly as tall as the text beside them (the small photo
 * ends level with the button).
 * Phones and tablets: the text, then the photos.
 */
export const AboutSection = ({ data }: { data?: AboutData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`mx-auto grid max-w-[44rem] gap-16 sm:gap-20 lg:max-w-none lg:grid-cols-[52rem_1fr] lg:gap-[7rem] ${sidePadding}`}>
        <div data-reveal className="relative order-2 mb-6 mr-2 sm:mb-10 lg:order-1 lg:mb-0 lg:mr-0 lg:pb-[5rem]">
          <span aria-hidden="true" className="absolute -bottom-4 -left-4 h-[70%] w-[60%] bg-[var(--color-bg-stone)] sm:-bottom-6 sm:-left-6 lg:bottom-[2rem] lg:-left-[3rem]" />
          <div className="relative aspect-[5/4] w-[88%] overflow-hidden lg:aspect-auto lg:h-full lg:w-[44rem]">
            <Image src={data.primaryImage} alt={data.primaryImageAlt} fill quality={90} sizes="(min-width: 1024px) 37vw, (min-width: 640px) 39rem, 82vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 right-0 aspect-[4/3] w-[50%] overflow-hidden border-4 border-[var(--color-white)] shadow-[0_2rem_3.6rem_-2rem_var(--color-shadow-strong)] sm:-bottom-10 sm:border-[0.5rem] lg:bottom-0 lg:w-[26rem] lg:border-[0.8rem]">
            <Image src={data.secondaryImage} alt={data.secondaryImageAlt} fill quality={90} sizes="(min-width: 1024px) 22vw, (min-width: 640px) 22rem, 46vw" className="object-cover" />
          </div>
          <p className="absolute left-0 top-0 flex flex-col bg-[var(--color-terracotta)] px-3 py-2.5 text-[var(--color-white)] sm:px-6 sm:py-5 lg:px-[2.6rem] lg:py-[2.4rem]">
            <span className="font-display text-[1.45rem] font-bold leading-none [font-stretch:112%] sm:text-[2.6rem] lg:text-[4.6rem]">{data.badge.value}</span>
            <span className="mt-1 whitespace-pre-line font-sans text-[0.58rem] font-bold uppercase leading-snug tracking-[0.08em] sm:mt-1.5 sm:text-[0.8rem] sm:tracking-[0.1em] lg:mt-[0.9rem] lg:text-[1.05rem]">{data.badge.label}</span>
          </p>
        </div>

        <div className="order-1 lg:order-2">
          <SectionTitle data={data} />
          <ul data-reveal className="mt-8 grid gap-3.5 border-t border-[var(--color-border)] pt-7 sm:grid-cols-2 sm:gap-x-6 lg:mt-[2.8rem] lg:gap-x-[2.4rem] lg:gap-y-[1.4rem] lg:border-t-[0.0625rem] lg:pt-[2.8rem]">
            {data.points.map((point) => (
              <li key={point} className="flex items-start gap-3 font-sans text-[0.95rem] font-semibold leading-snug text-[var(--color-ink)] lg:gap-[1rem] lg:text-[1.3rem]">
                <span className="grid size-6 shrink-0 place-items-center bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-deep)] lg:size-[2rem]">
                  <Icon name="TbCheck" className="size-4 lg:size-[1.3rem]" strokeWidth={2.6} />
                </span>
                {point}
              </li>
            ))}
          </ul>
          <a data-reveal href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-9 lg:mt-[3.2rem]`}>
            {data.buttonText}
            <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.5rem]`} strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  );
};
