import Image from "next/image";
import type { CompanyData } from "@/types/templates.types";

/**
 * The Terrova logo image (templates.json → company.logo): the terracotta slab on a white column beside TERROVA and
 * DESIGN & BUILD, light on transparent, so it sits on the dark header and footer. It is sized in em, so its size follows
 * the font size set by `className`.
 */
export const Logo = ({ company, className }: { company: CompanyData; className: string }) => (
  <Image src={company.logo} alt={company.logoAlt} width={company.logoWidth} height={company.logoHeight} quality={90} className={`block h-[1.815em] w-auto ${className}`} />
);
