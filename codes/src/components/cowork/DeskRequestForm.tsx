"use client";

import { useState, type ComponentProps } from "react";
import { brand } from "@/lib/brand";

// FRONT END ONLY: nothing is sent or stored. Connect to the backend in a later
// phase, and update the notes below when that happens.

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { name: "startDate", label: "Start date", type: "date", autoComplete: "off" },
] as const;

// Today as yyyy-mm-dd in the visitor's own time zone.
function today() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export default function DeskRequestForm() {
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
          <label key={field.name} className="block text-sm font-semibold">
            {field.label}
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
              className="mt-2 block h-12 w-full min-w-0 rounded-xl border border-mint/25 bg-deep px-4 font-normal text-mint [color-scheme:dark] focus:border-lime"
            />
          </label>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="h-13 rounded-full bg-coral px-8 font-semibold whitespace-nowrap text-deep transition hover:brightness-110"
        >
          Send request
        </button>
        <p className="text-xs text-mint/70">
          Preview version: this form does not send anything yet.
        </p>
      </div>

      <div role="status">
        {submitted && (
          <p className="mt-5 rounded-xl border border-coral/60 p-4 text-sm leading-relaxed">
            Your request was <strong>not sent</strong>, because the form is not
            connected yet. To ask about a desk now, call{" "}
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
