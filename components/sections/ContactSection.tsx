import type { CompanyData, ContactData, EnquiryFormData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { scrollMargin, sectionSpace, sidePadding } from "@/components/ui/sectionSpace";
import { external } from "@/components/ui/links";
import { EnquiryForm } from "@/components/sections/EnquiryForm";

/**
 * On white, one wide block in two parts. On the left a slate panel with a faint blueprint grid: the label, title and
 * text, then at its bottom the office's address, phone, e-mail and hours two by two (terracotta icons in squares, thin
 * lines above them). On the right, on warm stone, the form's title and the quote form; from 1024px up both parts are
 * as tall as the form.
 * Phones: the slate panel (the details one per row), then the form.
 */
export const ContactSection = ({ data, form, company }: { data?: ContactData; form?: EnquiryFormData; company: CompanyData }) => {
  if (!data) return null;

  return (
    <section id={data.id} className={`bg-[var(--color-bg-main)] ${scrollMargin} ${sectionSpace} ${sidePadding}`}>
      <div className="mx-auto grid max-w-[44rem] lg:max-w-none lg:grid-cols-[50rem_1fr]">
        <div className="relative isolate flex flex-col overflow-hidden bg-[var(--color-slate)] p-6 sm:p-10 lg:px-[4.4rem] lg:py-[4rem]">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 [background-image:linear-gradient(var(--color-white-8)_1px,transparent_1px),linear-gradient(90deg,var(--color-white-8)_1px,transparent_1px)] [background-size:2.5rem_2.5rem] [mask-image:linear-gradient(to_top_right,black,transparent_70%)] lg:[background-size:4rem_4rem]"
          />
          <SectionTitle data={data} tone="dark" />

          <h3 className="mt-9 font-sans text-[0.75rem] font-bold uppercase tracking-[0.22em] text-[var(--color-terracotta-light)] lg:mt-auto lg:pt-[2rem] lg:text-[1.05rem]">{data.info.title}</h3>
          <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-6 lg:mt-[1rem] lg:gap-x-[2.4rem]">
            {company.contactItems.map((item) => {
              const content = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center bg-[var(--color-slate-soft)] text-[var(--color-terracotta-light)] transition-colors duration-300 group-hover:bg-[var(--color-terracotta)] group-hover:text-[var(--color-white)] lg:size-[3.6rem]">
                    <Icon name={item.icon} className="size-5 lg:size-[1.6rem]" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-sans text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--color-white-60)] lg:text-[0.95rem]">{item.title}</span>
                    <span className="mt-0.5 block whitespace-pre-line font-sans text-[0.95rem] font-medium leading-snug text-[var(--color-white)] lg:mt-[0.3rem] lg:text-[1.3rem]">{item.lines.join("\n")}</span>
                  </span>
                </>
              );
              return (
                <li key={item.id} className="border-t border-[var(--color-slate-line)] lg:border-t-[0.0625rem]">
                  {item.url ? (
                    <a href={item.url} {...external(item.url)} className="group flex items-center gap-4 py-3.5 lg:gap-[1.2rem] lg:py-[1.1rem]">
                      {content}
                    </a>
                  ) : (
                    <p className="group flex items-center gap-4 py-3.5 lg:gap-[1.2rem] lg:py-[1.1rem]">{content}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div data-reveal className="min-w-0 bg-[var(--color-bg-stone)] p-6 sm:p-10 lg:px-[5rem] lg:py-[4.8rem]">
          <h3 className="font-display text-[1.45rem] font-semibold text-[var(--color-ink)] [font-stretch:110%] lg:text-[2.6rem]">{data.form.title}</h3>
          <span aria-hidden="true" className="mt-3 block h-[3px] w-12 bg-[var(--color-terracotta)] lg:mt-[1.2rem] lg:h-[0.25rem] lg:w-[4.4rem]" />
          {form && <EnquiryForm data={form} />}
        </div>
      </div>
    </section>
  );
};
