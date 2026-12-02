"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { ServicesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { pad } from "@/components/ui/text";

/**
 * The services as tabs. From 1024px up the tabs are a column on the left: number, icon and name; the chosen one is
 * slate with a terracotta edge, the others turn white on hover; together they are as tall as the panel. On the right the chosen service: its photo with the
 * number in a terracotta corner, then its text beside the list of what it includes. The new panel rises in.
 * Phones and tablets: the tabs as a row of chips that scrolls sideways, the chosen service under it.
 * Arrow keys (and Home / End) move between the tabs.
 */
export const ServicesTabs = ({ data }: { data: ServicesData }) => {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = data.items.length - 1;
    const next = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = next < 0 ? last : next > last ? 0 : next;
    setActive(index);
    tabs.current[index]?.focus();
  };

  return (
    <div className="mt-10 lg:mt-[4.6rem] lg:grid lg:grid-cols-[38rem_1fr] lg:gap-[4rem] lg:px-[7.5rem]">
      <div
        role="tablist"
        aria-label={data.tabsLabel}
        onKeyDown={onKeyDown}
        className="flex snap-x gap-2.5 overflow-x-auto scroll-px-4 px-4 pb-2 sm:px-6 md:px-8 [scrollbar-width:none] sm:scroll-px-6 md:scroll-px-8 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {data.items.map((item, index) => {
          const open = index === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              id={`${baseId}-${item.id}-tab`}
              type="button"
              role="tab"
              aria-selected={open}
              aria-controls={`${baseId}-${item.id}-panel`}
              tabIndex={open ? 0 : -1}
              onClick={() => setActive(index)}
              className={`group relative flex shrink-0 snap-start items-center gap-3 border px-4 py-3 text-left transition-colors duration-300 lg:flex-1 lg:gap-[1.4rem] lg:border-x-0 lg:border-b-0 lg:border-t-[0.0625rem] lg:px-[2rem] lg:py-[2.1rem] lg:last:border-b-[0.0625rem] ${
                open
                  ? "border-[var(--color-slate)] bg-[var(--color-slate)] text-[var(--color-white)]"
                  : "border-[var(--color-border-strong)] bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-white)]"
              }`}
            >
              {/* the chosen tab's terracotta edge: along the bottom on phones and tablets, on the left from 1024px up */}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[3px] bg-[var(--color-terracotta)] transition-transform duration-300 lg:inset-x-auto lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[0.35rem] ${open ? "scale-100" : "scale-0"}`}
              />
              <span className={`hidden font-sans text-[1.1rem] font-bold lg:block ${open ? "text-[var(--color-terracotta-light)]" : "text-[var(--color-text-muted)]"}`}>{pad(index + 1)}</span>
              <span
                className={`grid size-8 shrink-0 place-items-center transition-colors duration-300 lg:size-[3.6rem] ${
                  open ? "bg-[var(--color-terracotta)] text-[var(--color-white)]" : "bg-[var(--color-terracotta-soft)] text-[var(--color-terracotta-deep)]"
                }`}
              >
                <Icon name={item.icon} className="size-[1.1rem] lg:size-[1.9rem]" strokeWidth={1.6} />
              </span>
              <span className="whitespace-nowrap font-display text-[1rem] font-semibold [font-stretch:110%] lg:flex-1 lg:text-[1.8rem]">{item.title}</span>
              <Icon
                name="TbArrowRight"
                className={`hidden size-[1.8rem] shrink-0 transition-[transform,color] duration-300 lg:block ${open ? "text-[var(--color-terracotta-light)]" : "-translate-x-2 text-[var(--color-text-muted)] group-hover:translate-x-0"}`}
                strokeWidth={1.8}
              />
            </button>
          );
        })}
      </div>

      {data.items.map((item, index) => (
        <div
          key={item.id}
          id={`${baseId}-${item.id}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-${item.id}-tab`}
          hidden={index !== active}
          className="mx-auto mt-5 max-w-[44rem] px-4 sm:px-6 md:px-8 animate-[rise-in_0.7s_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none lg:mx-0 lg:mt-0 lg:max-w-none lg:px-0"
        >
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[63/26]">
            <Image src={item.image} alt={item.imageAlt} fill quality={90} sizes="(min-width: 1024px) 53vw, (min-width: 640px) 44rem, 92vw" className="object-cover" />
            <span aria-hidden="true" className="absolute bottom-0 right-0 bg-[var(--color-terracotta)] px-4 py-2 font-display text-[1.4rem] font-bold leading-none text-[var(--color-white)] [font-stretch:112%] lg:px-[2rem] lg:py-[1.2rem] lg:text-[3rem]">
              {pad(index + 1)}
            </span>
          </div>
          <div className="grid gap-6 bg-[var(--color-white)] p-5 sm:p-7 lg:grid-cols-[1fr_24rem] lg:gap-[4rem] lg:px-[3.2rem] lg:py-[2.8rem]">
            <div>
              <h3 className="font-display text-[1.45rem] font-semibold text-[var(--color-ink)] [font-stretch:110%] lg:text-[2.4rem]">{item.title}</h3>
              <p className="mt-2.5 font-sans text-[0.95rem] leading-[1.7] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.3rem] lg:leading-[2.1rem]">{item.text}</p>
            </div>
            <ul className="flex flex-col gap-2.5 border-t border-[var(--color-border)] pt-5 lg:gap-[1rem] lg:border-l-[0.0625rem] lg:border-t-0 lg:pl-[2.6rem] lg:pt-0">
              {item.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5 font-sans text-[0.92rem] font-semibold leading-snug text-[var(--color-ink)] lg:gap-[0.8rem] lg:text-[1.2rem]">
                  <Icon name="TbCheck" className="mt-0.5 size-4 shrink-0 text-[var(--color-terracotta)] lg:mt-[0.1rem] lg:size-[1.4rem]" strokeWidth={2.6} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};
