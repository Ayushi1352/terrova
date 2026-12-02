import type { ProjectsData } from "@/types/templates.types";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { ProjectsFilter } from "@/components/sections/ProjectsFilter";

/**
 * On white: the heading (its title on one line from 1024px up) and text, a row of filters by type under it, then the
 * projects (ProjectsFilter). The filters are "All Projects" and one per category found in the projects, each with its
 * count. The cards are photos with the category on a white tag and the name, place, year and size on a dark fade.
 */
export const ProjectsSection = ({ data }: { data?: ProjectsData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace} ${sidePadding}`}>
      <ProjectsFilter data={data}>
        <SectionTitle data={data} inline />
      </ProjectsFilter>
    </section>
  );
};
