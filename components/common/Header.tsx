"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CompanyData, HeaderData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { buttonArrow, buttonClass } from "@/components/ui/buttonStyles";
import { pad } from "@/components/ui/text";
import { sectionId, useActiveSection } from "@/components/ui/useActiveSection";

/**
 * Over the dark hero photo the bar is transparent with a thin light line under it; once the page scrolls (or the phone
 * menu opens) it turns see-through slate under a blur and gets compact. The links are white; the current section's
 * link is fully white with a terracotta bar under it. On the contact section (which has the "Contact Us" button
 * instead of a link) no link is marked and the button gets a light ring.
 * Phones and tablets get a menu button that opens the links, numbered, in a slate panel under the bar.
 */
export const Header = ({ data, company }: { data?: HeaderData; company: CompanyData }) => {
  // the button's section is watched too, so reaching it clears the last link's mark instead of keeping it
  const active = useActiveSection(data ? [...data.navLinks.map((link) => link.url), data.buttonUrl] : []);
  const buttonCurrent = data ? sectionId(data.buttonUrl) === active : false;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!data) return null;

  /** The logo scrolls back to the top and drops any "#section" from the address bar, without reloading the page */
  const goHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    window.scrollTo({ top: 0 });
    if (window.location.hash) history.pushState(null, "", window.location.pathname + window.location.search);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 mx-auto max-w-[120rem] border-b transition-[background-color,border-color,box-shadow] duration-300 lg:border-b-[0.0625rem] ${
        solid
          ? "border-transparent bg-[var(--color-header)] shadow-[0_0.8rem_2.4rem_-1.4rem_var(--color-shadow-strong)] backdrop-blur-md"
          : "border-[var(--color-white-15)] bg-transparent"
      }`}
    >
      <div
        className={`flex items-center gap-4 px-4 transition-[height] duration-300 sm:px-6 md:px-8 lg:px-[7.5rem] ${solid ? "h-[4.25rem] lg:h-[6rem]" : "h-[4.25rem] sm:h-[5.25rem] lg:h-[7.6rem]"}`}
      >
        <Link href={data.logoUrl} onClick={goHome} aria-label={data.homeLabel} className="shrink-0 transition-opacity duration-300 hover:opacity-80">
          <Logo company={company} className="text-[0.95rem] lg:text-[1.55rem]" />
        </Link>

        <nav aria-label={data.mainNavLabel} className="ml-auto hidden items-center gap-[3.4rem] lg:flex">
          {data.navLinks.map((link) => {
            const current = sectionId(link.url) === active;
            return (
              <a
                key={link.id}
                href={link.url}
                aria-current={current ? "location" : undefined}
                className={`relative whitespace-nowrap py-[0.7rem] font-sans text-[1.25rem] font-semibold leading-none transition-colors after:absolute after:bottom-0 after:left-0 after:h-[0.2rem] after:w-full after:origin-left after:bg-[var(--color-terracotta-light)] after:transition-transform after:duration-300 hover:text-[var(--color-white)] hover:after:scale-x-100 ${
                  current ? "text-[var(--color-white)] after:scale-x-100" : "text-[var(--color-white-75)] after:scale-x-0"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-[3.4rem]">
          <a
            href={data.buttonUrl}
            aria-current={buttonCurrent ? "location" : undefined}
            className={`${buttonClass} h-11 gap-2 px-5 text-[0.82rem] max-sm:hidden lg:h-[3.9rem] lg:gap-[0.8rem] lg:px-[2rem] lg:text-[1.15rem] ${
              buttonCurrent ? "ring-2 ring-[var(--color-white-75)] ring-offset-2 ring-offset-[var(--color-slate)] lg:ring-[0.15rem] lg:ring-offset-[0.2rem]" : ""
            }`}
          >
            {data.buttonText}
            <Icon name="TbArrowRight" className={`${buttonArrow} size-4 lg:size-[1.4rem]`} strokeWidth={2.2} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? data.closeMenuLabel : data.openMenuLabel}
            className="grid size-11 place-items-center border border-[var(--color-white-15)] text-[var(--color-white)] transition-colors hover:border-[var(--color-terracotta-light)] hover:text-[var(--color-terracotta-light)] lg:hidden"
          >
            <Icon name={open ? "TbX" : "TbMenu2"} className="size-6" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* the page behind the open menu is dimmed, a tap on it closes the menu */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 top-[4.25rem] -z-10 bg-[var(--color-overlay)] transition-opacity duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      {/* phones and tablets: a slate panel across the full width under the bar, only as tall as its links */}
      <nav
        id="mobile-menu"
        aria-label={data.mobileNavLabel}
        className={`absolute inset-x-0 top-full grid max-h-[calc(100dvh-4.25rem)] overflow-hidden border-t border-[var(--color-white-8)] bg-[var(--color-slate)] transition-[grid-template-rows,opacity] duration-500 lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-y-auto">
          <ul className="grid px-4 py-3 sm:grid-cols-2 sm:gap-x-8 sm:px-6 sm:py-5 md:px-8">
            {data.navLinks.map((link, index) => {
              const current = sectionId(link.url) === active;
              return (
                <li key={link.id}>
                  <a
                    href={link.url}
                    onClick={() => setOpen(false)}
                    aria-current={current ? "location" : undefined}
                    className={`group flex items-center gap-4 border-b border-[var(--color-slate-line)] py-3.5 font-display text-[1.1rem] font-semibold [font-stretch:110%] transition-colors hover:text-[var(--color-terracotta-light)] ${
                      current ? "text-[var(--color-terracotta-light)]" : "text-[var(--color-white)]"
                    }`}
                  >
                    <span className="font-sans text-[0.75rem] font-bold text-[var(--color-white-60)]">{pad(index + 1)}</span>
                    {link.label}
                    <Icon name="TbArrowUpRight" className="ml-auto size-5 text-[var(--color-white-60)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
                  </a>
                </li>
              );
            })}
            <li className="pb-2 pt-5 sm:hidden">
              <a href={data.buttonUrl} onClick={() => setOpen(false)} className={`${buttonClass} h-12 w-full gap-2 text-[0.9rem]`}>
                {data.buttonText}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5`} strokeWidth={2.2} />
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};
