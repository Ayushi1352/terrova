/*
  Sizes from 1024px up are set on a 1920px canvas: 1 canvas pixel = 0.0625rem
  (the root font is 100vw / 120 there, at most 16px, so 1920px, 1440px and 1024px screens show the same layout,
  only scaled).
*/

/** Size of every section title on phones and tablets; from 1024px up the canvas size */
const titleSize = "text-[length:min(2.1rem,calc((100vw-2rem)/10.5))] leading-[1.12] sm:text-[2.7rem] lg:text-[4.2rem] lg:leading-[4.9rem]";

/** Size of the text under a title */
const introSize = "text-base leading-[1.7] sm:text-[1.05rem] lg:text-[1.4rem] lg:leading-[2.3rem]";

type Tone = "light" | "dark";

type SectionLabelProps = {
  label: string;
  /** "dark" on the slate bands (light text) */
  tone?: Tone;
  centered?: boolean;
  className?: string;
};

/** Small spaced label after a terracotta square, like a marker on a site plan: "■ ABOUT TERROVA" */
export const SectionLabel = ({ label, tone = "light", centered = false, className = "" }: SectionLabelProps) => (
  <p
    className={`flex items-center gap-2.5 font-sans text-[0.74rem] font-bold uppercase leading-none tracking-[0.24em] sm:text-[0.8rem] lg:gap-[1rem] lg:text-[1.1rem] ${
      tone === "dark" ? "text-[var(--color-white-75)]" : "text-[var(--color-text-soft)]"
    } ${centered ? "justify-center" : ""} ${className}`}
  >
    <span aria-hidden="true" className={`size-2 shrink-0 lg:size-[0.7rem] ${tone === "dark" ? "bg-[var(--color-terracotta-light)]" : "bg-[var(--color-terracotta)]"}`} />
    {label}
  </p>
);

type SectionTitleProps = {
  data: { label: string; titleTop: string; titleAccent: string; description?: string };
  tone?: Tone;
  align?: "center" | "left";
  /** leave the intro text out (when the section places it elsewhere) */
  hideDescription?: boolean;
  /** from 1024px up both parts of the title on one line (phones and tablets still stack them) */
  inline?: boolean;
  className?: string;
};

/** A section's label, its title (the highlighted words in terracotta on a line of their own) and the intro text */
export const SectionTitle = ({ data, tone = "light", align = "left", hideDescription = false, inline = false, className = "" }: SectionTitleProps) => {
  const center = align === "center";
  const dark = tone === "dark";
  const part = inline ? "block lg:inline" : "block";
  return (
    <div data-reveal className={`${center ? `mx-auto max-w-[46rem] text-center ${inline ? "lg:max-w-none" : "lg:max-w-[80rem]"}` : ""} ${className}`}>
      <SectionLabel label={data.label} tone={tone} centered={center} />
      <h2
        className={`mt-4 font-display font-semibold tracking-[-0.02em] [font-stretch:110%] lg:mt-[1.6rem] ${titleSize} ${dark ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}
      >
        <span className={part}>{data.titleTop}</span>
        {inline && <span className="hidden lg:inline"> </span>}
        <span className={`${part} ${dark ? "text-[var(--color-terracotta-light)]" : "text-[var(--color-terracotta)]"}`}>{data.titleAccent}</span>
      </h2>
      {data.description && !hideDescription && (
        <p
          className={`mt-4 font-sans lg:mt-[1.6rem] ${introSize} ${center ? "mx-auto max-w-[40rem] lg:max-w-[62rem]" : "max-w-[40rem] lg:max-w-[56rem]"} ${
            dark ? "text-[var(--color-white-75)]" : "text-[var(--color-text-soft)]"
          }`}
        >
          {data.description}
        </p>
      )}
    </div>
  );
};
