import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { fill } from "@/components/ui/text";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";

/**
 * On white, kept low: on the left the heading and the average rating (a large figure beside the stars), with the
 * arrows under them; on the right the reviews as a row of stone cards that slides sideways (TestimonialsCarousel).
 * Phones and tablets: the heading and rating, the cards, then the arrows.
 */
export const TestimonialsSection = ({ data }: { data?: TestimonialsData }) => {
  if (!data) return null;
  const rating = data.rating.toFixed(1);

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace} ${sidePadding}`}>
      <TestimonialsCarousel data={data}>
        <SectionTitle data={data} />
        <p data-reveal className="mt-6 flex items-center gap-4 lg:mt-[2.6rem] lg:gap-[1.6rem]">
          <span className="font-display text-[2.6rem] font-bold leading-none text-[var(--color-ink)] [font-stretch:112%] lg:text-[4.6rem]">{rating}</span>
          <span className="border-l border-[var(--color-border-strong)] pl-4 lg:border-l-[0.0625rem] lg:pl-[1.6rem]">
            <span className="flex gap-0.5 text-[var(--color-terracotta)] lg:gap-[0.3rem]" role="img" aria-label={fill(data.ratingLabel, { stars: rating })}>
              {Array.from({ length: Math.round(data.rating) }, (_, n) => (
                <Icon key={n} name="FaStar" className="size-4 lg:size-[1.3rem]" />
              ))}
            </span>
            <span className="mt-1.5 block font-sans text-[0.85rem] font-semibold text-[var(--color-text-soft)] lg:mt-[0.5rem] lg:text-[1.15rem]">{data.ratingText}</span>
          </span>
        </p>
      </TestimonialsCarousel>
    </section>
  );
};
