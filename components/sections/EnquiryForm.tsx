"use client";

import type { EnquiryFormData, FormField } from "@/types/templates.types";
import { useDummySubmit } from "@/components/ui/useDummySubmit";
import { Icon } from "@/components/ui/Icon";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { buttonArrow, buttonClass, buttonSize } from "@/components/ui/buttonStyles";

/** White fields with square corners and a line icon on the left; a terracotta border and soft ring when focused */
const base =
  "peer w-full appearance-none border border-[var(--color-border-strong)] bg-[var(--color-white)] pl-11 pr-4 font-sans text-[0.95rem] text-[var(--color-ink)] outline-none transition-[border-color,box-shadow] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-terracotta)] focus:shadow-[0_0_0_4px_var(--color-terracotta-ring)] lg:border-[0.0625rem] lg:pl-[3.9rem] lg:pr-[1.4rem] lg:text-[1.3rem] max-[374px]:pl-10 max-[374px]:pr-3 max-[374px]:text-[0.85rem]";
const field = `${base} h-12 lg:h-[4.2rem]`;
const iconClass =
  "pointer-events-none absolute left-4 size-[1.1rem] text-[var(--color-text-muted)] transition-colors peer-focus:text-[var(--color-terracotta-deep)] lg:left-[1.4rem] lg:size-[1.5rem]";

type FieldProps = {
  name: string;
  field: FormField;
  type: string;
  autoComplete: string;
  /** across the whole row, so a long e-mail address is not cut off */
  wide?: boolean;
};

const Field = ({ name, field: data, type, autoComplete, wide = false }: FieldProps) => (
  <label className={`relative flex items-center ${wide ? "sm:col-span-2" : ""}`}>
    <span className="sr-only">{data.placeholder}</span>
    <input name={name} type={type} required placeholder={data.placeholder} autoComplete={autoComplete} className={field} />
    <Icon name={data.icon} className={iconClass} strokeWidth={1.6} />
  </label>
);

type SelectProps = {
  name: string;
  field: FormField;
  options: string[];
  required?: boolean;
};

/** A list to choose from: the placeholder shows (greyed) until an option is picked */
const Select = ({ name, field: data, options, required = false }: SelectProps) => (
  <label className="relative flex items-center">
    <span className="sr-only">{data.placeholder}</span>
    <select name={name} required={required} defaultValue="" className={`${field} pr-10 lg:pr-[4rem] has-[option[value=""]:checked]:text-[var(--color-text-muted)]`}>
      <option value="" disabled={required}>
        {data.placeholder}
      </option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <Icon name={data.icon} className={iconClass} strokeWidth={1.6} />
    <Icon name="TbChevronDown" className="pointer-events-none absolute right-4 size-4 text-[var(--color-text-muted)] lg:right-[1.5rem] lg:size-[1.5rem]" strokeWidth={2} />
  </label>
);

/** The quote request form; dummy submit with a thank-you message in place of the button */
export const EnquiryForm = ({ data }: { data: EnquiryFormData }) => {
  const submit = useDummySubmit();
  const { fields } = data;

  // remounting the form (via key) after each send clears every field
  return (
    <form
      key={submit.round}
      onSubmit={submit.onSubmit}
      onInput={submit.onInput}
      aria-busy={submit.sending}
      className="mt-6 grid gap-3.5 sm:grid-cols-2 sm:gap-4 lg:mt-[2.4rem] lg:gap-[1.2rem]"
    >
      <Field name="name" type="text" field={fields.name} autoComplete="name" />
      <Field name="phone" type="tel" field={fields.phone} autoComplete="tel" />
      <Field name="email" type="email" field={fields.email} autoComplete="email" wide />
      <Select name="service" field={fields.service} options={data.serviceOptions} required />
      <Select name="budget" field={fields.budget} options={data.budgetOptions} />

      <label className="relative flex sm:col-span-2">
        <span className="sr-only">{fields.message.placeholder}</span>
        <textarea name="message" rows={4} placeholder={fields.message.placeholder} className={`${base} h-32 resize-y py-3 lg:h-[9rem] lg:py-[1.1rem]`} />
        <Icon name={fields.message.icon} className={`${iconClass} top-3.5 lg:top-[1.3rem]`} strokeWidth={1.6} />
      </label>

      {submit.showMessage ? (
        <FormSuccess
          name={submit.name}
          title={data.successTitle}
          titleNoName={data.successTitleNoName}
          message={data.success}
          leaving={submit.status === "leaving"}
          visibleFor={submit.visibleFor}
          onClose={submit.dismiss}
          closeLabel={data.closeLabel}
          className="sm:col-span-2 lg:mt-[0.6rem]"
        />
      ) : (
        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between lg:mt-[0.6rem] lg:gap-[2rem]">
          <button type="submit" disabled={submit.sending} className={`${buttonClass} ${buttonSize} w-full sm:w-auto`}>
            {submit.sending ? (
              <>
                <Spinner className="size-5 lg:size-[1.5rem]" />
                {data.sending}
              </>
            ) : (
              <>
                {data.button}
                <Icon name="TbArrowRight" className={`${buttonArrow} size-5 lg:size-[1.5rem]`} strokeWidth={2} />
              </>
            )}
          </button>
          <p className="flex items-center justify-center gap-2 font-sans text-[0.82rem] text-[var(--color-text-muted)] sm:justify-start lg:gap-[0.6rem] lg:text-[1.15rem]">
            <Icon name="TbShieldCheck" className="size-4 text-[var(--color-terracotta)] lg:size-[1.4rem]" strokeWidth={1.8} />
            {data.note}
          </p>
        </div>
      )}
    </form>
  );
};
