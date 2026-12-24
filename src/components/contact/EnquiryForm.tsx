"use client";

import { useState, type ChangeEvent, type FormEvent, type FocusEvent } from "react";
import { submitEnquiry, type EnquiryValues } from "@/lib/submit-enquiry";

type EnquiryFormProps = {
  compact?: boolean;
  preselectedService?: string;
  serviceOptions: Array<{ slug: string; name: string }>;
};

type FieldName = keyof EnquiryValues;
type FieldErrors = Partial<Record<FieldName, string>>;

function validateField(name: FieldName, value: string): string | undefined {
  if (!value.trim()) return "This field is required.";
  if (name === "phone" && value.replace(/\D/g, "").length < 7) {
    return "Enter a valid phone number.";
  }
  return undefined;
}

export function EnquiryForm({
  compact = false,
  preselectedService,
  serviceOptions,
}: EnquiryFormProps) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleBlur(event: FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    const field = event.currentTarget.name as FieldName;
    const error = validateField(field, event.currentTarget.value);
    setErrors((current) => ({ ...current, [field]: error }));
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const field = event.currentTarget.name as FieldName;
    if (errors[field]) {
      const error = validateField(field, event.currentTarget.value);
      setErrors((current) => ({ ...current, [field]: error }));
    }
    if (status) setStatus("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries()) as Record<FieldName, string>;
    const nextErrors: FieldErrors = {};

    for (const field of ["name", "organisation", "phone", "service"] as const) {
      const error = validateField(field, values[field] ?? "");
      if (error) nextErrors[field] = error;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("Please correct the highlighted fields.");
      const firstInvalid = Object.keys(nextErrors)[0];
      const control = form.elements.namedItem(firstInvalid);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    setSubmitting(true);
    setStatus("Sending your enquiry…");
    const result = await submitEnquiry({
      name: values.name,
      organisation: values.organisation,
      phone: values.phone,
      service: values.service,
    });
    setSubmitting(false);

    if (result.ok) {
      setStatus("Your enquiry has been sent.");
      form.reset();
      return;
    }

    setStatus(
      result.reason === "not-configured"
        ? "The enquiry provider is not configured. No information was sent."
        : "We could not send your enquiry. Please review your details and try again.",
    );
  }

  return (
    <form
      className={compact ? "enquiry-form compact-form" : "enquiry-form"}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-grid">
        <label>
          Name
          <input
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
        </label>
        <label>
          Organisation
          <input
            name="organisation"
            type="text"
            autoComplete="organization"
            required
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? "organisation-error" : undefined}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {errors.organisation && (
            <span className="field-error" id="organisation-error">{errors.organisation}</span>
          )}
        </label>
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onBlur={handleBlur}
            onChange={handleChange}
          />
          {errors.phone && <span className="field-error" id="phone-error">{errors.phone}</span>}
        </label>
        <label>
          Service
          <select
            name="service"
            defaultValue={preselectedService ?? ""}
            required
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "service-error" : undefined}
            onBlur={handleBlur}
            onChange={handleChange}
          >
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((service) => (
              <option value={service.slug} key={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
          {errors.service && <span className="field-error" id="service-error">{errors.service}</span>}
        </label>
      </div>
      <button className="button button-primary" type="submit" disabled={submitting}>
        {submitting ? "Sending…" : "Talk to our team"}
      </button>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
