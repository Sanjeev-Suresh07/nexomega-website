"use client";

import { useState, type ComponentProps } from "react";
import { brand } from "@/lib/brand";

// FRONT END ONLY: nothing is sent or stored. Connect to the backend in a later
// phase, and update the two notes below when that happens.

export type Field = {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "date" | "select" | "textarea";
  autoComplete?: string;
  /** choices for a "select" field */
  options?: string[];
  /** take the full width of the form */
  wide?: boolean;
};

type PreviewFormProps = {
  fields: Field[];
  submitLabel: string;
};

// Today as yyyy-mm-dd in the visitor's own time zone.
function today() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

const control =
  "mt-2 block w-full min-w-0 rounded-xl border border-mint/25 bg-deep px-4 font-normal text-mint [color-scheme:dark] focus:border-lime";

export default function PreviewForm({ fields, submitLabel }: PreviewFormProps) {
  const [submitted, setSubmitted] = useState(false);

  // The browser checks required fields and formats before this runs.
  const handleSubmit: NonNullable<ComponentProps<"form">["onSubmit"]> = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => setSubmitted(false)}
      className="mt-10 rounded-card border border-mint/15 bg-forest/50 p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <label
            key={field.name}
            className={`block text-sm font-semibold ${field.wide ? "sm:col-span-2" : ""}`}
          >
            {field.label}
            {field.type === "select" ? (
              <select name={field.name} required defaultValue="" className={`${control} h-12`}>
                <option value="" disabled>
                  Choose one
                </option>
                {field.options?.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea name={field.name} required rows={4} className={`${control} py-3`} />
            ) : (
              <input
                name={field.name}
                type={field.type}
                autoComplete={field.autoComplete}
                required
                onFocus={
                  field.type === "date"
                    ? (event) => {
                        event.currentTarget.min = today();
                      }
                    : undefined
                }
                className={`${control} h-12`}
              />
            )}
          </label>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="h-13 rounded-full bg-coral px-8 font-semibold whitespace-nowrap text-deep transition hover:brightness-110"
        >
          {submitLabel}
        </button>
        <p className="text-xs text-mint/70">
          Preview version: this form does not send anything yet.
        </p>
      </div>

      <div role="status">
        {submitted && (
          <p className="mt-5 rounded-xl border border-coral/60 p-4 text-sm leading-relaxed">
            This was <strong>not sent</strong>, because the form is not connected
            yet. To reach us now, call{" "}
            <a href={`tel:${brand.phone.replace(/-/g, "")}`} className="text-lime underline">
              {brand.phone}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${brand.email}`} className="break-all text-lime underline">
              {brand.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
