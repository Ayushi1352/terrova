import type { ServicesData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { ServicesTabs } from "@/components/sections/ServicesTabs";

/**
 * On warm stone: the heading on the left with the text on the right (from 1024px up), then the services as tabs
 * (ServicesTabs): the list of services on the left, the chosen one's photo, text and what it includes on the right.
 * Phones and tablets: the tabs as a row that scrolls sideways, the chosen service under it.
 */
export const ServicesSection = ({ data }: { data?: ServicesData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-stone)] ${scrollMargin} ${sectionSpace}`}>
      <div className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-[8rem] ${sidePadding}`}>
        <SectionTitle data={data} hideDescription />
        <p data-reveal className="font-sans text-base leading-[1.7] text-[var(--color-text-soft)] sm:text-[1.05rem] lg:max-w-[46rem] lg:pb-[0.6rem] lg:text-[1.4rem] lg:leading-[2.3rem]">
          {data.description}
        </p>
      </div>

      <ServicesTabs data={data} />
    </section>
  );
};
