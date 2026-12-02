/** Whether the visitor asked for reduced motion (only in the browser) */
export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
