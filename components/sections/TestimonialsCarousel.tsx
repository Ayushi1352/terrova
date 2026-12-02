"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { prefersReducedMotion } from "@/components/ui/reducedMotion";
import { fill } from "@/components/ui/text";

const arrowClass =
  "grid size-11 place-items-center border border-[var(--color-border-strong)] text-[var(--color-ink)] transition-[background-color,border-color,color,opacity] duration-300 hover:border-[var(--color-slate)] hover:bg-[var(--color-slate)] hover:text-[var(--color-white)] disabled:pointer-events-none disabled:opacity-35 lg:size-[4.2rem] lg:border-[0.0625rem]";

/**
 * The section's heading (`children`) in the left column with the arrows under it, and the reviews on the right as a
 * row that scrolls sideways and snaps card by card (so it can be swiped). Each warm stone card: a terracotta top edge,
 * the stars and a large faint quote mark, the review, then a small photo of the project beside the client's name, role
 * and project. Under the row a thin line shows how far it has been scrolled. The arrows move it one card and are dimmed
 * at either end.
 * Phones: one card with a peek of the next; tablets and from 1024px up: two cards side by side.
 */
export const TestimonialsCarousel = ({ data, children }: { data: TestimonialsData; children: ReactNode }) => {
  const track = useRef<HTMLUListElement>(null);
  const [view, setView] = useState({ start: true, end: false, left: 0, width: 1 });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setView({ start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2, left: el.scrollLeft / el.scrollWidth, width: el.clientWidth / el.scrollWidth });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [measure]);

  /** one card (plus the gap after it) to the left or right */
  const move = (direction: number) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
    el.scrollBy({ left: direction * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <div className="grid lg:grid-cols-[38rem_1fr] lg:grid-rows-[1fr_auto] lg:gap-x-[6rem]">
      <div className="lg:col-start-1 lg:row-start-1">{children}</div>

      <div data-reveal className="mt-8 min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
        <ul ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] sm:gap-5 lg:gap-[2rem] [&::-webkit-scrollbar]:hidden">
          {data.items.map((item) => (
            <li key={item.id} className="flex w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2rem)/2)]">
              <figure className="relative flex w-full flex-col border-t-[3px] border-[var(--color-terracotta)] bg-[var(--color-bg-stone)] p-5 sm:p-6 lg:border-t-[0.25rem] lg:px-[2.6rem] lg:py-[2.4rem]">
                <Icon name="TbQuote" className="absolute right-4 top-4 size-10 -scale-x-100 text-[var(--color-terracotta-soft)] lg:right-[2rem] lg:top-[1.8rem] lg:size-[4.4rem]" strokeWidth={1.4} />
                <span className="flex gap-0.5 text-[var(--color-terracotta)] lg:gap-[0.3rem]" role="img" aria-label={fill(data.ratingLabel, { stars: item.stars })}>
                  {Array.from({ length: item.stars }, (_, n) => (
                    <Icon key={n} name="FaStar" className="size-3.5 lg:size-[1.2rem]" />
                  ))}
                </span>
                <blockquote className="mt-4 flex-1 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text)] lg:mt-[1.6rem] lg:text-[1.25rem] lg:leading-[2.05rem]">“{item.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-[var(--color-border)] pt-4 lg:mt-[1.8rem] lg:gap-[1.2rem] lg:border-t-[0.0625rem] lg:pt-[1.6rem]">
                  <span className="relative size-12 shrink-0 overflow-hidden lg:size-[4.4rem]">
                    <Image src={item.image} alt={item.imageAlt} fill quality={90} sizes="(min-width: 1024px) 5vw, 48px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1rem] font-semibold text-[var(--color-ink)] [font-stretch:110%] lg:text-[1.45rem]">{item.name}</span>
                    <span className="mt-0.5 block font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:mt-[0.2rem] lg:text-[1.1rem]">
                      {item.role} · {item.project}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        {/* how far the row has been scrolled */}
        <div aria-hidden="true" className="relative mt-5 h-[3px] bg-[var(--color-border-strong)] lg:mt-[2rem] lg:h-[0.2rem]">
          <span
            className="absolute inset-y-0 bg-[var(--color-terracotta)] transition-[left,width] duration-200"
            style={{ left: `${view.left * 100}%`, width: `${view.width * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex gap-3 lg:col-start-1 lg:row-start-2 lg:mt-0 lg:gap-[1rem] lg:pt-[2.4rem]">
        <button type="button" onClick={() => move(-1)} disabled={view.start} aria-label={data.previousLabel} className={arrowClass}>
          <Icon name="TbArrowLeft" className="size-5 lg:size-[1.7rem]" strokeWidth={1.8} />
        </button>
        <button type="button" onClick={() => move(1)} disabled={view.end} aria-label={data.nextLabel} className={arrowClass}>
          <Icon name="TbArrowRight" className="size-5 lg:size-[1.7rem]" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  );
};
