/**
 * Space of a section above and below its content: phones 40px · tablets 56px · from 1024px up 4.6rem (on the 1920px
 * canvas: 74px, so 55px at 1440px and 39px at 1024px). Two sections meet with both spaces between them, so the gap
 * between their contents is twice this everywhere.
 */
export const sectionSpace = "py-10 sm:py-14 lg:py-[4.6rem]";

/** The same space under the hero's figures, so Hero → About is the same gap as between all other sections */
export const sectionSpaceBottom = "pb-10 sm:pb-14 lg:pb-[4.6rem]";

/** The fixed header's compact height, so a menu link scrolls its section to just below the header */
export const scrollMargin = "scroll-mt-[4.25rem] lg:scroll-mt-[6rem]";

/** Side space of the content: phones and tablets, and from 1024px up the canvas' 7.5rem margins */
export const sidePadding = "px-4 sm:px-6 md:px-8 lg:px-[7.5rem]";
