"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import type { ProjectsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

/** Widths of the cards from 1024px up, out of 12 columns: rows of a wide and a narrow card that swap sides each row */
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

/**
 * The section heading (`children`) with the filters under it, then the cards of the chosen category. The filters are
 * "All Projects" and the projects' categories in the order they first appear, each with its count; the chosen one is
 * slate. After a filter is picked the cards fade and rise in one after another. On hover a card's photo zooms in a little.
 * Phones: one card per row; tablets: two; from 1024px up a 12-column grid of wide and narrow cards (SPANS).
 */
export const ProjectsFilter = ({ data, children }: { data: ProjectsData; children: ReactNode }) => {
  const categories = [...new Set(data.items.map((item) => item.category))];
  const [filter, setFilter] = useState("");
  const [changed, setChanged] = useState(false);
  const items = filter ? data.items.filter((item) => item.category === filter) : data.items;

  const choose = (category: string) => {
    setFilter(category);
    setChanged(true);
  };

  const filters = [
    { value: "", label: data.allText, count: data.items.length },
    ...categories.map((category) => ({ value: category, label: category, count: data.items.filter((item) => item.category === category).length })),
  ];

  return (
    <>
      <div className="flex flex-col gap-8 lg:gap-[3.4rem]">
        {children}
        <div data-reveal role="group" aria-label={data.filtersLabel} className="flex flex-wrap gap-2 lg:gap-[0.8rem]">
          {filters.map((option) => {
            const on = option.value === filter;
            return (
              <button
                key={option.label}
                type="button"
                aria-pressed={on}
                onClick={() => choose(option.value)}
                className={`inline-flex h-10 items-center gap-2 border px-4 font-sans text-[0.8rem] font-bold uppercase tracking-[0.08em] transition-colors duration-300 lg:h-[3.8rem] lg:gap-[0.7rem] lg:border-[0.0625rem] lg:px-[1.8rem] lg:text-[1.1rem] ${
                  on
                    ? "border-[var(--color-slate)] bg-[var(--color-slate)] text-[var(--color-white)]"
                    : "border-[var(--color-border-strong)] text-[var(--color-ink)] hover:border-[var(--color-slate)]"
                }`}
              >
                {option.label}
                <span className={`font-semibold ${on ? "text-[var(--color-terracotta-light)]" : "text-[var(--color-text-muted)]"}`}>{option.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul key={filter} className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[4rem] lg:grid-cols-12 lg:gap-[2rem]">
        {items.map((item, index) => (
          <li
            key={item.id}
            data-reveal={changed ? undefined : true}
            data-reveal-delay={(index % 2) * 100}
            className={`group relative aspect-[4/3.4] overflow-hidden bg-[var(--color-slate)] lg:aspect-auto lg:h-[36rem] ${SPANS[index % SPANS.length]} ${
              changed ? "animate-[rise-in_0.7s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none" : ""
            }`}
            style={changed ? { animationDelay: `${index * 90}ms` } : undefined}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              quality={90}
              sizes="(min-width: 1024px) 50vw, (min-width: 640px) 46vw, 92vw"
              className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-photo-fade),var(--color-photo-fade-soft)_55%,transparent)]" />
            <span className="absolute left-3 top-3 bg-[var(--color-white)] px-2.5 py-1.5 font-sans text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[var(--color-ink)] lg:left-[1.6rem] lg:top-[1.6rem] lg:px-[1rem] lg:py-[0.6rem] lg:text-[0.95rem]">
              {item.category}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5 lg:p-[2.6rem]">
              <h3 className="font-display text-[1.3rem] font-semibold leading-tight text-[var(--color-white)] [font-stretch:110%] lg:text-[2.3rem]">{item.title}</h3>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[0.82rem] text-[var(--color-white-90)] lg:mt-[0.8rem] lg:gap-x-[1.6rem] lg:text-[1.2rem]">
                <span className="inline-flex items-center gap-1.5 lg:gap-[0.5rem]">
                  <Icon name="TbMapPin" className="size-4 text-[var(--color-terracotta-light)] lg:size-[1.4rem]" strokeWidth={1.8} />
                  {item.location} · {item.year}
                </span>
                <span className="inline-flex items-center gap-1.5 lg:gap-[0.5rem]">
                  <Icon name="TbRulerMeasure" className="size-4 text-[var(--color-terracotta-light)] lg:size-[1.4rem]" strokeWidth={1.8} />
                  {item.area}
                </span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};
