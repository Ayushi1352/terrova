import rawData from "@/data/templates.json";
import type { TerrovaTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WhySection } from "@/components/sections/WhySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";

const templateData: TerrovaTemplateData = rawData;
const sectionData = templateData.categories.Construction.sections;
const commonData = templateData.common;

/*
  One landing page. Each section's id (templates.json) matches the menu and footer links ("#about" → id="about");
  the "Contact Us" button and every "start a project" button lead to the contact form (#contact).
*/
export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.ConstructionHero1} />
      <AboutSection data={sectionData.About?.variants?.ConstructionAbout1} />
      <ServicesSection data={sectionData.Services?.variants?.ConstructionServices1} />
      <ProjectsSection data={sectionData.Projects?.variants?.ConstructionProjects1} />
      <WhySection data={sectionData.Why?.variants?.ConstructionWhy1} />
      <TestimonialsSection data={sectionData.Testimonials?.variants?.ConstructionTestimonials1} />
      <ContactSection
        data={sectionData.Contact?.variants?.ConstructionContact1}
        form={sectionData.EnquiryForm?.variants?.ConstructionEnquiryForm1}
        company={commonData.company}
      />
    </main>
  );
}
