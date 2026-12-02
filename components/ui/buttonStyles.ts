/** Shared shape of the buttons (square corners, like a cut slab): height, padding and text size */
export const buttonSize = "h-12 gap-2.5 px-6 text-[0.92rem] lg:h-[4.4rem] lg:gap-[0.9rem] lg:px-[2.4rem] lg:text-[1.3rem]";

/**
 * Terracotta button with white text ("Get a Free Quote", the header's "Contact Us", the form button): on hover a deeper
 * terracotta slides in from the left
 */
export const buttonClass =
  "group relative isolate inline-flex items-center justify-center overflow-hidden whitespace-nowrap bg-[var(--color-terracotta)] font-sans font-bold uppercase tracking-[0.08em] text-[var(--color-white)] shadow-[0_1rem_2rem_-1.2rem_var(--color-shadow-terracotta)] transition-transform duration-300 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-[var(--color-terracotta-deep)] before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:before:scale-x-100 disabled:cursor-wait disabled:opacity-80";

/** Outlined white button on the dark hero ("Explore Projects"): fills white with slate text on hover */
export const outlineButtonClass =
  "group inline-flex items-center justify-center whitespace-nowrap border border-[var(--color-white-60)] font-sans font-bold uppercase tracking-[0.08em] text-[var(--color-white)] transition-[background-color,border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--color-white)] hover:bg-[var(--color-white)] hover:text-[var(--color-slate)] lg:border-[0.0625rem]";

/** arrow inside a button that moves a little to the right on hover */
export const buttonArrow = "shrink-0 transition-transform duration-300 group-hover:translate-x-1";
